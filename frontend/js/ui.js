// Ogólne operacje na DOM: przełączanie ekranów, wynik, błyski i pasek postępu.

export const $ = id => document.getElementById(id);

export function show(...ids) {
  ids.forEach(id => $(id).classList.remove('hidden'));
}

export function hide(...ids) {
  ids.forEach(id => $(id).classList.add('hidden'));
}

export function toggle(id, visible) {
  $(id).classList.toggle('hidden', !visible);
}

export function showScreen(id) {
  document.querySelectorAll('.panel').forEach(panel => panel.classList.add('hidden'));
  show(id);
}

// Progi: >70% zielony | >40% żółty | reszta czerwony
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
  void el.offsetWidth; // wymuszenie reflow, żeby animacja odpaliła ponownie
  el.className = 'flash-' + type;
}

export function resetProgressBar() {
  $('progress-fill').style.width = '0%';
}

export function fillProgressBar(score, maxScore) {
  // timeout wymagany, żeby zadziałało przejście CSS
  setTimeout(() => {
    const fill = $('progress-fill');
    fill.style.width = (score / maxScore * 100) + '%';
    fill.style.background = scoreColor(score, maxScore);
  }, 60);
}
