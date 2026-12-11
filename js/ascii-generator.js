const DENSITY_RAMP = '@#S%?*+;:,. ';

/**
 * Load an image from a local path and return an HTMLImageElement.
 */
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/**
 * Convert an HTMLImageElement to ASCII art (plain text + optional colorized HTML).
 */
export function generateAsciiFromImage(img, { columns = 76, colorized = false } = {}) {
  const aspectRatio = img.naturalHeight / (img.naturalWidth || 1);
  // Monospace glyphs are roughly twice as tall as they are wide
  const rows = Math.max(12, Math.round(columns * aspectRatio * 0.52));

  const canvas = document.createElement('canvas');
  canvas.width = columns;
  canvas.height = rows;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { text: '', html: '' };

  ctx.fillStyle = '#FFF9F2';
  ctx.fillRect(0, 0, columns, rows);
  ctx.drawImage(img, 0, 0, columns, rows);

  const { data } = ctx.getImageData(0, 0, columns, rows);
  const textLines = [];
  const htmlLines = [];

  for (let y = 0; y < rows; y++) {
    let textRow = '';
    let htmlRow = '';

    for (let x = 0; x < columns; x++) {
      const idx = (y * columns + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3] / 255;

      // Blend alpha against cream background
      const br = Math.round(r * a + 255 * (1 - a));
      const bg = Math.round(g * a + 249 * (1 - a));
      const bb = Math.round(b * a + 242 * (1 - a));

      const luminance = 0.299 * br + 0.587 * bg + 0.114 * bb;
      const rampIndex = Math.min(
        DENSITY_RAMP.length - 1,
        Math.floor((luminance / 255) * (DENSITY_RAMP.length - 1))
      );
      const ch = DENSITY_RAMP[rampIndex];
      textRow += ch;

      if (colorized) {
        const safeChar = ch === ' ' ? '&nbsp;' : ch;
        htmlRow += `<span style="color:rgb(${br},${bg},${bb})">${safeChar}</span>`;
      }
    }

    textLines.push(textRow);
    if (colorized) htmlLines.push(htmlRow);
  }

  return {
    text: textLines.join('\n'),
    html: colorized ? htmlLines.join('<br>') : '',
  };
}
