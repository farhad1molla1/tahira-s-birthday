import { getState, toggleSetting } from './state.js';
import { registerScene, initNavigation, goToScene } from './scene-manager.js';
import { initApology, onEnterApology } from './apology.js';
import { initTerminal, onEnterTerminal, onLeaveTerminal } from './terminal.js';
import { initPhotoLab, onEnterPhotoLab, onLeavePhotoLab } from './photo-lab.js';
import { initFriendship, onEnterFriendship } from './friendship.js';
import { initBirthdayGame, onEnterBirthdayGame } from './birthday-game.js';
import { initFinalLetter, onLeaveFinalLetter } from './final-letter.js';
import { playTone, showToast, stopConfetti } from './utilities.js';

let brandClicks = 0;

function initGlobalControls() {
  const soundBtn = document.getElementById('sound-toggle-btn');
  const soundIcon = document.getElementById('sound-icon');
  const motionBtn = document.getElementById('motion-toggle-btn');
  const devBtn = document.getElementById('dev-console-btn');
  const devModal = document.getElementById('dev-modal');
  const brandBtn = document.getElementById('brand-easter-egg');

  // Sound toggle
  soundBtn?.addEventListener('click', () => {
    const enabled = toggleSetting('soundEnabled');
    soundBtn.setAttribute('aria-pressed', String(enabled));
    if (soundIcon) soundIcon.textContent = enabled ? '🔊' : '🔇';
    if (enabled) playTone(660, 0.08, 'sine');
    showToast(enabled ? 'Gentle sound effects enabled' : 'Sound muted');
  });

  // Reduced motion toggle
  const initialMotion = getState().settings.reducedMotion;
  document.body.classList.toggle('reduced-motion', initialMotion);
  motionBtn?.setAttribute('aria-pressed', String(initialMotion));

  motionBtn?.addEventListener('click', () => {
    const reduced = toggleSetting('reducedMotion');
    motionBtn.setAttribute('aria-pressed', String(reduced));
    document.body.classList.toggle('reduced-motion', reduced);
    if (reduced) stopConfetti();
    showToast(reduced ? 'Reduced motion enabled' : 'Full animations enabled');
  });

  // Secret Developer Console modal
  devBtn?.addEventListener('click', () => {
    devModal?.classList.remove('hidden');
    playTone(740, 0.06, 'square');
  });

  devModal?.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => devModal.classList.add('hidden'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !devModal?.classList.contains('hidden')) {
      devModal?.classList.add('hidden');
    }
  });

  // Brand Badge Easter Egg
  brandBtn?.addEventListener('click', () => {
    brandClicks++;
    if (brandClicks === 3) {
      showToast('Easter Egg: friendship.status = "STILL TOLERATING FARHAD" 😂');
      brandClicks = 0;
    } else {
      showToast('TAHIRA.exe — Coded with friendship ✨');
    }
    playTone(580 + brandClicks * 60, 0.05, 'sine');
  });
}

function bootstrap() {
  registerScene('apology', { init: initApology, onEnter: onEnterApology });
  registerScene('protocol', { init: initTerminal, onEnter: onEnterTerminal, onLeave: onLeaveTerminal });
  registerScene('photo-lab', { init: initPhotoLab, onEnter: onEnterPhotoLab, onLeave: onLeavePhotoLab });
  registerScene('friendship', { init: initFriendship, onEnter: onEnterFriendship });
  registerScene('cake-game', { init: initBirthdayGame, onEnter: onEnterBirthdayGame });
  registerScene('final-letter', {
    init: () => initFinalLetter({ onReplayAll: stopConfetti }),
    onLeave: onLeaveFinalLetter,
  });

  initGlobalControls();
  initNavigation();
  goToScene('apology', { force: true });
}

document.addEventListener('DOMContentLoaded', bootstrap);
