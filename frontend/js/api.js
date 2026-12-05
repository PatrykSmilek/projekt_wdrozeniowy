const STORAGE_KEY = 'shadow_access_state_v1';
const API_BASE = '/api';

export function loadLocalProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('Nie udało się odczytać stanu z localStorage:', err);
    return null;
  }
}

export function saveLocalProgress(snapshot) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch (err) {
    console.warn('Nie udało się zapisać stanu w localStorage:', err);
  }
}

export function clearLocalProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Nie udało się wyczyścić localStorage:', err);
  }
}

export async function fetchRemoteProgress(username, track) {
  try {
    const query = track ? `?track=${encodeURIComponent(track)}` : '';
    const response = await fetch(`${API_BASE}/progress/${encodeURIComponent(username)}${query}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (err) {
    console.warn('Nie udało się pobrać postępu z API:', err);
    return null;
  }
}

export async function fetchPlayerSummary(username, track) {
  if (!username) return null;
  try {
    const query = `?track=${encodeURIComponent(track || 'nonIT')}`;
    const response = await fetch(`${API_BASE}/summary/${encodeURIComponent(username)}${query}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (err) {
    console.warn('Nie udało się pobrać podsumowania z API:', err);
    return null;
  }
}

export async function saveRemoteProgress(snapshot, { resetRun = false } = {}) {
  if (!snapshot.username) return false;
  try {
    const payload = {
      username: snapshot.username,
      security_score: snapshot.score,
      maxScore: snapshot.maxScore,
      completed: Boolean(snapshot.completed),
      currentScreen: snapshot.screen,
      track: snapshot.track,
      currentLevel: snapshot.level,
      currentQuestion: snapshot.question,
      currentStep: snapshot.step
    };
    if (resetRun) {
      payload.resetRun = true;
    }
    const response = await fetch(`${API_BASE}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return response.ok;
  } catch (err) {
    console.warn('Nie udało się zapisać postępu w API:', err);
    return false;
  }
}

export async function recordAttempt(attempt) {
  if (!attempt.username) return false;
  try {
    const response = await fetch(`${API_BASE}/attempts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempt)
    });
    return response.ok;
  } catch (err) {
    console.warn('Nie udało się zapisać próby w API:', err);
    return false;
  }
}
