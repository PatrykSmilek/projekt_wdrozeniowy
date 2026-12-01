// Shadow Access – Poziom 01: Brama
// Architektura: Phaser = tło | HTML/CSS = UI | JS = logika

// --- PERSISTENCJA UŻYTKOWNIKA (remote + local fallback) ---
const STORAGE_KEY = 'shadow_access_state_v1';
const API_BASE = 'http://localhost:3000/api';
let currentUser = null; // { name }
let currentScreen = 'screen-scenario';
let currentTrack = 'nonIT';

function updateLevelLabel() {
  const label = document.getElementById('level-label');
  if (!label) return;
  label.textContent = currentTrack === 'it'
    ? 'ŚCIEŻKA IT: Access Shadowing'
    : 'POZIOM 01 : BRAMA';
}

function chooseTrack(track) {
  currentTrack = track === 'it' ? 'it' : 'nonIT';
  updateLevelLabel();
  if (currentTrack === 'it') {
    showScreen('screen-it-intro');
  } else {
    showScreen('screen-scenario');
  }
  saveState();
}

function saveStateLocal(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Nie można zapisać stanu lokalnie', e); }
}

function loadStateLocal() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return null; return JSON.parse(raw); }
  catch (e) { console.warn('Błąd wczytywania stanu lokalnie', e); return null; }
}

async function loadStateRemote(username) {
  try {
    const response = await fetch(`${API_BASE}/progress/${encodeURIComponent(username)}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (e) {
    console.warn('Błąd wczytywania stanu z serwera', e);
    return null;
  }
}

async function saveStateRemote(username, securityScore, screen) {
  try {
    await fetch(`${API_BASE}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, security_score: securityScore, currentScreen: screen, track: currentTrack })
    });
  } catch (e) {
    console.warn('Błąd zapisu stanu na serwerze', e);
  }
}

function clearState() { localStorage.removeItem(STORAGE_KEY); }

function saveState() {
  const state = { user: currentUser, security_score, currentScreen, track: currentTrack };
  saveStateLocal(state);
  if (currentUser) saveStateRemote(currentUser.name, security_score, currentScreen);
  flashToast('Zapisano postęp.');
}

function flashToast(text){ const old = document.getElementById('toast-msg'); if(old) old.remove(); const el = document.createElement('div'); el.id='toast-msg'; el.textContent=text; el.style.position='absolute'; el.style.right='18px'; el.style.bottom='18px'; el.style.padding='8px 12px'; el.style.background='rgba(10,14,26,0.9)'; el.style.color='var(--txt)'; el.style.border='1px solid rgba(255,255,255,0.04)'; el.style.borderRadius='8px'; el.style.zIndex=60; document.body.appendChild(el); setTimeout(()=>el.remove(),2200); }

// Modal logowania i inicjalizacja użytkownika
function showLoginModal() {
  const wrapper = document.createElement('div');
  wrapper.id = 'login-modal';
  wrapper.style.position = 'fixed';
  wrapper.style.inset = '0';
  wrapper.style.display = 'flex';
  wrapper.style.alignItems = 'center';
  wrapper.style.justifyContent = 'center';
  wrapper.style.zIndex = 60;

  wrapper.innerHTML = `
    <div class="panel" style="max-width:420px;width:90%;text-align:left;">
      <div style="font-size:18px;font-weight:800;color:var(--blue);margin-bottom:8px;">Witaj w Shadow Access</div>
      <p style="color:var(--txt-mid);margin-bottom:14px;">Podaj swoje imię, aby zapisać i kontynuować postęp między sesjami.</p>
      <input id="login-name" placeholder="Twoje imię" style="width:100%;padding:12px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.05);margin-bottom:12px;background:transparent;color:var(--txt);" />
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button id="login-start" class="btn-retry">Rozpocznij</button>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);

  document.getElementById('login-start').addEventListener('click', async () => {
    const name = document.getElementById('login-name').value.trim() || 'Użytkownik';
    currentUser = { name };
    document.getElementById('user-info').textContent = name;
    document.getElementById('btn-save').classList.remove('hidden');
    document.getElementById('btn-logout').classList.remove('hidden');
    document.getElementById('btn-continue').classList.remove('hidden');
    wrapper.remove();

    const remote = await loadStateRemote(name);
    if (remote) {
      applyLoadedState({
        user: currentUser,
        security_score: remote.security_score,
        currentScreen: remote.current_screen,
        track: remote.track || 'nonIT'
      });
      saveStateLocal({ user: currentUser, security_score: remote.security_score, currentScreen: remote.current_screen, track: remote.track || 'nonIT' });
      flashToast('Wczytano postęp z bazy danych.');
    } else {
      currentScreen = 'screen-path';
      updateLevelLabel();
      showScreen('screen-path');
      saveState();
    }
  });
}

function applyLoadedState(state) {
  if (!state) return;
  if (state.user) {
    currentUser = state.user;
    document.getElementById('user-info').textContent = currentUser.name;
    document.getElementById('btn-save').classList.remove('hidden');
    document.getElementById('btn-logout').classList.remove('hidden');
    document.getElementById('btn-continue').classList.remove('hidden');
  }
  currentTrack = state.track || 'nonIT';
  updateLevelLabel();
  if (typeof state.security_score === 'number') {
    security_score = state.security_score;
    updateScore();
  }
  if (state.currentScreen) {
    currentScreen = state.currentScreen;
    showScreen(currentScreen);
  } else {
    showScreen('screen-path');
  }
  if (currentScreen === 'screen-good') {
    renderGoodScreen();
  }
  const fill = document.getElementById('progress-fill');
  fill.style.width = (security_score / TOTAL_MAX * 100) + '%';
  fill.style.background = security_score > Math.round(0.7 * TOTAL_MAX) ? 'var(--success)'
           : security_score > Math.round(0.4 * TOTAL_MAX)  ? 'var(--warn)'
           : 'var(--danger)';
}

function renderGoodScreen() {
  const label = currentTrack === 'it' ? 'Wynik ścieżki IT:' : 'Wynik po Poziomie 01:';
  document.getElementById('score-summary').textContent =
    label + ' ' + security_score + ' / ' + TOTAL_MAX + '  ·  +50 pkt za dobrą decyzję';
}

function initUserFlow() {
  const saved = loadStateLocal();
  if (saved && saved.user && saved.user.name) {
    applyLoadedState(saved);
  } else {
    showLoginModal();
  }

  document.getElementById('btn-continue').addEventListener('click', async () => {
    if (currentUser && currentUser.name) {
      const remote = await loadStateRemote(currentUser.name);
      if (remote) {
        applyLoadedState({
          user: currentUser,
          security_score: remote.security_score,
          currentScreen: remote.current_screen,
          track: remote.track || 'nonIT'
        });
        saveStateLocal({ user: currentUser, security_score: remote.security_score, currentScreen: remote.current_screen, track: remote.track || 'nonIT' });
        flashToast('Wczytano postęp z bazy danych.');
        return;
      }
    }
    const saved = loadStateLocal(); if (saved) applyLoadedState(saved);
  });

  document.getElementById('btn-save').addEventListener('click', () => {
    if (!currentUser) return showLoginModal(); saveState();
  });

  document.getElementById('btn-logout').addEventListener('click', () => { clearState(); location.reload(); });
}

// Wynik: 0–300 pkt (6 pytan × 50 pkt)
const TOTAL_MAX = 300;
let security_score = 0;
let bgScene = null; // referencja do sceny Phaser (flash kamera)

function showScreen(id) {
  // ukryj wszystkie ekrany paneli, pokaż wybrany
  const panels = document.querySelectorAll('.panel');
  panels.forEach(p => p.classList.add('hidden'));
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
  currentScreen = id;
}

// Obsługa pytań (index: 1..5)
function showKnowledgeForQuestion(track, index) {
  const title = document.getElementById('kb-title');
  const body = document.getElementById('kb-body');
  if (!title || !body) return;
  if (track === 'it') {
    switch(index) {
      case 1:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: MAILING I REPO';
        body.innerHTML = 'Nie klikaj linków z nieznanych źródeł ani nie konfiguruj repozytorium na podstawie niepewnego e‑maila. Zgłaszaj podejrzane prośby do zespołu bezpieczeństwa.';
        break;
      case 2:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: KONTROLE DOSTĘPU';
        body.innerHTML = 'Nigdy nie udostępniaj hasła do CI/CD ani konta serwisowego. Weryfikuj tożsamość prośby i korzystaj z oficjalnych procesów dostępowych.';
        break;
      case 3:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: PUBLICZNE DANE';
        body.innerHTML = 'Nie ujawniaj ani nie kopiuj wrażliwych danych z publicznych bucketów. Zgłoś wyciek lub niewłaściwe uprawnienia administratorowi chmury.';
        break;
      case 4:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: BEZPIECZEŃSTWO ŚRODOWISKA';
        body.innerHTML = 'Zabezpieczaj serwery i porty. Otwarte środowiska deweloperskie mogą zostać wykorzystane do ataku — zgłaszaj dziury w zabezpieczeniach.';
        break;
      case 5:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: SOCIAL ENGINEERING';
        body.innerHTML = 'Prośby o dostęp do jumpboxa lub środowiska produkcyjnego powinny być weryfikowane przez formalne kanały. Nie podawaj danych pod presją czasu.';
        break;
      default:
        title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY IT';
        body.innerHTML = 'W zespole IT bezpieczeństwo zaczyna się od weryfikacji tożsamości i stosowania oficjalnych procedur dostępowych.';
    }
    return;
  }
  switch(index) {
    case 1:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: PHISHING';
      body.innerHTML = 'Phishing to próba wyłudzenia danych (np. hasła) przez fałszywe e‑maile. <strong>Nie podawaj hasła</strong>, sprawdź nadawcę, adresy linków i zgłoś podejrzany e‑mail do działu IT.';
      break;
    case 2:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING';
      body.innerHTML = 'Tailgating polega na wejściu za autoryzowaną osobą bez użycia karty. Proś o okazanie karty lub poproś o samodzielne odbicie — nawet znajomi muszą użyć swojej karty.';
      break;
    case 3:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: OCHRON A URZĄDZEŃ';
      body.innerHTML = 'Nie przekazuj laptopa bez nadzoru ani bez hasła. Używaj oficjalnych narzędzi zdalnego wsparcia i zgłaszaj prośby o dostęp do działu IT.';
      break;
    case 4:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: HTTPS I CERTYFIKATY';
      body.innerHTML = 'Brak kłódki oznacza brak szyfrowania (HTTPS). Nie wpisuj wrażliwych danych i sprawdź adres strony — lepiej przerwać i zgłosić do IT.';
      break;
    case 5:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY: NIEZNANE NOŚNIKI';
      body.innerHTML = 'Nie podłączaj znalezionego pendrive’a do służbowego komputera. Zgłoś znalezisko do działu IT/bezpieczeństwa — nośniki mogą zawierać złośliwe oprogramowanie.';
      break;
    default:
      title.innerHTML = '&#128218; &nbsp;PIGUŁKA WIEDZY';
      body.innerHTML = 'Dobra praktyka bezpieczeństwa: zawsze weryfikuj prośby, nie udostępniaj poświadczeń i zgłaszaj incydenty.';
  }
}
function showBadForQuestion(track, index) {
  const title = document.getElementById('bad-header');
  const desc = document.getElementById('bad-desc');
  if (!title || !desc) return;
  if (track === 'it') {
    switch(index) {
      case 1:
        title.textContent = '⛔  RYZYKO WATAKOWANIA KODU';
        desc.innerHTML = 'Kliknięcie podejrzanego linku mogło pozwolić atakującemu na uzyskanie dostępu do repozytorium. Przeglądaj tylko zaufane źródła i zgłaszaj podejrzane e‑maile.';
        break;
      case 2:
        title.textContent = '⛔  UJAWNIENIE DANYCH DOSTĘPU';
        desc.innerHTML = 'Udostępnienie hasła do CI/CD mogło narazić cały pipeline. Korzystaj tylko z formalnych żądań dostępowych i autoryzacji.';
        break;
      case 3:
        title.textContent = '⛔  WYCIEK DANYCH CHMUROWYCH';
        desc.innerHTML = 'Publiczny bucket z wrażliwymi danymi to poważny incydent. Zgłoś wyciek i popraw uprawnienia, nie dziel się tym dalej.';
        break;
      case 4:
        title.textContent = '⛔  NIEZABEZPIECZONE ŚRODOWISKO';
        desc.innerHTML = 'Otwarte środowisko developerskie może zostać wykorzystane przez atakujących. Zabezpiecz dostęp i zgłaszaj nieautoryzowane porty.';
        break;
      case 5:
        title.textContent = '⛔  SOCIAL ENGINEERING';
        desc.innerHTML = 'Prośba o dostęp do jumpboxa może być próbą manipulacji. Weryfikuj każdą taką prośbę i zgłaszaj ją zgodnie z procedurami.';
        break;
      default:
        title.textContent = '⛔  NARUSZENIE BEZPIECZEŃSTWA IT';
        desc.textContent = 'Nieprawidłowa decyzja zagraża bezpieczeństwu systemów i danych. Przemyśl ją i spróbuj ponownie.';
    }
    return;
  }
  switch(index) {
    case 1:
      title.textContent = '⛔  NARUSZENIE BEZPIECZEŃSTWA!';
      desc.innerHTML = 'Phishingowy e‑mail wyłudził dane. <br> Hasło mogło trafić do oszusta — zgłoś incydent do IT i nie odpowiadaj na podejrzane wiadomości.';
      break;
    case 2:
      title.textContent = '⛔  NARUSZENIE BEZPIECZEŃSTWA!';
      desc.innerHTML = 'Tailgating się powiódł. <br> Nieautoryzowana osoba weszła do budynku bez karty — zawsze proś o użycie własnej karty dostępu.';
      break;
    case 3:
      title.textContent = '⛔  UTRATA URZĄDZENIA!';
      desc.innerHTML = 'Laptop został przekazany obcej osobie. <br> Może zawierać wrażliwe dane lub być użyty do ataku — nigdy nie oddawaj sprzętu bez nadzoru i hasła.';
      break;
    case 4:
      title.textContent = '⛔  NARUSZENIE PRZEZ STRONĘ WWW!';
      desc.innerHTML = 'Podłączyłeś dane na stronie bez HTTPS. <br> To ryzyko przechwycenia poufnych informacji — zawsze sprawdzaj kłódkę i adres strony.';
      break;
    case 5:
      title.textContent = '⛔  RYZYKO ZŁOŚLIWEGO OPROGRAMOWANIA!';
      desc.innerHTML = 'Nieznany pendrive mógł zawierać malware. <br> Podłączenie go do komputera mogło narazić system — oddaj nośnik do IT i nie używaj go samodzielnie.';
      break;
    default:
      title.textContent = '⛔  NARUSZENIE BEZPIECZEŃSTWA!';
      desc.textContent = 'Niepoprawna decyzja doprowadziła do naruszenia bezpieczeństwa. Przemyśl ją i spróbuj ponownie.';
  }
}

function handleQuestion(index, isGood) {
  if (isGood) {
    security_score = Math.min(TOTAL_MAX, security_score + 50);
    updateScore();
    const next = currentTrack === 'it' ? 'screen-it-q' + (index + 1) : 'screen-q' + (index + 1);
    if (index < 5) {
      showScreen(next);
    } else {
      // koniec wszystkich pytań — pokaż ekran końcowy
      showScreen('screen-good');
      renderGoodScreen();
      if (currentUser) saveState();
    }
    triggerFlash('green'); if (bgScene) bgScene.flashGreen();
  } else {
    // zła decyzja — pokaż ekran naruszenia z pigułką wiedzy zależną od pytania
    showBadForQuestion(currentTrack, index);
    showKnowledgeForQuestion(currentTrack, index);
    showScreen('screen-bad');
    triggerFlash('red'); if (bgScene) bgScene.flashRed();
  }
}

// --- PHASER: scena tła ---
class BackgroundScene extends Phaser.Scene {
  constructor() { super({ key: 'BackgroundScene' }); }

  create() {
    bgScene = this;
    this.drawBg();


    this.scale.on('resize', (size) => {
      this.children.removeAll(true);
      this.drawBg();
    });
  }

  drawBg() {
    const W = this.scale.width;
    const H = this.scale.height;
    const g = this.add.graphics();


    g.fillStyle(0x0F1624, 1);
    g.fillRect(0, 0, W, H);


    g.lineStyle(1, 0x1E2D45, 0.38);
    for (let x = 0; x <= W; x += 40) g.lineBetween(x, 0, x, H);
    for (let y = 0; y <= H; y += 40) g.lineBetween(0, y, W, y);


    for (let i = 8; i >= 1; i--) {
      g.fillStyle(0x00A8FF, 0.008 * i);
      g.fillCircle(W / 2, -100, 320 + i * 70);
    }
  }

  flashRed() {
    this.cameras.main.flash(350, 255, 40, 70, false);
  }

  flashGreen() {
    this.cameras.main.flash(400, 0, 190, 140, false);
  }
}

// Scale.RESIZE: canvas = fizyczne px okna → brak CSS upscalingu → brak blur
const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#0F1624',
  parent: 'phaser-bg',
  scene: [BackgroundScene],
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NONE
  },
  render: {
    antialias: true,
    pixelArt: false,
    roundPixels: true
  }
});


// --- LOGIKA GRY ---

// Progi: 70% zielony | 40% żółty | poniżej czerwony
function updateScore() {
  const el = document.getElementById('score-value');
  el.textContent = security_score + ' / ' + TOTAL_MAX;
  el.style.color = security_score > Math.round(0.7 * TOTAL_MAX) ? 'var(--success)'
                 : security_score > Math.round(0.4 * TOTAL_MAX) ? 'var(--warn)'
                 : 'var(--danger)';
}


function triggerFlash(type) {
  const el = document.getElementById('flash');
  el.className = '';
  void el.offsetWidth; // wymuszenie reflow
  el.className = 'flash-' + type;
}

// ZŁA DECYZJA – Level 01 nie odejmuje pkt; kolejne levele: security_score -= 50
function handleBadChoice() {

  document.getElementById('screen-scenario').classList.add('hidden');
  document.getElementById('screen-bad').classList.remove('hidden');
  currentScreen = 'screen-bad';

  triggerFlash('red');
  if (bgScene) bgScene.flashRed();
}

// DOBRA DECYZJA – +50 pkt, startuje dodatkowe pytania
function handleGoodChoice() {
  security_score = Math.min(TOTAL_MAX, security_score + 50);
  updateScore();

  // zamiast kończyć poziom, przechodzimy do serii pytań: screen-q1
  showScreen('screen-q1');

  document.getElementById('score-summary').textContent =
    'Wynik: ' + security_score + ' / ' + TOTAL_MAX + '  ·  +50 pkt za dobrą decyzję';

  // Pasek: frakcja z TOTAL_MAX; timeout wymagany dla CSS transition
  setTimeout(() => {
    const fill = document.getElementById('progress-fill');
    fill.style.width = (security_score / TOTAL_MAX * 100) + '%';
    fill.style.background = security_score > Math.round(0.7 * TOTAL_MAX) ? 'var(--success)'
                           : security_score > Math.round(0.4 * TOTAL_MAX) ? 'var(--warn)'
                           : 'var(--danger)';
  }, 60);

  triggerFlash('green');
  if (bgScene) bgScene.flashGreen();
  if (currentUser) saveState();
}

// RESET – wraca do ekranu wyboru, wynik = 0
function resetLevel() {
  security_score = 0;
  updateScore();

  document.getElementById('screen-bad').classList.add('hidden');
  document.getElementById('screen-good').classList.add('hidden');
  
  const startScreen = currentTrack === 'it' ? 'screen-it-q1' : 'screen-scenario';
  document.getElementById(startScreen).classList.remove('hidden');
  currentScreen = startScreen;

  const fill = document.getElementById('progress-fill');
  fill.style.width = '0%';
  
  saveState();
}
  
// Uruchomienie logiki użytkownika po załadowaniu DOM
document.addEventListener('DOMContentLoaded', () => {
  initUserFlow();
});
