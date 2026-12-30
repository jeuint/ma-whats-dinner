# Ma What's Dinner — design standards (Neon Bento)

Living style guide for the **live** app. Implementation lives in `styles.css`, `index.html`, and `app.js`. Do not revert to Kitchen OS branding or old green-teal theme without an explicit request.

---

## Design direction

- **Name:** Neon Bento (format 3) — dark “kitchen board,” asymmetric tiles on **This week**, uppercase pill tabs.
- **Mood:** Confident, night-mode, high contrast; food photos provide warmth.
- **Reference mockups** (exploration only, not live): `mockups/direction-neon-bento.html`, `mockups/README.md`.

---

## Color tokens

Use CSS variables in `:root` — extend the palette, don’t hardcode one-off hex values unless necessary (e.g. Rich tab gold).

| Token | Hex | Use |
|--------|-----|-----|
| `--bg` | `#0b0f14` | Page background, inset mini-day cells |
| `--panel` / `--card` | `#141b24` | Tiles, cards, tab idle state |
| `--accent` | `#c8f542` | Primary buttons, active tab, flex-night ring, PWA theme |
| `--accent-dim` | `#a8d434` | Hover / pressed accent (sparingly) |
| `--cyan` | `#5eead4` | Stats numbers, meta labels, joke text, day labels |
| `--hot` | `#ff6b4a` | “Today” mini-day ring, emphasis |
| `--text` | `#e8eef5` | Body copy, titles |
| `--muted` | `#7a8a9e` | Hints, tile headings, secondary labels |
| `--border` | `#1f2936` | Card/tile borders, dividers |
| `--warn` | `#f0b429` | Missing prices / warnings |

**Rich shit** tab & tiles: warm gold gradient on active tab (`#f5d0a8` → `#c9a227`); tile background `linear-gradient(160deg, #2a1810, var(--panel))`, title copy `#f5d0a8`.

**Theme meta:** `#0b0f14` (`theme-color`), manifest `background_color` / `theme_color` match.

---

## Typography

- **Stack:** `"Segoe UI", system-ui, sans-serif` (entire app).
- **App title** (`.app-title`): `clamp(2.75rem, 11vw, 4.5rem)`, weight **900**, letter-spacing **-0.04em**, centered.
- **Daily joke** (`.daily-joke`): `clamp(0.95rem, 2.8vw, 1.1rem)`, weight **500**, color **cyan**.
- **Tile / section labels** (`.tile-heading`): **0.7rem**, uppercase, letter-spacing **0.12em**, `--muted`, weight **700**.
- **Tabs** (`.tab`): **0.72rem**, uppercase, letter-spacing **0.06em**, weight **700**.
- **Body:** line-height **1.45**; hints **0.85rem** `--muted`.

---

## Layout

### Header (headliner)

- `.top-headliner`: centered column; ZIP + Install **absolute top-right** (`.header-corner`).
- No subtitle cluster under the title; joke only below title.
- Mobile ≤520px: extra top padding so title doesn’t overlap ZIP.

### Tab bar

- `.bento-tabs`: horizontal pills; **active** = lime fill + dark text.
- **Do not remove** tabs without a replacement navigation pattern.

### Main width

- `main`: `max-width: 1100px`, centered.

### This week — bento grid (`.bento`)

12-column grid; gap `0.75rem`.

| Tile class | Desktop span | Role |
|------------|--------------|------|
| `.tile-week` | 7 col, 2 row | Mini week + day detail cards |
| `.tile-photo` | 5 col, 2 row | Tonight hero image + caption |
| `.tile-grocery` | 4 col | Grocery snapshot |
| `.tile-rich` | 4 col | Jump to Rich shit |
| `.tile-month` | 4 col | Jump to Month plan |
| `.tile-stats` | 12 col | 4-up stat row |

≤800px: all tiles **full width**; stats **2×2**.

### Other panels

- Wrapped in `.panel-sheet.tile` — same panel radius/border as tiles.

### Mobile-only spacing

- Tweaks live in `@media (max-width: 600px)` for `#panel-week` and `#panel-shop` only.
- **Do not** change desktop spacing when fixing phones.

---

## Components

### Tiles (`.tile`)

- Background `--panel`, border `1px solid --border`, radius **20px**, padding **1rem 1.1rem**.
- **Accent tile** (`.accent`): lime→cyan gradient **3px** top edge (`.tile::before`).
- **Clickable tiles** (`.bento-jump`): full-width button; hover border `cyan` + soft glow.

### Buttons

- **Primary:** `--accent` background, `--bg` text, radius **10px**, weight **700**.
- **Secondary:** `--card` + border; **ghost:** transparent + muted border.

### Recipe cards (`.recipe-pick-card`)

- Grid in `.recipe-grid`; image **140px** tall cover; hover lift + accent border.
- **High protein badge** (`.hp-badge`): only when meal qualifies — small uppercase pill, cool blue tint; never global toggle-driven.

### Week day cards (`.week-day-card`)

- Inset on `--bg`; image column **110px**; DOW label **cyan**.
- Flex nights: dashed border, reduced opacity.

### Mini week (`.days-mini`)

- 7 columns; **today** = `--hot` inset ring; **flex** = `--accent` inset ring.

### Hero tile (`.tile-photo`)

- Full bleed cover; lime gradient overlay; caption bottom, heavy weight, text shadow.

### Dialogs

- `--card` background, `--border`, radius **12px**.

---

## Imagery

- Remote URLs only (Pexels via `food-photos.js` / `mealPhotoUrl()`).
- One unique photo per dish; must match the dish name.
- Lazy load on cards; `referrerpolicy="no-referrer"` on `<img>` where used.

---

## Motion & interaction

- Subtle transitions on cards/tiles (**0.15s**); no heavy animation.
- Bento jump tiles + tabs switch panels via `activateTab()` in `app.js`.

---

## Copy & branding

- Product string: **Ma What's Dinner** (exact apostrophe).
- Tab labels as shipped: **This week**, **Month plan**, **Sounds good**, **Rich shit**, **Grocery & prices**, **My price book**.
- **Never** show build/version strings in the UI.
- **Never** use **Kitchen OS** in user-facing copy.

---

## PWA (design-related)

- Icons: lime on dark (`icons/icon.svg`, `icon-maskable.svg`).
- Manifest `name` / `short_name`: **Ma What's Dinner**.
- Installed app should match live headliner + joke after update (network-first shell).

---

## When changing the UI

1. Read **[DOMINIC-RULES.md](./DOMINIC-RULES.md)** for product rules.
2. Prefer editing tokens in `:root` before sprinkling new colors.
3. Keep bento structure unless Dominic asks to re-layout.
4. Test **desktop unchanged** when editing mobile `@media` blocks.
5. Mock radical ideas in `mockups/` first; merge to live only when requested.

*Last updated: 2026-12-30*