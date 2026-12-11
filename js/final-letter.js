import { CONFIG } from './config.js';
import { resetState, updateProgress } from './state.js';
import { goToScene } from './scene-manager.js';
import { resetApologyUI } from './apology.js';
import { renderCandles } from './birthday-game.js';
import { launchConfetti, playCelebrationChord, playTone, showToast } from './utilities.js';

let wishIndex = 0;
let asciiCakeTimer = null;
let asciiCakeFrame = 0;

const ASCII_CAKE_FRAMES = [
  `     (   (   (
     )   )   )
   __|___|___|__
  |  HAPPY      |
  |  BIRTHDAY   |
  |__TAHIRA!____|`,
  `     )   )   )
     (   (   (
   __|___|___|__
  |  HAPPY      |
  |  BIRTHDAY   |
  |__TAHIRA!____|`,
];

export function initFinalLetter({ onReplayAll } = {}) {
  const letterEl = document.getElementById('exact-bengali-letter');
  if (letterEl) {
    letterEl.textContent = CONFIG.FINAL_LETTER;
  }

  const btnOpen = document.getElementById('btn-open-envelope');
  const envelope = document.getElementById('envelope');
  const aftermath = document.getElementById('letter-aftermath');
  const waxSeal = document.getElementById('wax-seal-egg');

  function openEnvelope() {
    if (envelope?.classList.contains('envelope--open')) return;
    envelope?.classList.add('envelope--open');
    btnOpen?.classList.add('hidden');
    aftermath?.classList.remove('hidden');
    updateProgress('letterOpened', true);
    playCelebrationChord();
    launchConfetti(90);
  }

  btnOpen?.addEventListener('click', openEnvelope);
  waxSeal?.addEventListener('click', () => {
    showToast('Wax seal broken! Opening letter...');
    openEnvelope();
  });

  // Tiny Wish Generator
  document.getElementById('btn-wish-generator')?.addEventListener('click', () => {
    const wishBox = document.getElementById('wish-box');
    if (!wishBox) return;
    const wish = CONFIG.TINY_WISHES[wishIndex % CONFIG.TINY_WISHES.length];
    wishIndex++;
    wishBox.textContent = `🌟 ${wish}`;
    wishBox.classList.remove('hidden');
    playTone(720, 0.07, 'sine');
  });

  // ASCII Birthday Cake Toggle
  document.getElementById('btn-ascii-cake-toggle')?.addEventListener('click', () => {
    const cakeBox = document.getElementById('ascii-cake-box');
    if (!cakeBox) return;
    const isHidden = cakeBox.classList.toggle('hidden');
    if (!isHidden) {
      startAsciiCake(cakeBox);
      playTone(600, 0.06, 'triangle');
    } else {
      stopAsciiCake();
    }
  });

  // Replay Entire Journey
  document.getElementById('btn-replay-all')?.addEventListener('click', () => {
    stopAsciiCake();
    envelope?.classList.remove('envelope--open');
    btnOpen?.classList.remove('hidden');
    aftermath?.classList.add('hidden');
    document.getElementById('wish-box')?.classList.add('hidden');
    document.getElementById('ascii-cake-box')?.classList.add('hidden');

    resetState();
    resetApologyUI();
    renderCandles();
    onReplayAll?.();
    goToScene('apology', { force: true });
  });
}

export function onLeaveFinalLetter() {
  stopAsciiCake();
}

function startAsciiCake(cakeBox) {
  stopAsciiCake();
  cakeBox.textContent = ASCII_CAKE_FRAMES[0];
  asciiCakeTimer = setInterval(() => {
    asciiCakeFrame = (asciiCakeFrame + 1) % ASCII_CAKE_FRAMES.length;
    cakeBox.textContent = ASCII_CAKE_FRAMES[asciiCakeFrame];
  }, 480);
}

function stopAsciiCake() {
  clearInterval(asciiCakeTimer);
  asciiCakeTimer = null;
}
