# Vyee Portfolio — Design System & Motion Specification

A pixel-editorial portfolio design system inspired by [`ojan.dev`](https://ojan.dev/) and grounded in Vyee's **Warm Charcoal + Warm Cream + Subtle Amber** palette. Built for dual-theme clarity, crisp 8-bit structural framing, tactile targeting feedback, and accessible motion.

---

## 1. Color Tokens (Dual Theme)

Theme state is controlled via `document.documentElement.dataset.theme` (`"dark"` or `"light"`), initialized synchronously before first paint in `index.html` using `localStorage.getItem('vyee-theme')` (defaulting to `"dark"`).

| Role | CSS Variable | Dark (`[data-theme="dark"]`, default) | Light (`[data-theme="light"]`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--bg-canvas` | `#121110` | `#F5F2EB` | Root page background |
| **Surface** | `--bg-surface` | `#181715` | `#FFFFFF` | Cards, panels, elevated containers |
| **Inset** | `--bg-inset` | `#1F1D1A` | `#ECE8DF` | Tags, code blocks, nested wells |
| **Hairline** | `--border-hairline` | `#2B2824` | `#DDD7CB` | Default `.bingkai-piksel` frame & subtle dividers |
| **Strong** | `--border-strong` | `#3A3630` | `#C5BEB0` | Secondary button borders, active dividers |
| **Line Strong** | `--color-line-strong` | `#6A655C` | `#8A8478` | Interactive hover `.bingkai-piksel` frame |
| **Dashed** | `--border-dashed` | `#322E29` | `#D0C9BC` | `DashedDivider` section separators |
| **Primary Ink** | `--ink-primary` | `#EDE9E0` | `#141311` | Headings, primary CTAs, `.kursor-bidik` reticle |
| **Body** | `--ink-body` | `#C8C2B6` | `#3D3A35` | Paragraphs, descriptions, list items |
| **Muted** | `--ink-muted` | `#8E887C` | `#6B665D` | Metadata, timestamps, secondary labels |
| **Subtle** | `--ink-subtle` | `#5E5A52` | `#8E887C` | Placeholders, disabled text, decorative indices |
| **Accent** | `--accent` | `#D4A359` | `#B47E2C` | Interactive highlights, focus rings, hover states |
| **Accent Soft** | `--accent-soft` | `rgba(212, 163, 89, 0.12)` | `rgba(180, 126, 44, 0.10)` | Text selection, subtle badges |
| **Accent Border** | `--accent-border` | `rgba(212, 163, 89, 0.35)` | `rgba(180, 126, 44, 0.30)` | Highlighted card/badge outlines |

### Glassmorphic Surface Tokens

| Token | Dark (`[data-theme="dark"]`) | Light (`[data-theme="light"]`) |
| :--- | :--- | :--- |
| `--glass-bg` | `rgba(24, 23, 21, 0.82)` | `rgba(248, 247, 244, 0.78)` |
| `--glass-border` | `rgba(237, 233, 224, 0.10)` | `rgba(20, 19, 17, 0.12)` |
| `--glass-shadow` | `inset 0 1px 0 0 rgba(237, 233, 224, 0.12), inset 0 -1px 0 0 rgba(0, 0, 0, 0.28), 0 8px 32px rgba(0, 0, 0, 0.42)` | `inset 0 1px 0 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 0 rgba(20, 19, 17, 0.06), 0 8px 28px rgba(20, 19, 17, 0.08)` |

---

## 2. 4-Font Pixel-Editorial Hierarchy

Loaded via Google Fonts in `index.html` (`Jersey 15`, `Pixelify Sans`, `Silkscreen`, `Geist`, `Geist Mono`) and mapped in Tailwind `@theme`:

| Level | Token | Font Family | Size / Scale | Line Height & Tracking | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `--font-hero` | `"Jersey 15", ui-monospace, monospace` | `clamp(3.5rem, 10vw, 8.5rem)` (`--text-hero`) | `line-height: 0.92`, `letter-spacing: 0.01em` | Hero display headline |
| **Section H2** | `--font-pixel` | `"Pixelify Sans", ui-monospace, monospace` | `clamp(1.75rem, 4.2vw, 3rem)` (`--text-section`) | `line-height: 1.05` | Section titles & major headers |
| **Navbar & Labels** | `--font-silk` | `"Silkscreen", ui-monospace, monospace` | `12px` (`0.75rem`) | `letter-spacing: 0.04em` | Floating navbar links, section index badges, buttons |
| **Body** | `--font-sans` | `"Geist", system-ui, sans-serif` | `16px` (`1rem`) | `line-height: 1.7` | Editorial copy, project summaries, bio |
| **Mono** | `--font-mono` | `"Geist Mono", ui-monospace, monospace` | `12px–15px` | Standard monospace | Tech tags, dates, terminal output, metadata |

---

## 3. Signature Surfaces & Borders

### `.bingkai-piksel` (Stepped Pixel Frame)
Creates authentic knocked-out `2px × 2px` pixel corners without `border-radius` hacks by projecting four cardinal `2px` `box-shadow` offsets:

```css
.bingkai-piksel {
  box-shadow:
    2px 0 0 0 var(--bingkai, var(--border-hairline)),
    -2px 0 0 0 var(--bingkai, var(--border-hairline)),
    0 2px 0 0 var(--bingkai, var(--border-hairline)),
    0 -2px 0 0 var(--bingkai, var(--border-hairline));
  transition: color 0.2s, background-color 0.2s, box-shadow 0.2s;
}
```

- **State Swapping:** Components customize the frame color via `--bingkai` (e.g., `hover:[--bingkai:var(--color-line-strong)]` on interactive cards, or `[--bingkai:var(--ink-primary)]` / `hover:[--bingkai:var(--accent)]` on primary buttons).

### `.glass` (Floating Pill Surface)
Used for the floating navigation bar and back-to-top pill:

```css
.glass {
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  backdrop-filter: blur(12px) saturate(140%);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
}
```

- Includes a specular top rim (`inset 0 1px 0 0 ...`) and bottom depth shadow.
- Navbar pill scales smoothly to `scale(1.035)` on hover / targeting (`data-dibidik`).

### `DashedDivider`
Section separator using `border-t-2 border-dashed` colored with `var(--border-dashed)`, centered inside the `max-w-[1040px]` editorial container.

---

## 4. `.kursor-bidik` Targeting Reticle Cursor

A custom DOM-based targeting reticle (`position: fixed; top: 0; left: 0; width: 34px; height: 34px; pointer-events: none; z-index: 1000`) that replaces the native pointer when active (`body[data-kursor-bidik] * { cursor: none !important; }`).

### Anatomy
- **`.kursor-bidik`:** Outer fixed container (`34×34px`, `color: var(--ink-primary)`, `opacity: 0` until `[data-tampil]`).
- **`.kursor-bidik-putar`:** Inner rotating wrapper (`position: absolute; inset: 0`).
- **4 Corner L-Brackets (`.kursor-bidik-siku`):** `12×12px` with `2px` solid border, positioned via `data-sudut`:
  - `ka` (kiri-atas / top-left): `top: 0; left: 0; border-width: 2px 0 0 2px;`
  - `kb` (kanan-atas / top-right): `top: 0; right: 0; border-width: 2px 2px 0 0;`
  - `bb` (kanan-bawah / bottom-right): `bottom: 0; right: 0; border-width: 0 2px 2px 0;`
  - `bk` (kiri-bawah / bottom-left): `bottom: 0; left: 0; border-width: 0 0 2px 2px;`
- **Center Dot (`.kursor-bidik-titik`):** `4×4px` square (`background: currentColor; opacity: 0.9; transform: translate(-50%, -50%)`).

### Interactive States
| State | Trigger / Attribute | Visual Behavior |
| :--- | :--- | :--- |
| **Idle** | Default | `.kursor-bidik-putar` spins continuously (`4.2s linear infinite kursor-putar`); brackets & dot at `opacity: 0.9`. |
| **Target Snap** | `[data-membidik]` | Spin pauses (`animation: none`); brackets lock at `opacity: 1`; center dot dims & shrinks (`opacity: 0.32; scale(0.72)`); reticle lerps its position and dimensions to frame the hovered interactive element's bounding box. |
| **Click** | `[data-ditekan]` | Brackets contract (`transform: scale(0.86)`) while center dot pulses outward (`transform: translate(-50%, -50%) scale(1.6)`). |
| **Navbar Zoom** | `data-dibidik` on pill | Floating navbar pill scales to `scale(1.035)` when targeted. |

### Opt-Outs & Accessibility
- **`data-kursor="asli"`:** Restores native `cursor: default !important` inside complex regions (e.g., `SharpModal` dialogs and interactive terminal).
- **`.kursor-teks`:** Inside `data-kursor="asli"`, forces `cursor: text !important` for selectable text/input fields.
- **`data-kursor="lewati"`:** Instructs the reticle tracker to ignore the element for target snapping.
- **Auto-Disable:** Automatically disabled on touch / coarse-pointer devices and when `prefers-reduced-motion: reduce` is active.

---

## 5. Animation & Micro-Interactions

Motion is wrapped in `<MotionConfig reducedMotion="user">` at the app root and guarded by `@media (prefers-reduced-motion: reduce)` in CSS.

- **Multilingual Preloader (`Preloader`):** Cycles localized greetings on initial mount before revealing the main canvas.
- **Per-Character `BlurTextReveal` & Hero Scroll Parallax:** Staggered blur-to-sharp character/word reveal paired with subtle vertical scroll parallax on the Hero section.
- **Dual CSS Marquee (`.marquee-track`):** Two counter-scrolling skill/stack tracks (`71.25s normal` and `146.41s reverse` linear infinite), pausing smoothly on hover under `@media (hover: hover)` (`.group:hover > .marquee-track`).
- **Spring Card Image Zoom:** Project thumbnails scale using `--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 2.2)` for a crisp overshoot-and-settle feel.
- **Back-to-Top SVG Scroll Progress Ring:** Circular progress indicator driven by scroll position using `pathLength="1"` inside a `.glass` pill.
- **Terminal Easter Egg Cursor (`.kursor-terminal`):** Blinking `_` block cursor using `1.06s step-end infinite kedip-terminal` (`50% { opacity: 0; }`).

---

## 6. Wide 1360px Container & Framer Motion 3D Hanging Clothesline

### Wide Editorial Container
- **Container Width:** Primary editorial sections scale up to `max-w-[1360px]` with responsive gutters `px-6 sm:px-10 lg:px-12` to frame wide 1440px–1920px viewports cleanly without excess side whitespace.
- **Overflow Containment:** Sections featuring 3D perspective depth (`#projects`) use `overflow-x-clip` so angled 3D stage elements and diagonal wires extend smoothly without introducing horizontal scrollbars.

### `HangingClothesline` 3D Gallery (`motion/react`)
The Projects showcase defaults to `viewMode = 'hanging'` with a segmented `Hanging` / `Grid` switcher (`Layers` and `LayoutGrid` icons, `min-h-[44px]`):

- **Two-Zone Desktop Layout (`lg:`):**
  - **Left Pinned Editorial Panel (`lg:w-[370px] xl:w-[400px] z-20`):** Houses project count (`{projects.length} PROJECTS`), Prev / Play-Pause / Next `.bingkai-piksel` controls (`44×44px`), and live active project details inside `<AnimatePresence mode="wait">` synced dynamically to whichever card is hovered or nearest the focal hero point.
  - **Right 3D Perspective Stage (`.clothesline-stage`):** Uses `perspective: 860px; perspective-origin: 56% 38%;` with a diagonal taut wire running from lower-left to upper-right (`x: 6% -> 102%`, `y: 68% -> 14%`).
- **Seamless Modular Loop & Virtual 6-Slot Ring:**
  - Driven by `useMotionValue` + `useAnimationFrame` (`u = ((phase - i / slotCount) % 1 + 1) % 1`).
  - Filtered subsets with fewer than 6 projects repeat across a virtual 6-slot ring (`MIN_VIRTUAL_SLOTS = 6`) so the clothesline always stays populated.
  - Cards fade in near upper-right (`u = 0..0.12`, `scale ~ 0.62`, `translateZ(-240px)`), glide down-left into the focal hero zone (`u ~ 0.70`, `scale ~ 1.0`, peak `zIndex`), and fade out (`u = 0.88..1.0`) before wrapping seamlessly.
- **3D Orientation, Pendulum Sway & Interaction:**
  - Cards hang from `transformOrigin: '50% 0%'` at `rotateY(-22deg) rotateZ(3deg)` with sinusoidal `useTransform` pendulum sway, `useSpring` hover straightening/elevation (`rotateY(-7deg) rotateZ(0deg)`), pan scrubbing (`onPan`), horizontal trackpad wheel scrub, and `animate()` Prev/Next stepping.
  - Skewed `.kartu-gantung` cards carry `data-kursor="lewati"` so `.kursor-bidik` stays smooth.
  - `useReducedMotion()` pauses automatic drift and pendulum sway while keeping Prev/Next stepping and `Grid` mode fully usable.
- **Pure CSS 3D Clothespins & Archival Cards:**
  - **`.jepitan`:** Warm wood-grain gradient (`repeating-linear-gradient`), metallic coil spring pin (`::before`), and cast pinch shadow (`::after`); 2 clothespins clip each card to the wire.
  - **`.kartu-gantung`:** Warm cream archival paper (`#F4EFE3` / `#E5DEC9` border) framing high-contrast `ProjectVisual` (`variant="print"`) schematics and printed footer metadata.
- **Mobile (`< lg`):** Renders a zero-overflow single-focus hanging card carousel with 2 `.jepitan` clothespins, swipe gestures, Prev/Next buttons, and full project details.
