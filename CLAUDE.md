# Miahs' Fresh Lemonade — Website

Cinematic scroll-driven landing page for Miah's lemonade stand
([@miahs.lemonade](https://instagram.com/miahs.lemonade)). Orders are placed through the
buyer's own messaging app (SMS or WhatsApp) — there is no backend.

## Stack

- **React 19 + Vite 8** (`npm run dev` → http://localhost:5173, `npm run build` → `dist/`)
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin — theme tokens live in
  [src/index.css](src/index.css) under `@theme` (no tailwind.config file)
- **Lenis** smooth scroll, initialized once in [src/hooks/useLenis.js](src/hooks/useLenis.js)
- Fonts: Fraunces (display serif, SOFT/WONK axes), Yellowtail (script, echoes her logo),
  Karla (body) — loaded in [index.html](index.html)

## Brand

From her Instagram logo/posts: rose pink `#e85d9e` / deep pink `#d0417f`, lemon yellow
`#ffd447`, leaf green `#4f8a4c`, cream `#fff8ec`, warm brown ink `#3b2a20`. Vibe: cute
handmade lemonade stand, elevated to golden-hour beverage-commercial cinematics.

## The scroll-cinematic technique

The "3D" hero is **not** WebGL. Two 6s Higgsfield clips (seedance_2_0, 1080p) were sliced
into ~179 JPGs each (ffmpeg) living in `public/frames/hero/` and `public/frames/pour/`.
[src/components/CinematicScrub.jsx](src/components/CinematicScrub.jsx) preloads the frames
and draws the one matching scroll progress onto a sticky full-viewport canvas, so scrolling
plays the clip forward/backward. Overlay copy lines fade through `[in, out]` progress
windows.

To regenerate frames from a new clip:

```sh
~/.claude/skills/scroll-cinematic/scripts/extract-frames.sh clip.mp4 public/frames/hero 180
~/.claude/skills/scroll-cinematic/scripts/compress-frames.sh public/frames/hero 1600 88
```

Keep ~180 frames at 1600px/q88 (~15MB per section) — more/larger frames slow the initial load.

## Ordering config (IMPORTANT)

Everything editable lives in [src/data/menu.js](src/data/menu.js):

- **`ORDER_PHONE`** — currently the placeholder `+15555555555`. **Swap in the real number**
  (with country code) and both the SMS and WhatsApp checkout buttons update.
- `PRICE` ($8), `SIZE_OZ` (32), and the 4 menu items (name, blurb, image, tint colors).

Checkout ([src/components/CartDrawer.jsx](src/components/CartDrawer.jsx)) composes a
plain-text order and opens `sms:` (`&body=` on iOS, `?body=` elsewhere) or
`https://wa.me/<digits>?text=` links. Cart state persists in `localStorage`
(`miahs-cart-v1`) via [src/store/cart.jsx](src/store/cart.jsx).

## Assets

- `public/img/*.png` — Higgsfield product stills (nano banana, 3:4) for the four menu cards
- `public/frames/{hero,pour}/frame_0001.jpg…` — scroll-scrub sequences
- Site sections: Nav → Hero scrub → Ticker → Menu → PourReveal scrub → Story → Footer → CartDrawer

## Gotchas

- Headless browser screenshots show a blank canvas in the sticky scrub sections — verify
  scrubbing in a real browser or by sampling canvas pixels.
- Lenis owns scrolling; don't add `scroll-behavior: smooth` or a second scroll library.
- The scrub sections hard-code `frameCount={179}` — update if you re-slice with a
  different frame count.
