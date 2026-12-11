import { getState } from './state.js';
import { loadImage } from './ascii-generator.js';

let rafId = null;

export function stopPixelReveal() {
  cancelAnimationFrame(rafId);
  rafId = null;
}

/**
 * Render a progressive pixel-block reveal animation onto the target canvas.
 */
export async function runPixelReveal(canvas, imgSrc, startBlockSize = 40) {
  if (!canvas) return;
  stopPixelReveal();

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  try {
    const img = await loadImage(imgSrc);
    const maxWidth = 480;
    const scale = Math.min(1, maxWidth / (img.naturalWidth || maxWidth));
    const width = Math.round((img.naturalWidth || 480) * scale);
    const height = Math.round((img.naturalHeight || 360) * scale);

    canvas.width = width;
    canvas.height = height;

    if (getState().settings.reducedMotion) {
      ctx.drawImage(img, 0, 0, width, height);
      return;
    }

    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    let currentBlock = Math.max(2, Number(startBlockSize) || 40);
    let lastTick = 0;

    function frame(timestamp) {
      if (timestamp - lastTick < 55) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      lastTick = timestamp;

      if (currentBlock <= 1) {
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(img, 0, 0, width, height);
        rafId = null;
        return;
      }

      const sampleW = Math.max(1, Math.floor(width / currentBlock));
      const sampleH = Math.max(1, Math.floor(height / currentBlock));
      offscreen.width = sampleW;
      offscreen.height = sampleH;

      offCtx.drawImage(img, 0, 0, sampleW, sampleH);

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(offscreen, 0, 0, sampleW, sampleH, 0, 0, width, height);

      currentBlock = Math.max(1, Math.floor(currentBlock * 0.78));
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  } catch {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#463653';
    ctx.font = '14px sans-serif';
    ctx.fillText('Unable to load image.', 20, 40);
  }
}
