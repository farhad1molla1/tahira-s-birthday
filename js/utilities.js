import { getState } from './state.js';

let audioCtx = null;
let toastTimer = null;
let confettiRaf = null;

/**
 * Play a gentle synthesized tone using Web Audio API when sound is enabled.
 */
export function playTone(freq = 520, duration = 0.09, type = 'sine') {
  if (!getState().settings.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio errors gracefully
  }
}

export function playCelebrationChord() {
  if (!getState().settings.soundEnabled) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
    setTimeout(() => playTone(freq, 0.22, 'triangle'), idx * 80);
  });
}

/**
 * Show a temporary accessible toast message.
 */
export function showToast(message, duration = 2600) {
  const el = document.getElementById('app-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, duration);
}

/**
 * Copy text to clipboard with fallback.
 */
export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

/**
 * Launch pastel confetti on the global overlay canvas.
 */
export function launchConfetti(particleCount = 110) {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas || getState().settings.reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  cancelAnimationFrame(confettiRaf);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#C7B4F3', '#F5C6DE', '#BFE4F6', '#BDEBD7', '#FFD6BE', '#FFE9A8'];
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.35,
    vx: (Math.random() - 0.5) * 4,
    vy: 2.5 + Math.random() * 4.2,
    size: 6 + Math.random() * 6,
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    isStar: Math.random() > 0.72,
  }));

  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = 0;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rotation += p.vRot;

      if (p.y < canvas.height + 30) {
        active++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.isStar) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        }
        ctx.restore();
      }
    }

    frames++;
    if (active > 0 && frames < 240) {
      confettiRaf = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  confettiRaf = requestAnimationFrame(tick);
}

export function stopConfetti() {
  cancelAnimationFrame(confettiRaf);
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  }
}
