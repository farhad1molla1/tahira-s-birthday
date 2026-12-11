# TECHNICAL ARCHITECTURE — TAHIRA.exe

## 1. Stack & Principles

- **Core:** Semantic HTML5, modular CSS3, Vanilla JavaScript (ES6+ Modules).
- **Graphics:** HTML5 Canvas API (ASCII conversion, pixel reveal, confetti) + inline/custom SVG illustrations.
- **Audio:** Optional Web Audio API synthesized chimes/pops (zero external audio file dependencies, muted by default).
- **Zero Frameworks / Zero Backend:** Runs directly over any static file server and GitHub Pages using relative paths.

---

## 2. Folder Structure

```text
Tahira's Birthday/
├── index.html
├── README.md
├── assets/
│   ├── images/          # Local photographs & clearly labeled SVG placeholders
│   ├── audio/           # Optional local audio assets
│   ├── illustrations/   # Standalone SVG assets if needed
│   └── fonts/           # Optional self-hosted font fallbacks
├── css/
│   ├── variables.css    # Design tokens, colors, typography, spacing
│   ├── main.css         # Base reset, layout shell, typography, accessibility
│   ├── animations.css   # Keyframes & reduced-motion overrides
│   ├── components.css   # Buttons, nav pills, modals, stickers, polaroids
│   ├── scenes.css       # Scene-specific layouts and styling
│   └── responsive.css   # Mobile-first breakpoints (360px -> 1440px)
├── js/
│   ├── main.js          # App bootstrap, global controls, easter eggs
│   ├── config.js        # Centralized editable copy, photo paths, awards, wishes
│   ├── state.js         # Central reactive state store
│   ├── scene-manager.js # Scene transitions, locking/unlocking, lifecycle hooks
│   ├── utilities.js     # DOM helpers, Web Audio synthesizer, confetti, clipboard
│   ├── apology.js       # Scene 01: SORRY.exe interactions
│   ├── terminal.js      # Scene 02: BIRTHDAY PROTOCOL typewriter & progress
│   ├── photo-lab.js     # Scene 03: Tabs/orchestration for Photo Lab
│   ├── ascii-generator.js # Canvas RGB luminance -> ASCII & colorized renderer
│   ├── pixel-reveal.js  # Canvas progressive pixel-block reveal
│   ├── friendship.js    # Scene 04: Flip-card awards
│   ├── birthday-game.js # Scene 05: Interactive cake & candle extinguishing
│   └── final-letter.js  # Scene 06: Envelope animation & exact Bengali letter
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── DESIGN_SYSTEM.md
    ├── TECHNICAL_ARCHITECTURE.md
    ├── FEATURE_SPECIFICATION.md
    └── DEVELOPMENT_ROADMAP.md
```

---

## 3. State & Scene Lifecycle

`state.js` holds:
```js
{
  currentScene: "apology",
  progress: {
    apologyAccepted: false,
    protocolCompleted: false,
    photoLabVisited: false,
    friendshipUnlocked: false,
    gameCompleted: false,
    letterOpened: false
  },
  settings: {
    soundEnabled: false,
    reducedMotion: false
  }
}
```

`scene-manager.js` guarantees:
- Each scene module implements `init()` (idempotent, runs once) and `onEnter()` / `onLeave()` (cleans up `requestAnimationFrame` loops or timers).
- Scenes can be navigated sequentially or via the top progress pill bar once unlocked, without page reloads.
- Resetting the app restores initial state and re-enters Scene 01 cleanly.

---

## 4. Swapping Real Photographs

All photo paths and captions live in `js/config.js` under `PHOTOS`. Each entry includes `src`, `alt`, `caption`, and `isPlaceholder`. Replacing the placeholder paths with real local files in `assets/images/` updates the ASCII engine, Pixel Reveal, Polaroid Scrapbook, and Duo Frame automatically without touching any scene code.
