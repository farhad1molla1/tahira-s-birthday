# DESIGN SYSTEM — TAHIRA.exe

## 1. Aesthetic Direction

Cute, colorful, charming, whimsical, playful, and polished—with a cohesive pastel storybook aesthetic (never a generic dark hacker theme, except for the brief, intentional contrast of Scene 02's retro terminal).

---

## 2. Color Tokens (`css/variables.css`)

| Token | Hex | Usage |
|---|---|---|
| `--color-lavender` | `#C7B4F3` | Primary accent, envelope base, highlights |
| `--color-soft-pink` | `#F5C6DE` | Secondary accent, stickers, heart/flower details |
| `--color-baby-blue` | `#BFE4F6` | Sky accents, badges, secondary surfaces |
| `--color-mint` | `#BDEBD7` | Success states, acceptance accents, checkmarks |
| `--color-peach` | `#FFD6BE` | Warm highlights, cake frosting accents |
| `--color-butter-yellow` | `#FFE9A8` | Stars, sparkles, award badges, candle glow |
| `--color-cream` | `#FFF9F2` | Primary page background, Polaroid paper |
| `--color-deep-plum` | `#463653` | Primary headings, high-contrast ink, borders |
| `--color-soft-text` | `#62586C` | Body copy, captions, secondary labels |

### Terminal Contrast Palette (Scene 02 Only)
- Background: `#1E1826` (deep plum-tinted charcoal, cohesive with the main plum ink)
- Text: `#BDEBD7` (mint phosphor) & `#FFE9A8` (butter yellow highlights)
- Accent: `#C7B4F3` (lavender prompt)

---

## 3. Typography

Loaded via Google Fonts with reliable system fallbacks:

| Role | Font Family | Fallback |
|---|---|---|
| Headings / Display | `Playfair Display` | `Georgia, serif` |
| Body / UI | `Poppins` | `system-ui, -apple-system, sans-serif` |
| Bengali Content | `Noto Sans Bengali` | `Hind Siliguri, sans-serif` |
| Terminal / ASCII | `JetBrains Mono` | `Consolas, monospace` |
| Handwritten Captions | `Caveat` | `cursive` |

---

## 4. Shape, Elevation & Motion

- **Border Radii:** `--radius-sm: 10px`, `--radius-md: 18px`, `--radius-lg: 28px`, `--radius-pill: 999px`
- **Borders:** Soft `2px solid` deep-plum or pastel-tinted outlines for tactile sticker/storybook feel.
- **Shadows:** Soft plum-tinted shadows (`rgba(70, 54, 83, 0.10)`) rather than harsh black shadows.
- **Motion:** Gentle cubic-bezier easing (`cubic-bezier(0.22, 1, 0.36, 1)`), with full `@media (prefers-reduced-motion: reduce)` support and an in-app Reduced Motion toggle.

---

## 5. Decorative Language

Purposeful, restrained SVG illustrations:
- Tiny 4-point sparkles, five-petal flowers, stars, clouds, ribbons, and pastel stickers.
- Every scene has a distinct visual identity while sharing the global cream/pastel frame and floating scene indicator.
