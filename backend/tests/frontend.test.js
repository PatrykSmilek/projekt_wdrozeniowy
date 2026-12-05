const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FRONTEND_JS_DIR = path.resolve(__dirname, '..', '..', 'frontend', 'js');

async function createFrontendModuleLoader(extraGlobals = {}) {
  const cache = new Map();
  const context = vm.createContext({
    console,
    Math,
    Date,
    Number,
    String,
    Boolean,
    Array,
    Object,
    Set,
    Map,
    Promise,
    JSON,
    RegExp,
    Error,
    setTimeout,
    clearTimeout,
    encodeURIComponent,
    ...extraGlobals
  });
  context.globalThis = context;
  context.window = context;

  async function loadModule(absPath) {
    const normalized = path.resolve(absPath);
    if (cache.has(normalized)) {
      return cache.get(normalized);
    }
    const code = fs.readFileSync(normalized, 'utf8');
    const mod = new vm.SourceTextModule(code, {
      identifier: normalized,
      context
    });
    cache.set(normalized, mod);
    await mod.link(specifier => {
      const target = path.resolve(path.dirname(normalized), specifier);
      return loadModule(target);
    });
    await mod.evaluate();
    return mod;
  }

  return {
    context,
    importFrontend: async relPath => {
      const mod = await loadModule(path.join(FRONTEND_JS_DIR, relPath));
      return mod.namespace;
    }
  };
}

function createDomStub() {
  const elements = new Map();

  const makeElement = id => ({
    id,
    textContent: '',
    innerHTML: '',
    value: '',
    className: '',
    disabled: false,
    offsetWidth: 100,
    style: {},
    children: [],
    classList: {
      classes: new Set(),
      add(...names) {
        names.forEach(n => this.classes.add(n));
      },
      remove(...names) {
        names.forEach(n => this.classes.delete(n));
      },
      toggle(name, force) {
        if (force) this.classes.add(name);
        else this.classes.delete(name);
      },
      contains(name) {
        return this.classes.has(name);
      }
    },
    append(...nodes) {
      this.children.push(...nodes);
    },
    appendChild(node) {
      this.children.push(node);
      return node;
    },
    replaceChildren(...nodes) {
      this.children = [...nodes];
    },
    remove() {},
    focus() {},
    addEventListener() {}
  });

  const getOrCreate = id => {
    if (!elements.has(id)) {
      elements.set(id, makeElement(id));
    }
    return elements.get(id);
  };

  return {
    document: {
      getElementById: id => getOrCreate(id),
      querySelectorAll: () => [],
      createElement: tag => makeElement(tag),
      body: makeElement('body'),
      addEventListener() {}
    },
    localStorage: (() => {
      const store = new Map();
      return {
        getItem: key => (store.has(key) ? store.get(key) : null),
        setItem: (key, val) => store.set(key, String(val)),
        removeItem: key => store.delete(key),
        clear: () => store.clear()
      };
    })()
  };
}

describe('Frontend data, state, offline resilience and gameplay logic', () => {
  it('validates structure and scoring of all non-IT and IT scenarios', async () => {
    const { importFrontend } = await createFrontendModuleLoader();
    const { TRACKS, PTS_PER_DECISION, countDecisions } = await importFrontend('data/index.js');

    expect(PTS_PER_DECISION).toBe(10);

    const nonItDecisions = TRACKS.nonIT.levels.reduce((sum, lvl) => sum + countDecisions(lvl), 0);
    const itDecisions = TRACKS.it.levels.reduce((sum, lvl) => sum + countDecisions(lvl), 0);
    expect(nonItDecisions).toBe(26);
    expect(itDecisions).toBe(27);

    for (const [, track] of Object.entries(TRACKS)) {
      expect(track.levels.length).toBe(4);
      for (const level of track.levels) {
        expect(level.questions.length).toBeGreaterThan(0);
        for (const q of level.questions) {
          expect(q.scenarioText?.trim().length).toBeGreaterThan(10);
          if (q.steps) {
            expect(q.title?.trim().length).toBeGreaterThan(3);
            expect(q.steps.length).toBeGreaterThanOrEqual(2);
            expect(q.summary?.points?.length).toBeGreaterThanOrEqual(2);
            for (const step of q.steps) {
              expect(['A', 'B']).toContain(step.correctBtn);
              expect(step.btnA?.trim().length).toBeGreaterThan(3);
              expect(step.btnB?.trim().length).toBeGreaterThan(3);
              expect(step.goodDesc?.trim().length).toBeGreaterThan(3);
              expect(step.badEventDesc?.trim().length).toBeGreaterThan(3);
            }
          } else {
            expect(['A', 'B']).toContain(q.correctBtn);
            expect(q.btnA?.trim().length).toBeGreaterThan(3);
            expect(q.btnB?.trim().length).toBeGreaterThan(3);
            expect(q.goodDesc?.trim().length).toBeGreaterThan(3);
            expect(q.badEventDesc?.trim().length).toBeGreaterThan(3);
          }
        }
      }
    }
  });

  it('clamps out-of-bounds snapshots and formats Polish conjunctions', async () => {
    const { importFrontend } = await createFrontendModuleLoader();
    const stateMod = await importFrontend('state.js');
    const uiMod = await importFrontend('ui.js');

    stateMod.applySnapshot({
      track: 'it',
      current_level: 99,
      current_question: 99,
      current_step: 99,
      security_score: 9999,
      completed: true,
      current_screen: 'screen-complete'
    });

    expect(stateMod.state.track).toBe('it');
    expect(stateMod.state.level).toBe(3);
    expect(stateMod.state.score).toBe(270);
    expect(stateMod.state.completed).toBe(true);

    const formatted = uiMod.formatPolishText('W biurze i w domu a także u klienta');
    expect(formatted).toBe('W\u00a0biurze i\u00a0w\u00a0domu a\u00a0także u\u00a0klienta');
  });

  it('falls back gracefully without Phaser, logs canonical choice when swapped, and isolates replay stats', async () => {
    const dom = createDomStub();
    const fetchCalls = [];
    let randomValue = 0.1;

    const customMath = Object.create(Math);
    customMath.random = () => randomValue;

    const { importFrontend } = await createFrontendModuleLoader({
      document: dom.document,
      localStorage: dom.localStorage,
      Math: customMath,
      fetch: async (url, options = {}) => {
        const body = options.body ? JSON.parse(options.body) : null;
        fetchCalls.push({ url, method: options.method || 'GET', body });

        if (url.startsWith('/api/summary/')) {
          return {
            ok: true,
            json: async () => ({
              username: 'ola',
              track: 'nonIT',
              run_number: 2,
              decisions_attempted: 26,
              first_try_correct: 26,
              wrong_attempts: 0
            })
          };
        }
        return { ok: true, json: async () => ({}) };
      }
    });

    // Brak globalnego obiektu Phaser nie powoduje błędu i włącza tło CSS
    const bgMod = await importFrontend('background.js');
    expect(() => bgMod.initBackground()).not.toThrow();
    expect(dom.document.getElementById('phaser-bg').classList.contains('bg-fallback')).toBe(true);

    const stateMod = await importFrontend('state.js');
    const gameMod = await importFrontend('game.js');

    stateMod.state.username = 'ola';
    stateMod.state.track = 'nonIT';
    stateMod.state.level = 0;
    stateMod.state.question = 0;
    stateMod.state.step = 0;
    stateMod.state.score = 0;
    stateMod.state.wrongAttempts = 0;
    stateMod.state.missedDecisions = [];

    // W pierwszym pytaniu non-IT poprawna odpowiedź w danych to 'B'.
    // Przy randomValue = 0.1 (< 0.5) opcje są zamienione miejscami, więc kliknięcie przycisku 'A' oznacza wariant 'B'.
    gameMod.retryQuestion();
    gameMod.answer('A');

    const attemptCall = fetchCalls.find(c => c.url === '/api/attempts');
    expect(attemptCall).toBeDefined();
    expect(attemptCall.body.choice).toBe('B');
    expect(attemptCall.body.isCorrect).toBe(true);

    // Restart ścieżki wysyła resetRun: true
    fetchCalls.length = 0;
    gameMod.restartCurrentTrack();
    const restartCall = fetchCalls.find(c => c.url === '/api/progress');
    expect(restartCall).toBeDefined();
    expect(restartCall.body.resetRun).toBe(true);

    // Ekran podsumowania po czystym powtórzeniu ścieżki pokazuje 0 błędów i 100%
    stateMod.state.score = 260;
    gameMod.openCompleteSummary();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(dom.document.getElementById('complete-stat-mistakes').textContent).toBe('0');
    expect(dom.document.getElementById('complete-stat-accuracy').textContent).toBe('26 / 26 (100%)');
  });
});
