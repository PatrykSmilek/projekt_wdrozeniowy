export const $ = id => document.getElementById(id);

export function formatPolishText(text = '') {
  return String(text)
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(?<=^|[\s\u00a0>„"(])([aiouwzAIOUWZ])\s+/g, '$1\u00a0');
}

export function show(...ids) {
  ids.forEach(id => $(id)?.classList.remove('hidden'));
}

export function hide(...ids) {
  ids.forEach(id => $(id)?.classList.add('hidden'));
}

export function toggle(id, visible) {
  $(id)?.classList.toggle('hidden', !visible);
}

export function showScreen(id) {
  document.querySelectorAll('#content > .panel').forEach(panel => panel.classList.add('hidden'));
  show(id);
}

function scoreColor(score, maxScore) {
  if (score > Math.round(0.7 * maxScore)) return 'var(--success)';
  if (score > Math.round(0.4 * maxScore)) return 'var(--warn)';
  return 'var(--danger)';
}

export function updateScore(score, maxScore) {
  const el = $('score-value');
  el.textContent = `${score} / ${maxScore}`;
  el.style.color = scoreColor(score, maxScore);
}

export function triggerFlash(type) {
  const el = $('flash');
  el.className = '';
  void el.offsetWidth; // wymuszenie reflow, żeby animacja CSS odpaliła ponownie
  el.className = 'flash-' + type;
}

export function resetProgressBar() {
  $('progress-fill').style.width = '0%';
}

export function fillProgressBar(score, maxScore) {
  setTimeout(() => {
    const fill = $('progress-fill');
    fill.style.width = (score / maxScore * 100) + '%';
    fill.style.background = scoreColor(score, maxScore);
  }, 60);
}

export function updateUserHeader(username) {
  const loggedIn = Boolean(username);
  $('user-info').textContent = loggedIn ? username : 'Gość';
  toggle('btn-login', !loggedIn);
  toggle('btn-continue', loggedIn);
  toggle('btn-save', loggedIn);
  toggle('btn-logout', loggedIn);
}

export function openLoginModal(prefill = '') {
  const input = $('login-name');
  input.value = prefill;
  show('login-modal');
  setTimeout(() => input.focus(), 30);
}

export function closeLoginModal() {
  hide('login-modal');
}

let toastTimer = null;

export function showToast(message) {
  const existing = $('toast-msg');
  if (existing) existing.remove();
  if (toastTimer) clearTimeout(toastTimer);

  const el = document.createElement('div');
  el.id = 'toast-msg';
  el.className = 'toast-msg';
  el.textContent = message;
  document.body.appendChild(el);

  toastTimer = setTimeout(() => el.remove(), 2400);
}
