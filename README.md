# Ma What's Dinner

Meal planner with **month calendar**, **recipe ideas**, and **Albertsons / Costco / Smart & Final** grocery estimates. Runs on your computer or any static web host.

## Send it to someone else

1. Run **`Package-ShareZip.ps1`** (or use **`Ma-Whats-Dinner-share.zip`** on your Desktop after packaging).
2. Email or upload the zip (OneDrive, Google Drive, etc.).
3. They follow **`SEND-TO-A-FRIEND.txt`** inside the zip.
4. Optional: **My price book → Download my backup** and send the JSON so they import your plan.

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

No beans, no fish, no shrimp, no mushrooms, no onion (green onion OK) — adjust ideas anytime.

## ZIP

Default **92021** (El Cajon). Change in the header when you move or shop elsewhere.