# FEATURE SPECIFICATION — TAHIRA.exe

## Scene 01 — `SORRY.exe`
- Animated alert card: `CRITICAL BIRTHDAY ALERT!` with status lines (`Birthday detected: YES`, `Wish delivered: NO`, `Excuse quality: VERY POOR`, `Friendship status: UNDER INVESTIGATION`).
- Custom SVG character holding both ears with animated sweat drops and expressive eyes.
- Exact Bengali apology copy and two buttons:
  1. `"আচ্ছা, মাফ করলাম 😂"` -> Acceptance animation, `"Apology accepted! Finally! 😭"`, unlocks Scene 02.
  2. `"না, এত সহজে না! 😏"` -> Dramatic ear-hold animation, funny alternate plea, always allows acceptance afterward.

## Scene 02 — `BIRTHDAY PROTOCOL`
- Compact retro terminal window with typewriter effect, blinking cursor, animated progress bar, and optional sound toggle.
- Exact boot lines ending in `ACCESS GRANTED!`, followed by a smooth transition into the bright pastel universe.

## Scene 03 — `THE PHOTO LAB`
Uses clearly labeled local placeholder SVGs until real photos are supplied in `assets/images/`:
- **Feature A — ASCII Portrait:** Canvas offscreen resize (aspect-ratio preserved), weighted RGB luminance (`0.299R + 0.587G + 0.114B`), density ramp `@#S%?*+;:,. `, grayscale & colorized modes, original/ASCII toggle, smooth reveal, copy-to-clipboard, mobile-readable font scaling.
- **Feature B — Pixel Reveal:** Canvas progressive pixelation reveal from large blocks down to crisp image, adjustable pixel density slider/presets, Replay button, and reduced-motion instant/fade fallback.
- **Feature C — Digital Polaroid Scrapbook:** Tilted Polaroid frames on pastel paper, tape/sticker accents, handwritten captions, smooth inspection/focus transition.
- **Feature D — Farhad + Tahira Special Photo:** Dedicated dual-accent scrapbook frame with glowing border, floating stars/flowers, and caption: *"Among all the random moments, some friendships are simply worth keeping."*

## Scene 04 — `FRIENDSHIP.exe`
- 5 interactive flip/reveal award cards:
  1. Professional Taunt Specialist
  2. Certified Mood Changer
  3. Unexpected Support System
  4. Nonsense Department Head
  5. Friendship Survivor Award
- Flipping cards reveals funny, affectionate descriptions and unlocks progression.

## Scene 05 — `BIRTHDAY MINI GAME`
- Illustrated multi-layer pastel birthday cake with 5 interactive candles.
- Clicking/tapping a candle extinguishes its flame with a smoke puff & sparkle burst.
- Tracks remaining candles; when 0 remain, launches Canvas confetti + stars and displays: `"Finally! At least ekta kaaj thik moto korle. 😂"`.

## Scene 06 — `THE FINAL LETTER`
- Pastel lavender & cream envelope with decorative flowers, wax seal, and floating particles.
- Button: `"Enough nonsense. One last thing..."` opens the envelope and slides out the letter.
- Displays the **exact, unedited Bengali letter** in `Noto Sans Bengali`, followed by: `"Made with friendship, creativity, and a slightly delayed apology."` and a Replay button.

## Additional Creative Features
- **ASCII Birthday Cake:** Mini animated ASCII cake toggleable or viewable in extras/console.
- **Secret Developer Console:** Hidden subtle `</>` button revealing `friendship.status = "NOT NULL";` and `console.log("Happy Birthday, Tahira!");`.
- **Tiny Wish Generator:** Button generating cheerful, non-romantic friendship wishes.
- **Easter Eggs:** Clicking the wax seal / header mascot / terminal status for playful micro-responses.
