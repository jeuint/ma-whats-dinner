# Ma What's Dinner

Meal planner with **month calendar**, **Sounds good** recipes, **Rich shit** splurge dinners, and **Albertsons / Costco / Smart & Final** grocery estimates.

## Live site (share this link)

**https://jeuint.github.io/ma-whats-dinner/**

---

## Rules for this project (read this first)

**[DOMINIC-RULES.md](./DOMINIC-RULES.md)** — everything Dominic asked for in one place: diet rules, branding, Neon Bento UI, daily joke, photos, PWA, deploy, and **“when I say open, only open the live GitHub Pages URL.”**

Agents and future you should treat that file as the source of truth before changing the app.

## Design standards (Neon Bento)

**[DESIGN-STANDARDS.md](./DESIGN-STANDARDS.md)** — colors, typography, bento grid, tiles/tabs/buttons, imagery, and what not to change. **Read this before editing `styles.css` or layout.**

| Topic | Document |
|--------|-----------|
| Product & behavior rules | [DOMINIC-RULES.md](./DOMINIC-RULES.md) |
| Visual & UI system | [DESIGN-STANDARDS.md](./DESIGN-STANDARDS.md) |

| Topic | Where |
|--------|--------|
| Open only live URL | `DOMINIC-RULES.md` → Opening the app |
| Lime/cyan palette, centered title, daily joke | `DESIGN-STANDARDS.md` |
| No beans / fish / mustard / mushrooms / onion, flex Fri–Sat | `DOMINIC-RULES.md` → Household & diet |
| Unique Pexels photos, no local image files | `DOMINIC-RULES.md` → Photos |
| GitHub Pages = canonical deploy | `DOMINIC-RULES.md` → Deploy & git |

---

## Send it to someone else

1. Run **`Package-ShareZip.ps1`** (or use **`Ma-Whats-Dinner-share.zip`** on your Desktop after packaging).
2. Email or upload the zip (OneDrive, Google Drive, etc.).
3. They follow **`SEND-TO-A-FRIEND.txt`** inside the zip.
4. Optional: **My price book → Download my backup** and send the JSON so they import your plan.
5. Or send the **live link** above — no zip required.

## Your copy (local app)

## Open it (use File Explorer — not Cursor preview)

1. **Win + E** → `Documents\MealPlanner`
2. Double-click **`Open Meal Planner.vbs`** (most reliable)  
   **or** **`Start-MealPlanner.bat`**  
   **or** right‑click **`Open-MealPlanner.ps1`** → **Run with PowerShell**

`index.html` alone works if `.html` files open in Edge/Chrome (not in a code editor).

**Cursor/VS Code:** clicking the file only selects it — use **Reveal in Explorer** and open there.

Data saves in your browser **localStorage** on this PC.

## Install as an app (PWA)

1. Run **`START MEAL PLANNER.bat`** so the site is at **http://127.0.0.1:8766/**
2. In **Chrome** or **Edge**: menu → **Install Ma What's Dinner** / **App available — Install**, or click **Install app** in the header when it appears.
3. The app opens in its own window and caches the meal planner for offline use (recipes & plan — not store websites).

**iPhone:** open the same URL in **Safari** → Share → **Add to Home Screen**.

## What it does

- **Month plan** — tap a day, pick a meal; **Load January 2027 plan** restores your current menu.
- **Ideas** — add meals + ingredients; **Estimate prices** uses your price book.
- **Grocery & prices** — build a week list, see estimated totals per store, open store search for missing items.
- **My price book** — enter what you actually pay (from receipts or walking the aisle). **Starter estimates** are rough El Cajon–area placeholders — **edit them**.

## About “local prices”

Albertsons, Costco, and Smart & Final **do not offer a free public API** for live shelf prices by ZIP. This app:

1. Stores **your** prices per store (best for accuracy).
2. Opens each store’s **search** when something isn’t in the book yet.
3. Compares **weekly dinner totals** across the three stores using that data.

**Future upgrades** (if you want): paste receipt photos, link Flipp weekly ads, or Instacart (if you use it) — still no official Costco in-app pricing without membership tools.

## Your rules (already in the seeded plan)

Full list: **[DOMINIC-RULES.md](./DOMINIC-RULES.md)**. Short version: no beans, no fish, no shrimp, no mustard, no mushrooms, no onion (green onion OK); ziti ~2×/month; Fri/Sat flex nights.

## ZIP

Default **92021** (El Cajon). Change in the header when you move or shop elsewhere.