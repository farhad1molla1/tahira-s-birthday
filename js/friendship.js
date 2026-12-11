import { CONFIG } from './config.js';
import { updateProgress } from './state.js';
import { goToScene } from './scene-manager.js';
import { playTone } from './utilities.js';

export function initFriendship() {
  const grid = document.getElementById('awards-grid');
  if (!grid) return;

  grid.innerHTML = '';
  CONFIG.FRIENDSHIP_AWARDS.forEach((award) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'award-card';
    btn.setAttribute('aria-pressed', 'false');

    btn.innerHTML = `
      <span class="award-card__inner">
        <span class="award-card__face award-card__front">
          <span class="award-badge" aria-hidden="true">${award.icon}</span>
          <span>
            <h3 class="award-title">${award.title}</h3>
            <span class="award-hint">Tap to reveal citation →</span>
          </span>
        </span>
        <span class="award-card__face award-card__back">
          <span class="award-badge" aria-hidden="true">${award.icon}</span>
          <p class="award-desc">${award.description}</p>
        </span>
      </span>
    `;

    btn.addEventListener('click', () => {
      const flipped = btn.classList.toggle('award-card--flipped');
      btn.setAttribute('aria-pressed', String(flipped));
      playTone(flipped ? 680 : 520, 0.06, 'triangle');
    });

    grid.appendChild(btn);
  });

  document.getElementById('btn-to-cake')?.addEventListener('click', () => {
    updateProgress('friendshipUnlocked', true);
    goToScene('cake-game');
  });
}

export function onEnterFriendship() {
  updateProgress('friendshipUnlocked', true);
}
