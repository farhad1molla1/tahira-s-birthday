import { updateProgress, getState } from './state.js';
import { goToScene } from './scene-manager.js';
import { launchConfetti, playTone, playCelebrationChord } from './utilities.js';

let refuseCount = 0;

const ALTERNATE_PLEAS = [
  'দেখো, আরও জোরে কান ধরেছি! এখন একটু দয়া দেখাও না প্লিজ? 🥺',
  'আচ্ছা ঠিক আছে, এক কাপ চা/আইসক্রিম বাকি রইলো! এবার তো মাফ করো! 😭',
  'সিস্টেম ক্র্যাশ হয়ে যাবে কিন্তু! এবার সত্যিই মাফ করে দাও! 🙏😂',
];

export function initApology() {
  const btnForgive = document.getElementById('btn-forgive');
  const btnRefuse = document.getElementById('btn-refuse');
  const btnContinue = document.getElementById('btn-to-protocol');

  btnForgive?.addEventListener('click', handleForgive);
  btnRefuse?.addEventListener('click', handleRefuse);
  btnContinue?.addEventListener('click', () => {
    goToScene('protocol');
  });
}

export function onEnterApology() {
  const { progress } = getState();
  if (!progress.apologyAccepted) {
    resetApologyUI();
  }
}

function handleForgive() {
  const character = document.getElementById('apology-character');
  const mouth = document.getElementById('char-mouth');
  const feedback = document.getElementById('apology-feedback');
  const actions = document.getElementById('apology-actions');
  const continueWrap = document.getElementById('apology-continue-wrap');

  updateProgress('apologyAccepted', true);

  character?.classList.remove('apology-character--dramatic');
  character?.classList.add('apology-character--happy');
  if (mouth) {
    mouth.setAttribute('d', 'M98 118Q110 131 122 118');
  }

  if (feedback) {
    feedback.textContent = 'Apology accepted! Finally! 😭';
  }
  actions?.classList.add('hidden');
  continueWrap?.classList.remove('hidden');

  playCelebrationChord();
  launchConfetti(60);
}

function handleRefuse() {
  const character = document.getElementById('apology-character');
  const feedback = document.getElementById('apology-feedback');
  const line2 = document.getElementById('apology-line-2');
  const btnRefuse = document.getElementById('btn-refuse');

  const plea = ALTERNATE_PLEAS[Math.min(refuseCount, ALTERNATE_PLEAS.length - 1)];
  refuseCount++;

  character?.classList.remove('apology-character--dramatic');
  // Trigger reflow so animation can replay on repeated clicks
  void character?.offsetWidth;
  character?.classList.add('apology-character--dramatic');

  if (line2) {
    line2.textContent = plea;
  }
  if (feedback) {
    feedback.textContent = 'Nice try! Still holding both ears here... 👂😭';
  }
  if (refuseCount >= 2 && btnRefuse) {
    btnRefuse.textContent = 'আচ্ছা, তাও একটু রাগ আছে 😤';
  }

  playTone(340, 0.12, 'triangle');
}

export function resetApologyUI() {
  refuseCount = 0;
  const character = document.getElementById('apology-character');
  const mouth = document.getElementById('char-mouth');
  const feedback = document.getElementById('apology-feedback');
  const actions = document.getElementById('apology-actions');
  const continueWrap = document.getElementById('apology-continue-wrap');
  const line2 = document.getElementById('apology-line-2');
  const btnRefuse = document.getElementById('btn-refuse');

  character?.classList.remove('apology-character--happy', 'apology-character--dramatic');
  mouth?.setAttribute('d', 'M104 123Q110 119 116 123');
  if (feedback) feedback.textContent = '';
  actions?.classList.remove('hidden');
  continueWrap?.classList.add('hidden');
  if (line2) {
    line2.textContent =
      'হ্যাঁ, জানি জানি! Birthday wish দিতে দেরি করে ফেলেছি। এখন চাইলে বকা দিতে পারো, taunt করতে পারো, চাইলে lifetime-এর জন্য pending apology-ও রেখে দিতে পারো। কিন্তু আগে একটু মাফ করে দাও!';
  }
  if (btnRefuse) {
    btnRefuse.textContent = 'না, এত সহজে না! 😏';
  }
}
