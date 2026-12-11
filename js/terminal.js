import { CONFIG } from './config.js';
import { getState, updateProgress } from './state.js';
import { goToScene } from './scene-manager.js';
import { playTone, playCelebrationChord } from './utilities.js';

let timerIds = [];
let isRunning = false;

export function initTerminal() {
  document.getElementById('btn-replay-terminal')?.addEventListener('click', () => {
    startTerminalSequence();
  });

  document.getElementById('btn-enter-universe')?.addEventListener('click', () => {
    goToScene('photo-lab');
  });
}

export function onEnterTerminal() {
  if (!getState().progress.protocolCompleted && !isRunning) {
    startTerminalSequence();
  }
}

export function onLeaveTerminal() {
  clearTerminalTimers();
  isRunning = false;
}

function clearTerminalTimers() {
  timerIds.forEach((id) => clearTimeout(id));
  timerIds = [];
}

function startTerminalSequence() {
  clearTerminalTimers();
  isRunning = true;

  const output = document.getElementById('terminal-output');
  const fill = document.getElementById('terminal-progress-fill');
  const label = document.getElementById('terminal-progress-label');
  const bar = document.getElementById('terminal-progressbar');
  const footer = document.getElementById('terminal-footer');

  if (!output || !fill || !label || !bar || !footer) return;

  output.innerHTML = '';
  fill.style.width = '0%';
  label.textContent = '0%';
  bar.setAttribute('aria-valuenow', '0');
  footer.classList.add('hidden');

  const lines = CONFIG.TERMINAL_LINES;
  const reducedMotion = getState().settings.reducedMotion;

  if (reducedMotion) {
    lines.forEach((line, idx) => appendLine(output, line, idx === lines.length - 1, false));
    setProgress(fill, label, bar, 100);
    finishTerminal(footer);
    return;
  }

  let delay = 180;
  lines.forEach((line, idx) => {
    const isLast = idx === lines.length - 1;
    const stepDelay = idx === 0 ? 180 : 380;
    delay += stepDelay;

    const id = setTimeout(() => {
      appendLine(output, line, isLast, true);
      const pct = Math.round(((idx + 1) / lines.length) * 100);
      setProgress(fill, label, bar, pct);
      playTone(isLast ? 880 : 480 + idx * 35, 0.05, 'square');

      if (isLast) {
        finishTerminal(footer);
      }
    }, delay);

    timerIds.push(id);
  });
}

function appendLine(container, text, isGrant, withCursor) {
  container.querySelectorAll('.terminal-cursor').forEach((c) => c.remove());

  const p = document.createElement('p');
  p.className = isGrant ? 'terminal-line terminal-line--grant' : 'terminal-line';
  p.textContent = text;

  if (withCursor) {
    const cursor = document.createElement('span');
    cursor.className = 'terminal-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    p.appendChild(cursor);
  }

  container.appendChild(p);
}

function setProgress(fill, label, bar, pct) {
  fill.style.width = `${pct}%`;
  label.textContent = `${pct}%`;
  bar.setAttribute('aria-valuenow', String(pct));
}

function finishTerminal(footer) {
  isRunning = false;
  updateProgress('protocolCompleted', true);
  footer.classList.remove('hidden');
  playCelebrationChord();
}
