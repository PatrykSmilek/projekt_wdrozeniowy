const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FRONTEND_DIR = path.resolve(__dirname, '..', '..', 'frontend');
const FRONTEND_HTML_PATH = path.join(FRONTEND_DIR, 'index.html');
const FRONTEND_JS_DIR = path.join(FRONTEND_DIR, 'js');
const INDEX_HTML = fs.readFileSync(FRONTEND_HTML_PATH, 'utf8');

const activeTimers = new Set();

async function createFrontendModuleLoader(extraGlobals = {}) {
  const cache = new Map();
  const trackedSetTimeout = (fn, ms, ...args) => {
    const id = setTimeout((...a) => {
      activeTimers.delete(id);
      fn(...a);
    }, ms, ...args);
    activeTimers.add(id);
    return id;
  };
  const trackedClearTimeout = id => {
    activeTimers.delete(id);
    clearTimeout(id);
  };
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
    setTimeout: trackedSetTimeout,
    clearTimeout: trackedClearTimeout,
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

function parseIndexHtmlElements(html) {
  const parsed = [];
  const tagRegex = /<([a-zA-Z0-9-]+)\b([^>]*)>/g;
  let match;
  while ((match = tagRegex.exec(html)) !== null) {
    const tagName = match[1].toLowerCase();
    const attrsRaw = match[2];
    const idMatch = attrsRaw.match(/\bid="([^"]+)"/);
    const classMatch = attrsRaw.match(/\bclass="([^"]+)"/);
    const dataAttrs = {};
    const dataRegex = /\bdata-([a-z0-9-]+)="([^"]*)"/gi;
    let dMatch;
    while ((dMatch = dataRegex.exec(attrsRaw)) !== null) {
      const camelKey = dMatch[1].replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      dataAttrs[camelKey] = dMatch[2];
    }

    parsed.push({
      tagName,
      id: idMatch ? idMatch[1] : null,
      classes: classMatch ? classMatch[1].trim().split(/\s+/).filter(Boolean) : [],
      dataset: dataAttrs
    });
  }
  return parsed;
}

const PARSED_HTML_TAGS = parseIndexHtmlElements(INDEX_HTML);

function createStrictDomFromIndexHtml() {
  const elementsById = new Map();
  const panels = [];
  const docListeners = new Map();

  const makeElement = ({ tagName = 'div', id = '', classes = [], dataset = {} } = {}) => {
    const listeners = new Map();
    const classSet = new Set(classes);

    const el = {
      tagName: tagName.toUpperCase(),
      textContent: '',
      innerHTML: '',
      value: '',
      disabled: false,
      offsetWidth: 100,
      style: {},
      dataset: { ...dataset },
      children: [],
      parentElement: null,
      get id() {
        return id;
      },
      set id(newId) {
        if (id && elementsById.get(id) === el) {
          elementsById.delete(id);
        }
        id = newId;
        if (el.isConnected && id) {
          elementsById.set(id, el);
        }
      },
      get className() {
        return Array.from(classSet).join(' ');
      },
      set className(raw) {
        classSet.clear();
        String(raw || '')
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .forEach(c => classSet.add(c));
      },
      isConnected: false,
      classList: {
        add(...names) {
          names.forEach(n => classSet.add(n));
        },
        remove(...names) {
          names.forEach(n => classSet.delete(n));
        },
        toggle(name, force) {
          const shouldAdd = force === undefined ? !classSet.has(name) : Boolean(force);
          if (shouldAdd) classSet.add(name);
          else classSet.delete(name);
        },
        contains(name) {
          return classSet.has(name);
        }
      },
      append(...nodes) {
        nodes.forEach(n => this.appendChild(n));
      },
      appendChild(node) {
        if (node && typeof node === 'object') {
          node.parentElement = this;
          node.isConnected = this.isConnected;
          if (this.isConnected && node.id) {
            elementsById.set(node.id, node);
          }
        }
        this.children.push(node);
        return node;
      },
      replaceChildren(...nodes) {
        this.children.forEach(child => {
          if (child && child.id && elementsById.get(child.id) === child) {
            elementsById.delete(child.id);
          }
        });
        this.children = [];
        nodes.forEach(n => this.appendChild(n));
      },
      remove() {
        if (this.id && elementsById.get(this.id) === this) {
          elementsById.delete(this.id);
        }
        if (this.parentElement) {
          this.parentElement.children = this.parentElement.children.filter(c => c !== this);
          this.parentElement = null;
        }
        this.isConnected = false;
      },
      focus() {},
      closest(selector) {
        let cur = this;
        while (cur) {
          if (selector === '[data-action]' && cur.dataset && cur.dataset.action) {
            return cur;
          }
          cur = cur.parentElement;
        }
        return null;
      },
      addEventListener(type, fn) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      dispatchEvent(event) {
        const evt = {
          target: this,
          defaultPrevented: false,
          preventDefault() {
            this.defaultPrevented = true;
          },
          ...event
        };
        (listeners.get(evt.type) || []).forEach(fn => fn(evt));
        if (evt.bubbles !== false) {
          (docListeners.get(evt.type) || []).forEach(fn => fn(evt));
        }
        return !evt.defaultPrevented;
      },
      click() {
        return this.dispatchEvent({ type: 'click', bubbles: true });
      }
    };
    return el;
  };

  const body = makeElement({ tagName: 'body', id: 'body' });
  body.isConnected = true;

  for (const item of PARSED_HTML_TAGS) {
    if (!item.id) continue;
    const el = makeElement(item);
    el.isConnected = true;
    elementsById.set(item.id, el);
    if (item.classes.includes('panel') && item.id.startsWith('screen-')) {
      panels.push(el);
    }
  }

  return {
    makeElement,
    document: {
      // Zwraca wyłącznie prawdziwe elementy z index.html lub dynamicznie podpięte do body (jak w przeglądarce)
      getElementById: id => (elementsById.has(id) ? elementsById.get(id) : null),
      querySelectorAll: selector => {
        if (selector === '#content > .panel') return [...panels];
        return [];
      },
      createElement: tag => makeElement({ tagName: tag }),
      body,
      addEventListener(type, fn) {
        if (!docListeners.has(type)) docListeners.set(type, []);
        docListeners.get(type).push(fn);
      },
      dispatchEvent(event) {
        (docListeners.get(event.type) || []).forEach(fn => fn(event));
      }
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

describe('Frontend data, DOM contract, state machine and offline resilience', () => {
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

  afterEach(() => {
    for (const id of activeTimers) {
      clearTimeout(id);
    }
    activeTimers.clear();
  });

  afterAll(() => {
    warnSpy.mockRestore();
  });

  it('validates structure, metadata and scoring of all non-IT and IT scenarios', async () => {
    const { importFrontend } = await createFrontendModuleLoader();
    const { TRACKS, PTS_PER_DECISION, countDecisions } = await importFrontend('data/index.js');

    expect(PTS_PER_DECISION).toBe(10);

    const nonItDecisions = TRACKS.nonIT.levels.reduce((sum, lvl) => sum + countDecisions(lvl), 0);
    const itDecisions = TRACKS.it.levels.reduce((sum, lvl) => sum + countDecisions(lvl), 0);
    expect(nonItDecisions).toBe(26);
    expect(itDecisions).toBe(27);

    for (const [, track] of Object.entries(TRACKS)) {
      expect(track.levels.length).toBe(4);
      track.levels.forEach((level, idx) => {
        expect(level.id).toBe(idx + 1);
        expect(level.label?.trim().length).toBeGreaterThan(5);
        expect(level.footerName?.trim().length).toBeGreaterThan(5);
        expect(level.endText?.trim().length).toBeGreaterThan(5);
        expect(level.iconClass?.trim().length).toBeGreaterThan(2);
        expect(level.iconHTML?.trim().length).toBeGreaterThan(2);
        expect(level.questions.length).toBeGreaterThan(0);

        for (const q of level.questions) {
          expect(q.scenarioText?.trim().length).toBeGreaterThan(10);
          if (q.steps) {
            expect(q.title?.trim().length).toBeGreaterThan(3);
            expect(q.steps.length).toBeGreaterThanOrEqual(2);
            expect(q.summary?.intro?.trim().length).toBeGreaterThan(10);
            expect(q.summary?.points?.length).toBeGreaterThanOrEqual(2);
            expect(q.summary?.takeaway?.trim().length).toBeGreaterThan(10);
            for (const step of q.steps) {
              expect(step.scenarioText?.trim().length).toBeGreaterThan(10);
              expect(['A', 'B']).toContain(step.correctBtn);
              expect(step.btnA?.trim().length).toBeGreaterThan(3);
              expect(step.btnB?.trim().length).toBeGreaterThan(3);
              expect(step.goodDesc?.trim().length).toBeGreaterThan(3);
              expect(step.badEventDesc?.trim().length).toBeGreaterThan(3);
              expect(step.knowledgeTitle?.trim().length).toBeGreaterThan(3);
              expect(step.knowledgeText?.trim().length).toBeGreaterThan(10);
            }
          } else {
            expect(['A', 'B']).toContain(q.correctBtn);
            expect(q.btnA?.trim().length).toBeGreaterThan(3);
            expect(q.btnB?.trim().length).toBeGreaterThan(3);
            expect(q.goodDesc?.trim().length).toBeGreaterThan(3);
            expect(q.badEventDesc?.trim().length).toBeGreaterThan(3);
            expect(q.knowledgeTitle?.trim().length).toBeGreaterThan(3);
            expect(q.knowledgeText?.trim().length).toBeGreaterThan(10);
          }
        }
      });
    }
  });

  it('verifies strict HTML <-> JS DOM contract (all element IDs and data-action handlers in main.js)', async () => {
    const htmlDataActions = new Set(
      PARSED_HTML_TAGS.map(t => t.dataset.action).filter(Boolean)
    );
    expect(htmlDataActions.size).toBeGreaterThanOrEqual(16);

    const mainJsSource = fs.readFileSync(path.join(FRONTEND_JS_DIR, 'main.js'), 'utf8');
    for (const actionName of htmlDataActions) {
      expect(mainJsSource).toContain(`'${actionName}':`);
    }

    // Zwraca null dla nieistniejących ID z index.html
    const dom = createStrictDomFromIndexHtml();
    expect(dom.document.getElementById('non-existent-element-id')).toBeNull();
    expect(dom.document.querySelectorAll('#content > .panel')).toHaveLength(6);

    const { importFrontend } = await createFrontendModuleLoader({
      document: dom.document,
      localStorage: dom.localStorage,
      fetch: async () => ({ ok: false, status: 404, json: async () => ({}) })
    });

    const stateMod = await importFrontend('state.js');
    // Załadowanie main.js odpala initBackground() oraz game.init() na ścisłym DOM z index.html
    await expect(importFrontend('main.js')).resolves.toBeDefined();

    // Formularz logowania obsługuje submit przez main.js
    dom.document.getElementById('login-name').value = '  kasia  ';
    dom.document.getElementById('login-form').dispatchEvent({ type: 'submit', bubbles: false });
    await new Promise(resolve => setTimeout(resolve, 10));
    expect(stateMod.state.username).toBe('kasia');
    expect(dom.document.getElementById('user-info').textContent).toBe('kasia');

    // Kliknięcie przycisku wyboru ścieżki przez delegację zdarzeń data-action w main.js
    const itTrackBtn = dom.makeElement({
      tagName: 'button',
      dataset: { action: 'choose-track', track: 'it' }
    });
    itTrackBtn.click();
    await new Promise(resolve => setTimeout(resolve, 10));
    expect(stateMod.state.track).toBe('it');
    expect(dom.document.getElementById('screen-modules').classList.contains('hidden')).toBe(false);
    expect(dom.document.getElementById('screen-path').classList.contains('hidden')).toBe(true);
  });

  it('clamps out-of-bounds snapshots (snake_case & camelCase) and formats Polish conjunctions', async () => {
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
    expect(stateMod.state.question).toBe(5);
    expect(stateMod.state.step).toBe(0); // pytanie 6 w IT Poziom 04 jest jednoetapowe -> maxStep = 0
    expect(stateMod.state.score).toBe(270);
    expect(stateMod.state.completed).toBe(true);

    // Clamping kroku w scenariuszu wieloetapowym (IT Poziom 01 Pytanie 0 ma 3 kroki -> max indeks 2)
    stateMod.applySnapshot({
      track: 'it',
      level: 0,
      question: 0,
      step: 50,
      score: -40,
      wrongAttempts: 3,
      missedDecisions: ['0-0-1'],
      screen: 'screen-scenario'
    });
    expect(stateMod.state.step).toBe(2);
    expect(stateMod.state.score).toBe(0);
    expect(stateMod.state.wrongAttempts).toBe(3);
    expect(stateMod.state.missedDecisions).toEqual(['0-0-1']);

    const formatted = uiMod.formatPolishText('W biurze i w domu a także u klienta o poranku z zespołem');
    expect(formatted).toBe('W\u00a0biurze i\u00a0w\u00a0domu a\u00a0także u\u00a0klienta o\u00a0poranku z\u00a0zespołem');
  });

  it('handles multi-step scenarios both at end-of-level (non-IT) and mid-level (IT Level 04)', async () => {
    const dom = createStrictDomFromIndexHtml();
    const customMath = Object.create(Math);
    customMath.random = () => 0.9; // brak zamiany A/B

    const { importFrontend } = await createFrontendModuleLoader({
      document: dom.document,
      localStorage: dom.localStorage,
      Math: customMath,
      fetch: async () => ({ ok: true, json: async () => ({}) })
    });

    const stateMod = await importFrontend('state.js');
    const gameMod = await importFrontend('game.js');

    // Wariant 1: nonIT Poziom 04 (ostatni poziom), pytanie indeks 5 (3-etapowy incydent kończący całą ścieżkę)
    stateMod.applySnapshot({
      track: 'nonIT',
      level: 3,
      question: 5,
      step: 0,
      score: 230,
      completed: false,
      screen: 'screen-scenario'
    });

    // Krok 1 (poprawna: B) -> Krok 2 (poprawna: A) -> Krok 3 (poprawna: B)
    gameMod.retryQuestion();
    gameMod.answer('B');
    expect(stateMod.state.score).toBe(240);
    expect(dom.document.getElementById('good-next-button').textContent).toContain('Następny krok');

    gameMod.nextQuestion();
    expect(stateMod.state.step).toBe(1);
    expect(stateMod.state.screen).toBe('screen-scenario');

    gameMod.answer('A');
    expect(stateMod.state.score).toBe(250);
    gameMod.nextQuestion();
    expect(stateMod.state.step).toBe(2);

    gameMod.answer('B');
    expect(stateMod.state.score).toBe(260);
    expect(dom.document.getElementById('good-next-button').textContent).toBe('Zobacz podsumowanie sprawy');

    // Przejście do podsumowania sprawy wieloetapowej
    gameMod.nextQuestion();
    expect(stateMod.state.screen).toBe('screen-good-summary');
    expect(dom.document.getElementById('multi-step-summary-section').classList.contains('hidden')).toBe(false);

    // Kontynuacja po sprawie kończącej ostatni poziom -> ekran ukończenia poziomu i całej gry
    gameMod.continueAfterMultiStepScenario();
    expect(stateMod.state.screen).toBe('screen-good-final');
    expect(stateMod.state.completed).toBe(true);
    expect(dom.document.getElementById('good-final-section').classList.contains('hidden')).toBe(false);
    expect(dom.document.getElementById('btn-game-complete').classList.contains('hidden')).toBe(false);
    expect(dom.document.getElementById('btn-next-level').classList.contains('hidden')).toBe(true);

    // Wariant 2: IT Poziom 04, pytanie indeks 4 z 6 (po sprawie wieloetapowej jest jeszcze pytanie indeks 5)
    stateMod.applySnapshot({
      track: 'it',
      level: 3,
      question: 4,
      step: 2,
      score: 250,
      completed: false,
      screen: 'screen-scenario'
    });
    gameMod.retryQuestion();
    gameMod.answer('B'); // poprawna w kroku 3
    gameMod.nextQuestion(); // -> screen-good-summary
    expect(stateMod.state.screen).toBe('screen-good-summary');

    gameMod.continueAfterMultiStepScenario();
    expect(stateMod.state.screen).toBe('screen-scenario');
    expect(stateMod.state.level).toBe(3);
    expect(stateMod.state.question).toBe(5);
    expect(stateMod.state.step).toBe(0);
    expect(stateMod.state.completed).toBe(false);
  });

  it('prevents double-scoring on session resume and advances pending completed steps accurately', async () => {
    const dom = createStrictDomFromIndexHtml();
    let remoteState = null;

    const { importFrontend } = await createFrontendModuleLoader({
      document: dom.document,
      localStorage: dom.localStorage,
      fetch: async (url, options = {}) => {
        if (url.startsWith('/api/progress/') && (!options.method || options.method === 'GET')) {
          return remoteState
            ? { ok: true, json: async () => remoteState }
            : { ok: false, status: 404, json: async () => ({}) };
        }
        return { ok: true, json: async () => ({}) };
      }
    });

    const stateMod = await importFrontend('state.js');
    const gameMod = await importFrontend('game.js');

    // 1) Odświeżenie strony (init) gdy gracz zapisał grę na screen-good-summary:
    // odtwarza ekran podsumowania sprawy bez cofania do pytania (brak możliwości ponownego nabicia +10 pkt)
    remoteState = {
      username: 'marek',
      track: 'it',
      current_level: 0,
      current_question: 0,
      current_step: 2,
      security_score: 30,
      completed: false,
      current_screen: 'screen-good-summary'
    };
    dom.localStorage.setItem('shadow_access_state_v1', JSON.stringify({ username: 'marek', track: 'it', screen: 'screen-good-summary' }));

    await gameMod.init();
    expect(stateMod.state.screen).toBe('screen-good-summary');
    expect(stateMod.state.score).toBe(30);
    expect(dom.document.getElementById('screen-good').classList.contains('hidden')).toBe(false);
    expect(dom.document.getElementById('multi-step-summary-section').classList.contains('hidden')).toBe(false);

    // 2) Wyjście do poziomów ścieżki (openTrackLevels) z ekranu screen-good-summary przesuwa kursor na sprawę 2 (question: 1, step: 0)
    gameMod.openTrackLevels();
    expect(stateMod.state.question).toBe(1);
    expect(stateMod.state.step).toBe(0);
    expect(stateMod.state.score).toBe(30);
    expect(stateMod.state.screen).toBe('screen-modules');

    // 3) Wyjście do wyboru ścieżki z ukończonego poziomu (screen-good-final na poziomie 0) odblokowuje poziom 1
    stateMod.applySnapshot({
      track: 'nonIT',
      level: 0,
      question: 4,
      step: 0,
      score: 50,
      completed: false,
      screen: 'screen-good-final'
    });
    gameMod.openTrackLevels();
    expect(stateMod.state.level).toBe(1);
    expect(stateMod.state.question).toBe(0);
    expect(stateMod.state.screen).toBe('screen-modules');

    // 4) Wyjście z ukończonego ostatniego poziomu (level 3, screen-good-final) oznacza ścieżkę jako screen-modules-complete
    stateMod.applySnapshot({
      track: 'nonIT',
      level: 3,
      question: 5,
      step: 2,
      score: 260,
      completed: false,
      screen: 'screen-good-final'
    });
    gameMod.openTrackLevels();
    expect(stateMod.state.completed).toBe(true);
    expect(stateMod.state.screen).toBe('screen-modules-complete');
    expect(dom.document.getElementById('btn-view-summary').classList.contains('hidden')).toBe(false);
  });

  it('protects remote progress on logout, guards track switching, and degrades gracefully on storage/API failures', async () => {
    const dom = createStrictDomFromIndexHtml();
    const fetchCalls = [];
    let shouldFailNetwork = false;

    const { importFrontend } = await createFrontendModuleLoader({
      document: dom.document,
      localStorage: dom.localStorage,
      fetch: async (url, options = {}) => {
        const body = options.body ? JSON.parse(options.body) : null;
        fetchCalls.push({ url, method: options.method || 'GET', body });
        if (shouldFailNetwork) {
          throw new Error('Network unreachable');
        }
        if (url.includes('track=it')) {
          return {
            ok: true,
            json: async () => ({
              username: 'piotr',
              track: 'it',
              security_score: 90,
              current_level: 1,
              current_question: 0,
              current_step: 0,
              current_screen: 'screen-scenario',
              completed: false
            })
          };
        }
        return { ok: false, status: 500, json: async () => ({ error: 'Błąd serwera' }) };
      }
    });

    const apiMod = await importFrontend('api.js');
    const stateMod = await importFrontend('state.js');
    const gameMod = await importFrontend('game.js');

    // Uszkodzony JSON w localStorage nie rzuca wyjątku
    dom.localStorage.setItem('shadow_access_state_v1', '{damaged-json');
    expect(apiMod.loadLocalProgress()).toBeNull();

    // Puste logowanie nie ustawia użytkownika i pokazuje komunikat toast
    await gameMod.loginWithName('   ');
    expect(stateMod.state.username).toBeNull();
    expect(dom.document.getElementById('toast-msg').textContent).toContain('Podaj imię');

    // Logowanie + przełączenie na ścieżkę IT wczytuje postęp IT (90 pkt)
    await gameMod.loginWithName('piotr');
    await gameMod.chooseTrack('it');
    expect(stateMod.state.track).toBe('it');
    expect(stateMod.state.score).toBe(90);
    expect(stateMod.state.level).toBe(1);

    // Awaria sieci podczas ręcznego zapisu nie wywala aplikacji i wyświetla informację o trybie offline
    shouldFailNetwork = true;
    await expect(gameMod.saveProgressManual()).resolves.toBeUndefined();
    expect(dom.document.getElementById('toast-msg').textContent).toContain('tryb offline');

    // Wylogowanie czyści sesję lokalną i NIE wysyła resetRun: true do API (nie kasuje postępu w bazie)
    shouldFailNetwork = false;
    fetchCalls.length = 0;
    gameMod.logout();
    expect(stateMod.state.username).toBeNull();
    expect(stateMod.state.track).toBe('nonIT');
    expect(dom.localStorage.getItem('shadow_access_state_v1')).toBeNull();
    expect(fetchCalls).toHaveLength(0);
  });

  it('falls back gracefully without Phaser, logs canonical choice when swapped, isolates replay stats, and merges offline+remote summary tiers', async () => {
    const dom = createStrictDomFromIndexHtml();
    const fetchCalls = [];
    let randomValue = 0.1;
    let summaryResponse = {
      username: 'ola',
      track: 'nonIT',
      run_number: 2,
      decisions_attempted: 26,
      first_try_correct: 26,
      wrong_attempts: 0
    };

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
            json: async () => summaryResponse
          };
        }
        return { ok: true, json: async () => ({}) };
      }
    });

    // Brak globalnego obiektu Phaser nie powoduje błędu i włącza tło CSS wraz z paskiem postępu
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

    // Próg >= 90%: czyste powtórzenie ścieżki (100%) -> STRAŻNIK INFRASTRUKTURY!
    stateMod.state.score = 260;
    gameMod.openCompleteSummary();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(dom.document.getElementById('complete-stat-mistakes').textContent).toBe('0');
    expect(dom.document.getElementById('complete-stat-accuracy').textContent).toBe('26 / 26 (100%)');
    expect(dom.document.getElementById('complete-title').textContent).toBe('STRAŻNIK INFRASTRUKTURY!');

    // Próg 70-89% + scalenie błędów lokalnych (offline) i zdalnych (API):
    // Lokalnie 2 pudła, zdalnie 5 pudeł i 7 błędnych prób -> bierze bardziej rygorystyczne (21/26 = 81%, 7 błędów)
    stateMod.state.missedDecisions = ['0-0-0', '0-1-0'];
    stateMod.state.wrongAttempts = 3;
    summaryResponse = {
      username: 'ola',
      track: 'nonIT',
      run_number: 2,
      decisions_attempted: 26,
      first_try_correct: 21,
      wrong_attempts: 7
    };
    gameMod.openCompleteSummary();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(dom.document.getElementById('complete-stat-accuracy').textContent).toBe('21 / 26 (81%)');
    expect(dom.document.getElementById('complete-stat-mistakes').textContent).toBe('7');
    expect(dom.document.getElementById('complete-title').textContent).toBe('ŚWIADOMY OBROŃCA!');

    // Próg < 70%: lokalnie w trybie offline 10 nietrafionych za 1. razem (16/26 = 62%), zanim API zdążyło zapisać wszystkie
    stateMod.state.missedDecisions = Array.from({ length: 10 }, (_, i) => `0-${i}-0`);
    stateMod.state.wrongAttempts = 12;
    summaryResponse = {
      username: 'ola',
      track: 'nonIT',
      run_number: 2,
      decisions_attempted: 10,
      first_try_correct: 8,
      wrong_attempts: 2
    };
    gameMod.openCompleteSummary();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(dom.document.getElementById('complete-stat-accuracy').textContent).toBe('16 / 26 (62%)');
    expect(dom.document.getElementById('complete-stat-mistakes').textContent).toBe('12');
    expect(dom.document.getElementById('complete-title').textContent).toBe('ŚCIEŻKA ZALICZONA!');
  });
});
