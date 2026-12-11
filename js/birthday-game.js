import { updateProgress } from './state.js';
import { goToScene } from './scene-manager.js';
import { launchConfetti, playCelebrationChord, playTone } from './utilities.js';

const TOTAL_CANDLES = 5;
let remainingCandles = TOTAL_CANDLES;

export function initBirthdayGame() {
  renderCandles();

  document.getElementById('btn-relight-candles')?.addEventListener('click', () => {
    renderCandles();
    playTone(540, 0.06, 'sine');
  });

  document.getElementById('btn-to-letter')?.addEventListener('click', () => {
    goToScene('final-letter');
  });
}

export function onEnterBirthdayGame() {
  if (remainingCandles === 0) {
    // Keep completed state if user revisits, or allow relighting via button
    return;
  }
}

export function renderCandles() {
  const row = document.getElementById('candles-row');
  const counterEl = document.getElementById('candles-remaining');
  const celebration = document.getElementById('cake-celebration');
  if (!row) return;

  remainingCandles = TOTAL_CANDLES;
  if (counterEl) counterEl.textContent = String(remainingCandles);
  celebration?.classList.add('hidden');
  row.innerHTML = '';

  for (let i = 0; i < TOTAL_CANDLES; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'candle-btn';
    btn.setAttribute('aria-label', `Birthday candle ${i + 1}, lit`);

    btn.innerHTML = `
      <span class="candle-smoke" aria-hidden="true"></span>
      <span class="candle-flame" aria-hidden="true"></span>
      <span class="candle-stick" aria-hidden="true"></span>
    `;

    btn.addEventListener('click', () => extinguishCandle(btn, i + 1));
    row.appendChild(btn);
  }
}

function extinguishCandle(btn, index) {
  if (btn.classList.contains('candle-btn--out')) return;

  btn.classList.add('candle-btn--out');
  btn.setAttribute('aria-label', `Birthday candle ${index}, extinguished`);
  remainingCandles = Math.max(0, remainingCandles - 1);

  const counterEl = document.getElementById('candles-remaining');
  if (counterEl) counterEl.textContent = String(remainingCandles);

  playTone(420 + remainingCandles * 45, 0.08, 'sine');

  if (remainingCandles === 0) {
    updateProgress('gameCompleted', true);
    document.getElementById('cake-celebration')?.classList.remove('hidden');
    playCelebrationChord();
    launchConfetti(130);
  }
}
