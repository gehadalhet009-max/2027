# ALYA — A Timeless Connection (New Year 2027)

An intimate, cinematic, interactive digital gift crafted for **Alya** by **Jihad** to welcome **New Year 2027**.

---

## Project Structure

```text
ALYA_NEW_YEAR_2027/
├── index.html          # Semantic HTML5 shell for all 6 interactive scenes
├── style.css           # Visual design system, 3D envelope, responsive layout & animations
├── script.js           # Scene transitions, typewriter engine, touch/mouse interactions & easter eggs
├── js/
│   ├── audio.js        # Zero-dependency Web Audio API ambient soundtrack & delicate chimes
│   └── cosmos.js       # High-DPI Canvas 2D cosmic engine (parallax stars, morphing constellation, binary orbit, 2027 bursts, petals)
├── assets/
│   └── favicon.svg     # Custom ALYA star monogram emblem
└── README.md           # Setup & GitHub Pages deployment guide
```

---

## Experience Chapters

1. **The Beginning** — Midnight starfield, slow poetic reveal, illuminated `ALYA` title, and entry trigger.
2. **A Rare Soul** — Morphing celestial star constellation with interactive glowing rarity nodes.
3. **Our Little Universe** — Orbiting binary stars connected by harmonic light filaments with an interactive pulse wave.
4. **A Letter For Alya** — Handcrafted 3D CSS perspective envelope with wax seal, unfolding animation, and responsive typewriter letter (with an optional full-reveal button).
5. **2027 — A New Chapter** — Sculpted metallic `2027` numerals, champagne radial bursts, silk-like drifting rose petals, and tap-to-burst sky interactions.
6. **The Final Surprise** — A quiet glowing secret star that unlocks a supernova bloom and the closing dedication from Jihad, with replay and re-read controls.

### Subtle Hidden Details
- **Sound Control** (top right): Ambient celestial music synthesized in real time via Web Audio API. **Off by default** (never autoplays).
- **Hidden Star** (top center): Tap the faint twinkling star for a quiet secret message.
- **Monogram Secret**: Tap `ALYA` in the top-left corner three times to discover a hidden note.
- **Touch / Click Anywhere**: Every tap creates a delicate stardust ripple (or a golden burst during Scene 5).

---

## How to Run Locally

Because this project uses pure HTML5, CSS3, and Vanilla JavaScript with zero build tools or API keys, you can run it immediately:

- **Option 1**: Double-click `index.html` to open it in any modern browser (Chrome, Safari, Edge, Firefox).
- **Option 2 (Recommended)**: Serve locally using Python:
  ```bash
  python3 -m http.server 8080
  ```
  Then visit `http://localhost:8080`.

---

## Deploying to GitHub Pages

1. Create a new repository on GitHub (for example: `alya-2027`).
2. Upload all files inside `ALYA_NEW_YEAR_2027/` (making sure `index.html` is in the repository root).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. After about a minute, your gift will be live at:
   `https://<your-username>.github.io/<repo-name>/`

All paths are relative (`./style.css`, `./script.js`, `./js/...`, `./assets/...`), so GitHub Pages serves everything cleanly with zero configuration changes.

---

## Compatibility & Accessibility

- Responsive across iPhone, Android, tablets, and desktop screens (including safe-area insets).
- High-DPI Canvas scaling capped automatically for smooth 60fps and mobile battery efficiency.
- Respects `prefers-reduced-motion`.
- Pauses rendering cleanly when the browser tab is hidden.
