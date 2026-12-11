/**
 * Central application state store for TAHIRA.exe.
 */
const createInitialState = () => ({
  currentScene: 'apology',
  progress: {
    apologyAccepted: false,
    protocolCompleted: false,
    photoLabVisited: false,
    friendshipUnlocked: false,
    gameCompleted: false,
    letterOpened: false,
  },
  settings: {
    soundEnabled: false,
    reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false,
  },
});

let state = createInitialState();
const listeners = new Set();

export function getState() {
  return state;
}

export function updateProgress(key, value = true) {
  if (key in state.progress) {
    state.progress[key] = value;
    notify();
  }
}

export function setCurrentScene(sceneId) {
  state.currentScene = sceneId;
  notify();
}

export function toggleSetting(key) {
  if (key in state.settings) {
    state.settings[key] = !state.settings[key];
    notify();
  }
  return state.settings[key];
}

export function resetState() {
  const savedSound = state.settings.soundEnabled;
  const savedMotion = state.settings.reducedMotion;
  state = createInitialState();
  state.settings.soundEnabled = savedSound;
  state.settings.reducedMotion = savedMotion;
  notify();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach((fn) => fn(state));
}
