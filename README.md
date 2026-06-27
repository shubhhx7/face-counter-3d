# Face Counter 3D

A kids' educational browser game built with **React 18 + Vite 5**. Players identify how many faces a 3D shape has across 5 rounds, then receive a star-rated reward screen.

---

## Table of Contents

- [Gameplay](#gameplay)
- [Shapes & Answers](#shapes--answers)
- [Scoring & Stars](#scoring--stars)
- [Project Structure](#project-structure)
- [Key Files](#key-files)
- [Assets](#assets)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [UI Architecture](#ui-architecture)
- [Game Logic Rules](#game-logic-rules)

---

## Gameplay

1. **Home Screen** — Press START to begin.
2. **Game Screen** — Each round shows a shuffled 3D shape and 3 answer buttons (one correct, two wrong). The answer pool is always drawn from `[1, 2, 3, 6]`.
   - Correct answer → shape bounces, green badge, moves to next round.
   - Wrong answer → button shakes, red badge, one retry allowed per round.
   - After 2 wrong attempts the round ends as incorrect and advances automatically.
3. **Result Screen** — Displays score, a 1–3 star rating, and animated reward card with Play Again / Home buttons.

---

## Shapes & Answers

| Shape    | Faces |
|----------|-------|
| Cube     | 6     |
| Cuboid   | 6     |
| Sphere   | 1     |
| Cone     | 2     |
| Cylinder | 3     |

Shapes are shuffled each game so no two games show them in the same order.

---

## Scoring & Stars

| Score | Stars | Title      |
|-------|-------|------------|
| 5 / 5 | ⭐⭐⭐ | PERFECT!   |
| 3–4   | ⭐⭐   | GREAT JOB! |
| 0–2   | ⭐     | NICE TRY!  |

---

## Project Structure

```
face-counter-3d/
├── public/
│   └── assets/                  # Background images, shape PNGs, UI sprites
├── src/
│   ├── assets.js                # Centralised asset URL map
│   ├── index.css                # All styles (game, home, result screens)
│   ├── main.jsx                 # React DOM entry point
│   ├── App.jsx                  # Screen router + shared state
│   ├── data/
│   │   ├── shapes.js            # SHAPES array, TOTAL_ROUNDS, ANSWER_POOL
│   │   └── sprites.js           # UI sprite sheet offsets
│   ├── utils/
│   │   ├── gameUtils.js         # shuffle, generateOptions, getStars, getTitle
│   │   └── soundEffects.js      # playCorrectSound, playWrongSound, playClickSound
│   ├── components/
│   │   ├── AnswerButton.jsx     # Glossy circle button with correct/wrong states
│   │   ├── ShapeDisplay.jsx     # Shape image with bounce animation
│   │   ├── SoundToggle.jsx      # Fixed-position mute button
│   │   ├── SpriteImg.jsx        # CSS sprite helper
│   │   └── ScoreBadge.jsx       # Score display component
│   └── screens/
│       ├── HomeScreen.jsx       # Background + START button
│       ├── GameScreen.jsx       # HUD, question banner, shape, answer row
│       └── ResultScreen.jsx     # Reward card, trophy, ribbon, stars, buttons
├── index.html
├── vite.config.js
└── package.json
```

---

## Key Files

### `src/data/shapes.js`
Single source of truth for shape data. Edit here to add or remove shapes or change face counts.

```js
export const SHAPES = [
  { id: 'cube',     name: 'Cube',     faces: 6 },
  { id: 'sphere',   name: 'Sphere',   faces: 1 },
  // ...
];
export const TOTAL_ROUNDS = 5;
export const ANSWER_POOL  = [1, 2, 3, 6];
```

### `src/utils/gameUtils.js`
Pure functions — no side effects, fully testable.

| Function | Purpose |
|---|---|
| `shuffle(arr)` | Fisher-Yates shuffle |
| `generateOptions(shape)` | Returns 3 shuffled numbers: 1 correct + 2 unique wrong |
| `getStars(score, total)` | Maps score → 1–3 stars |
| `getTitle(score, total)` | Maps score → "Perfect!" / "Great Job!" / "Nice Try!" |

### `src/App.jsx`
Holds all game state (`screen`, `score`, `currentRound`, `roundShapes`, `soundEnabled`). Passes only what each screen needs — no prop drilling beyond one level.

### `src/screens/GameScreen.jsx`
Manages per-round state: `selected`, `feedback`, `locked`, `bouncing`, `attempts`. After 2 wrong attempts it auto-advances via `onRoundComplete(false)`.

### `src/index.css`
Single stylesheet divided into clear sections:

| Section | Lines | Contents |
|---|---|---|
| Global reset | 1–31 | Box-sizing, font, overflow, shared screen base |
| Home Screen | 33–68 | Background, START button |
| Game Screen | 70–327 | HUD, banner, feedback badge, shape, answer row, buttons, mobile breakpoint |
| Result Screen | 329–end | Confetti, trophy, reward card, ribbon, score, stars, buttons |

---

## Assets

All assets live in `public/assets/` and are referenced via `src/assets.js`:

| Key | File | Used by |
|---|---|---|
| `backgrounds.home` | `Home Screen.png` | HomeScreen |
| `backgrounds.game` | `Game Background.png` | GameScreen |
| `backgrounds.result` | `Complete Screen Background.png` | ResultScreen |
| `shapes.cube` | `cube.png` | ShapeDisplay |
| `shapes.cuboid` | `cuboid.png` | ShapeDisplay |
| `shapes.sphere` | `sphere.png` | ShapeDisplay |
| `shapes.cone` | `cone.png` | ShapeDisplay |
| `shapes.cylinder` | `cylinder.png` | ShapeDisplay |
| `ui.buttons` | `UI Buttons.png` | SoundToggle (sprite sheet) |

Background images use `background-size: cover` so they fill the full viewport edge-to-edge on all screen sizes.

---

## Tech Stack

| Tool | Version | Role |
|---|---|---|
| React | 18.3 | UI rendering |
| Vite | 5.4 | Dev server + bundler |
| Plain CSS | — | All styles via `index.css` |
| Web Audio API | — | Procedural sound effects (no audio files needed) |

No TypeScript, no CSS-in-JS, no UI library. Intentionally minimal dependency footprint.

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start dev server (usually http://localhost:5173)
npm run dev

# Production build → dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Bundle to `dist/` |
| `npm run preview` | Serve the `dist/` build locally |

---

## UI Architecture

### Layout approach

Every screen is `position: relative; width: 100vw; height: 100dvh` with `background-size: cover` on the parent div — no wrapper boxes or aspect-ratio containers. This gives true edge-to-edge backgrounds on all viewports including mobile browsers (uses `100dvh` to account for dynamic address bar height).

### Game screen positioning

All gameplay elements are `position: absolute` inside `.game-screen`:

| Element | CSS Position | Role |
|---|---|---|
| `.top-bar` | `top: 0` | Round + score badges |
| `.question-banner` | `top: clamp(48px, 9vh, 84px)` | Frosted card with shape name |
| `.shape-container` | `top: clamp(200px, 36vh, 350px)` | 3D shape image |
| `.answer-row` | `bottom: clamp(105px, 15vh, 165px)` | 3 answer buttons |

The answer buttons' `bottom` value aligns them visually with the three circular pads in the game background image.

### Answer buttons

CSS-only glossy circles — no sprite sheet. Each number has a unique colour gradient:

| Number | Gradient |
|---|---|
| 1 | Orange `#FFA74F → #E85A1A` |
| 2 | Blue `#6DC8FF → #2176C7` |
| 3 | Purple `#C8A8FF → #7B4EE8` |
| 6 | Teal `#4DEBB8 → #00B87A` |

- **Correct state:** `scale(1.16)` + gold glow ring via `box-shadow`.
- **Wrong state:** `btnShake` keyframe (horizontal oscillation) + `brightness(0.74)` dim.

### Result screen

`.result-card-wrapper` (flex column) stacks:

1. **`.result-trophy`** — large emoji with radial `::before` halo glow + `trophyDrop` spring animation; negative `margin-bottom` causes it to overlap the card's top edge.
2. **`.result-card`** — rich warm gradient plaque (`#ffe78a → #ffc35f → #ff9356`) with layered `box-shadow` for outer glow, deep drop-shadow, inset top highlight, and inset bottom shading. An `::before` strip adds a specular shine at the card's top edge.
3. **Inside the card (top to bottom):**
   - `.result-ribbon` — glossy pink pill with yellow text, score-based title (PERFECT! / GREAT JOB! / NICE TRY!)
   - Score display — large 3D layered text shadows on white numerals
   - Star row — `clamp(2.625rem, 6vw, 4.25rem)` emoji stars; lit stars get `brightness(1.18) saturate(1.35)` + double `drop-shadow` glow; dim stars are desaturated
   - Button row — `flex: 1 1 auto` on both buttons so they share width evenly

### Responsive

- `clamp()` used throughout for fluid sizing between mobile and desktop with no breakpoints needed for most elements.
- Hard breakpoint at `max-width: 520px` narrows answer buttons and repositions the shape for portrait phones.
- Buttons wrap to a second line on very narrow screens via `flex-wrap: wrap`.

---

## Game Logic Rules

These values are intentionally fixed and should not be changed without re-testing the full game flow:

- **TOTAL_ROUNDS = 5** — always 5 rounds per game
- **Max 2 wrong attempts** per round — third press auto-advances without penalty
- Shapes are shuffled once at game start — same 5 shapes, different order each game
- `generateOptions` always produces exactly 1 correct answer + 2 unique distractors
- Score increments only on a correct first or second attempt (`wasCorrect` passed to `onRoundComplete`)
- Sound toggle state persists across rounds within a session but resets on page reload
