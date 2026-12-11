# TAHIRA.exe — Personalized Interactive Birthday Experience

> *"A little apology. A lot of chaos. A genuine friendship."*

An interactive, six-scene personalized birthday web experience built with semantic HTML5, modular CSS3, Vanilla ES6+ JavaScript, Canvas API, and custom SVG illustrations.

---

## Scenes

1. **SORRY.exe** — Interactive late-birthday apology with an illustrated ear-holding character.
2. **BIRTHDAY PROTOCOL** — Retro computer terminal boot sequence.
3. **THE PHOTO LAB** — Canvas ASCII portrait generator (grayscale & color), progressive Pixel Reveal, Digital Polaroid Scrapbook, and a special Farhad + Tahira duo frame.
4. **FRIENDSHIP.exe** — Interactive flip-card friendship awards.
5. **BIRTHDAY MINI GAME** — Illustrated birthday cake with clickable candles and confetti celebration.
6. **THE FINAL LETTER** — Animated pastel envelope revealing a heartfelt Bengali birthday letter.

---

## Bundled Photographs (3 Assets)

All photographs live locally in `assets/images/` and are configured in `js/config.js`:
1. `tahira-portrait.jpg` — Primary portrait for Canvas ASCII (grayscale & Pastel RGB), original photo toggle, and Pixel Reveal.
2. `friendship-selfie-01.jpg` — First Farhad + Tahira selfie in the Polaroid Scrapbook.
3. `friendship-selfie-02.jpg` — Second Farhad + Tahira selfie with a distinct Polaroid composition and Friendship Highlight frame.

> **Privacy Note:** All photo processing happens locally in the browser using Canvas. However, if you deploy this project to a public GitHub Pages repository, any bundled images in `assets/images/` will be publicly accessible.

---

## Running Locally

Because the app uses ES6 modules (`type="module"`), serve it over a local HTTP server rather than opening `index.html` via `file://`:

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Deploying to GitHub Pages

1. Ensure all asset paths in `index.html` and `js/config.js` remain relative (e.g., `./assets/images/...`).
2. Push the repository to GitHub (consider a private repo or private hosting if personal photos are included).
3. Go to **Settings -> Pages**, select the `main` branch and `/ (root)` folder, and save.

---

## Documentation

- [Project Overview](docs/PROJECT_OVERVIEW.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Feature Specification](docs/FEATURE_SPECIFICATION.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
