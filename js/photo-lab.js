import { CONFIG } from './config.js';
import { updateProgress } from './state.js';
import { goToScene } from './scene-manager.js';
import { loadImage, generateAsciiFromImage } from './ascii-generator.js';
import { runPixelReveal, stopPixelReveal } from './pixel-reveal.js';
import { copyToClipboard, playTone, showToast } from './utilities.js';

let isColorAscii = false;
let showOriginal = false;
let lastPlainAscii = '';

const ALL_PHOTOS = [CONFIG.PORTRAIT_PHOTO, ...CONFIG.FRIENDSHIP_PHOTOS];

export function initPhotoLab() {
  populatePhotoSelects();
  setupTabs();
  setupAsciiControls();
  setupPixelControls();
  renderScrapbook();
  renderDuoShowcase();

  document.getElementById('btn-to-friendship')?.addEventListener('click', () => {
    updateProgress('friendshipUnlocked', true);
    goToScene('friendship');
  });
}

export function onEnterPhotoLab() {
  updateProgress('photoLabVisited', true);
  renderCurrentAscii();
}

export function onLeavePhotoLab() {
  stopPixelReveal();
}

function populatePhotoSelects() {
  const selects = [
    document.getElementById('ascii-photo-select'),
    document.getElementById('pixel-photo-select'),
  ];

  selects.forEach((select) => {
    if (!select) return;
    select.innerHTML = '';
    ALL_PHOTOS.forEach((photo) => {
      const opt = document.createElement('option');
      opt.value = photo.src;
      opt.textContent = photo.label;
      select.appendChild(opt);
    });
  });
}

function setupTabs() {
  const tabs = document.querySelectorAll('[data-lab-tab]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.labTab;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('lab-tab--active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll('.lab-panel').forEach((panel) => {
        const isMatch = panel.id === `lab-panel-${target}`;
        panel.classList.toggle('lab-panel--active', isMatch);
        panel.hidden = !isMatch;
      });

      if (target === 'pixel') {
        triggerPixelReveal();
      } else {
        stopPixelReveal();
      }

      playTone(580, 0.05, 'sine');
    });
  });
}

function setupAsciiControls() {
  const select = document.getElementById('ascii-photo-select');
  const btnMode = document.getElementById('btn-ascii-mode');
  const btnView = document.getElementById('btn-ascii-view');
  const btnCopy = document.getElementById('btn-ascii-copy');

  select?.addEventListener('change', () => renderCurrentAscii());

  btnMode?.addEventListener('click', () => {
    isColorAscii = !isColorAscii;
    btnMode.textContent = isColorAscii ? 'Color: Pastel RGB' : 'Color: Grayscale';
    renderCurrentAscii();
    playTone(640, 0.05, 'sine');
  });

  btnView?.addEventListener('click', () => {
    showOriginal = !showOriginal;
    btnView.textContent = showOriginal ? 'Show ASCII' : 'Show Original';
    const pre = document.getElementById('ascii-output');
    const img = document.getElementById('ascii-original-img');
    pre?.classList.toggle('hidden', showOriginal);
    img?.classList.toggle('hidden', !showOriginal);
    playTone(540, 0.05, 'sine');
  });

  btnCopy?.addEventListener('click', async () => {
    if (!lastPlainAscii) return;
    try {
      await copyToClipboard(lastPlainAscii);
      showToast('ASCII portrait copied to clipboard!');
      playTone(760, 0.07, 'triangle');
    } catch {
      showToast('Could not copy automatically.');
    }
  });
}

async function renderCurrentAscii() {
  const select = document.getElementById('ascii-photo-select');
  const pre = document.getElementById('ascii-output');
  const originalImg = document.getElementById('ascii-original-img');
  if (!select || !pre || !originalImg) return;

  const src = select.value || ALL_PHOTOS[0].src;
  originalImg.src = src;

  try {
    const img = await loadImage(src);
    const cols = window.innerWidth < 480 ? 58 : 78;
    const { text, html } = generateAsciiFromImage(img, {
      columns: cols,
      colorized: isColorAscii,
    });
    lastPlainAscii = text;

    if (isColorAscii) {
      pre.innerHTML = html;
    } else {
      pre.textContent = text;
    }
  } catch {
    pre.textContent = 'Unable to render ASCII portrait for this image.';
  }
}

function setupPixelControls() {
  const select = document.getElementById('pixel-photo-select');
  const range = document.getElementById('pixel-density-range');
  const valueLabel = document.getElementById('pixel-density-value');
  const btnReplay = document.getElementById('btn-pixel-replay');

  select?.addEventListener('change', () => triggerPixelReveal());
  range?.addEventListener('input', () => {
    if (valueLabel) valueLabel.textContent = `${range.value}px`;
  });
  range?.addEventListener('change', () => triggerPixelReveal());
  btnReplay?.addEventListener('click', () => {
    triggerPixelReveal();
    playTone(620, 0.06, 'sine');
  });
}

function triggerPixelReveal() {
  const canvas = document.getElementById('pixel-reveal-canvas');
  const select = document.getElementById('pixel-photo-select');
  const range = document.getElementById('pixel-density-range');
  if (!canvas || !select) return;
  runPixelReveal(canvas, select.value, Number(range?.value || 40));
}

function renderScrapbook() {
  const board = document.getElementById('scrapbook-board');
  if (!board) return;
  board.innerHTML = '';

  CONFIG.FRIENDSHIP_PHOTOS.forEach((photo, idx) => {
    const card = document.createElement('article');
    const animClass = idx === 0 ? 'polaroid-card--enter-left' : 'polaroid-card--enter-right';
    card.className = `polaroid-card ${photo.variant || ''} ${animClass}`;
    card.style.setProperty('--tilt', photo.tilt || '-2deg');
    card.tabIndex = 0;

    card.innerHTML = `
      <div class="polaroid-tape" aria-hidden="true"></div>
      <span class="polaroid-sticker">${photo.sticker || '✨'}</span>
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
      <p class="polaroid-caption">${photo.caption}</p>
    `;

    const toggleFocus = () => {
      document.querySelectorAll('.polaroid-card').forEach((c) => {
        if (c !== card) c.classList.remove('polaroid-card--focused');
      });
      card.classList.toggle('polaroid-card--focused');
      playTone(660, 0.05, 'sine');
    };

    card.addEventListener('click', toggleFocus);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFocus();
      }
    });

    board.appendChild(card);
  });
}

function renderDuoShowcase() {
  const container = document.getElementById('duo-showcase');
  if (!container) return;
  const highlight = CONFIG.FRIENDSHIP_PHOTOS[1] || CONFIG.FRIENDSHIP_PHOTOS[0];

  container.innerHTML = `
    <div class="duo-frame">
      <img src="${highlight.src}" alt="${highlight.alt}" loading="lazy" />
    </div>
    <p class="duo-caption">✨ ${highlight.caption} ✨</p>
  `;
}
