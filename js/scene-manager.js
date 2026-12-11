import { getState, setCurrentScene, subscribe } from './state.js';
import { playTone } from './utilities.js';

const SCENE_ORDER = [
  'apology',
  'protocol',
  'photo-lab',
  'friendship',
  'cake-game',
  'final-letter',
];

const scenes = new Map();

export function registerScene(id, handlers) {
  scenes.set(id, { ...handlers, initialized: false });
}

export function isSceneUnlocked(id) {
  const { progress } = getState();
  switch (id) {
    case 'apology':
      return true;
    case 'protocol':
      return progress.apologyAccepted;
    case 'photo-lab':
      return progress.protocolCompleted;
    case 'friendship':
      return progress.photoLabVisited;
    case 'cake-game':
      return progress.friendshipUnlocked;
    case 'final-letter':
      return progress.gameCompleted;
    default:
      return false;
  }
}

export function goToScene(targetId, { force = false } = {}) {
  if (!SCENE_ORDER.includes(targetId)) return;
  if (!force && !isSceneUnlocked(targetId)) return;

  const currentId = getState().currentScene;
  if (currentId !== targetId) {
    const prevHandler = scenes.get(currentId);
    prevHandler?.onLeave?.();
  }

  document.querySelectorAll('.scene').forEach((el) => {
    const isTarget = el.dataset.scene === targetId;
    el.classList.toggle('scene--active', isTarget);
    el.hidden = !isTarget;
  });

  setCurrentScene(targetId);

  const nextHandler = scenes.get(targetId);
  if (nextHandler) {
    if (!nextHandler.initialized) {
      nextHandler.init?.();
      nextHandler.initialized = true;
    }
    nextHandler.onEnter?.();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  playTone(620, 0.06, 'sine');
}

export function initNavigation() {
  const navList = document.getElementById('scene-nav-list');
  navList?.addEventListener('click', (event) => {
    const btn = event.target.closest('.scene-pill');
    if (!btn) return;
    const target = btn.dataset.scene;
    if (isSceneUnlocked(target)) {
      goToScene(target);
    }
  });

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToScene(btn.dataset.nav, { force: true });
    });
  });

  subscribe(syncNavPills);
  syncNavPills(getState());
}

function syncNavPills(state) {
  document.querySelectorAll('.scene-pill').forEach((pill) => {
    const id = pill.dataset.scene;
    const unlocked = isSceneUnlocked(id);
    const active = state.currentScene === id;

    pill.classList.toggle('scene-pill--active', active);
    pill.classList.toggle('scene-pill--locked', !unlocked);
    pill.disabled = !unlocked;
    pill.setAttribute('aria-current', active ? 'step' : 'false');
  });
}
