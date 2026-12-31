# Dominic — rules & preferences from this conversation

Compiled from everything you asked for in this chat (budget, life, **Ma What's Dinner**, design, deploy, and agent behavior). Use this when continuing work on the meal planner or related tasks.

**Live app (canonical):** https://jeuint.github.io/ma-whats-dinner/  
**Repo:** `jeuint/ma-whats-dinner` on GitHub (local checkout: MealPlanner project folder on Dominic’s machine).

**Privacy:** This file is pushed to a public repo — **no PII** (addresses, income/debt, names of people, local paths with usernames, or medical details). App-only preferences and deploy rules only. If sensitive data is ever committed, follow **[SENSITIVE-DATA-REMOVAL.md](./SENSITIVE-DATA-REMOVAL.md)** (GitHub’s history-rewrite + force-push process).

---

## Opening the app

- When you say **open** (or similar), **only** open the **live** GitHub Pages URL: https://jeuint.github.io/ma-whats-dinner/
- **Do not** open `http://127.0.0.1:8766/`, local `index.html`, or `START MEAL PLANNER.bat` unless you **explicitly** ask for local/dev.
- After deploys, prefer the live link; tell you to **hard refresh** (Ctrl+Shift+R) if an old service worker shows a stale UI.
- When you say open the **new** / **updated** version, that means the **live** site with current `main` — not a cached or local copy.

---

## Branding & UI (current live direction)

- App name: **Ma What's Dinner** (capitalized). Not “Family Meal Box,” not **Kitchen OS** in the UI.
- **Neon Bento** layout (format 3) is the live design: dark board, lime/cyan accents, bento week dashboard.
- Header: **large, centered** “Ma What's Dinner” in the headliner bar.
- **No** version labels in the UI (no “v9”, “v11”, etc.) — you don’t want to see version numbers on the page.
- **Removed:** header tagline cluster (“plan dinners · sounds good · grocery · …”), **Kitchen OS** branding, **high protein** toggle/checkbox in the top-right header.
- **Daily joke:** one funny dinner-related joke under the title, **changes every day** (date-keyed list in `app.js`).
- **High protein on recipe cards:** show the “High protein” badge **only** when that specific meal actually qualifies — not because of a global toggle, not on every card.
- **Mobile:** fix spacing on phones for **This week** and **Grocery & prices** only; **do not** change desktop layout for those tweaks.
- Tab bar still exists for: **This week**, **Month plan**, **Sounds good**, **Rich shit**, **Grocery & prices**, **My price book** (bento tiles jump to some of these).

---

## Design standards

Full Neon Bento style guide (colors, type, bento grid, components, imagery, PWA look):

**[DESIGN-STANDARDS.md](./DESIGN-STANDARDS.md)**

Summary:

- **Palette:** dark `#0b0f14` / panels `#141b24`, **lime** primary `#c8f542`, **cyan** secondary `#5eead4`, **hot** `#ff6b4a` for “today.”
- **Header:** centered mega title + cyan daily joke; utilities top-right only (ZIP, install).
- **Layout:** 12-col bento on **This week**; other tabs in `.panel-sheet.tile`; max width 1100px.
- **Type:** Segoe UI/system; uppercase micro-labels on tiles and tabs.
- **Don’t:** Kitchen OS, version badges, or desktop layout changes when fixing mobile spacing.

---

## Household & diet rules (baked into the app)

- **Family:** 3–4 people; default grocery **ZIP** is whatever is set in the app (not repeated here).
- **Stores for prices:** Albertsons, Costco, Smart & Final.
- **No beans** (not as a main; sides/context as you specified earlier).
- **No fish**, **no shrimp** in the plan/recipes.
- **No mustard** in meals.
- **No mushrooms**, **no onion** — **green onion OK**.
- **Ziti** about **2× per month** (cap in planning).
- **Friday & Saturday = flex nights** — no fixed dinner (leftovers, takeout, etc.).
- **Vegetables:** not a big fan; OK if they’re in the dish but don’t lean veggie-forward.
- Likes include: ziti, spaghetti, burgers, hot dogs, chicken parm, carne asada, HelloFresh-style **quick** varied meals — **not** heavy repeating calendar.

---

## Product features you wanted

- Month dinner schedule + **This week** view with **aggregated grocery amounts** (e.g. “2 lb ground beef this week”).
- **Pictures** per day/meal on the week view (sample/stock photos for dish style).
- **Seasonings** shown beside each dish (smaller text to the right).
- **Sounds good** tab: you pick what sounds good; assistant provides **full recipes** (not you inventing from scratch).
- **Recipe steps:** written for beginners — real times/temps, what “done” looks like; no vague four-line copy-paste. Each recipe shows an **adapted from** link to a real publisher (Allrecipes, Budget Bytes, Food Network, etc.) in the app.
- **~50 extra** dishes in Sounds good (you asked for more options).
- **Rich shit** tab: Michelin-style plated dinners, grocery est. **under $250** hard cap (~$85–$225 typical), same house diet rules.
- **Price book** + compare stores; totals use **your** prices; link/search when missing.
- **Share:** backup JSON export/import for other people (each device keeps its own data).
- **PWA:** installable, offline-friendly for recipes/plan; you wanted **you** to set it up, not manual steps for you.
- **GitHub Pages** hosting — you want the agent to set up/push, not “you do git yourself.”
- High protein **mode** existed via toggle; **header toggle removed** — per-meal HP labeling rules above still apply where relevant in data.

---

## Photos

- **Every dish** gets its **own** photo — no shortcuts, no wrong food on cards (e.g. no wrap on steak).
- Audit **all** tabs: Sounds good, extras, Rich shit, etc.
- Use **remote** URLs only — **do not save image files on your PC** (Pexels CDN / stock URLs in `food-photos.js` + `dish-photos-ids.json` pipeline).
- Fix and **push to GitHub Pages** when you ask for photo work to go live.

---

## Mockups (exploration only)

- Researched UI like Todoist, Any.do, Paprika, Yummly, Whisk, Samsung Food.
- **HTML/CSS mockups only** in `mockups/` — **do not** change live site or push mockups unless you say so.
- For mockups: **don’t be bound** by current layouts — “go crazy.”
- Three directions: Warm Desk, Feast Scroll, Neon Bento — hub at `mockups/index.html`.

---

## PWA & caching (live behavior)

- Manifest & icons named **Ma What's Dinner** (not old short names only).
- Service worker: **network-first** for app shell (`index.html`, navigate) and core **CSS/JS/manifest** so header, joke, and layout updates reach installed users.
- Recipe **data** files can stay cache-friendly for **offline**.
- Bump internal cache id when needed; **never** show version to user in UI.
- Auto-activate new service worker + one reload when appropriate.

---

## Deploy & git

- **Share link** = GitHub Pages URL above.
- Commits: agent does the work; Dominic does not run git himself.

### Standing rule from Dominic (spoken 2026-12-30)

> **Standing rule from Dominic:** Always commit and push every change to the Ma What's Dinner app to GitHub **main** automatically and immediately, without asking for permission or confirmation. Auto-deploy to GitHub Pages should make every push live instantly. Dominic does not want to be asked to push — pushing is the default, always. If a push fails, report the failure, but never wait for approval to attempt it.

**Also:** When Dominic asks for updates, document them in **this file** (`DOMINIC-RULES.md`) and in **`.cursor/rules/dominic-auto-push-github.mdc`** — new preferences, standing rules, deploy behavior, product changes, anything that should persist for the next agent session. Then commit and push those readme/rules updates to **`main`** in the same session so they go live with the app (Pages auto-deploy). No permission or confirmation before documenting or pushing.

- **Workflow:** `.github/workflows/pages.yml` runs on every push to `main` (no manual Pages deploy).
- Cursor rule copy: `.cursor/rules/dominic-auto-push-github.mdc` (kept in sync with this section).

---

## Disregarded / cancelled in chat

- Last widget/financial-goals prompts on 2nd monitor — **disregard** (“get rid of last 3 prompts”).
- Home Assistant setup — **cancel** mid-flow.
- Don’t keep building on cancelled threads unless you ask again.

---

## Agent behavior you expect

- **You do it** — don’t hand you manual git/PWA steps when you said you’re not doing it.
- Get the app **running in browser** first when it was “just showing code.”
- When work is done, **open** (live URL per rules above).
- **No version numbers** visible on the meal planner UI.
- **Don’t break** live site when iterating header, joke, or PWA.

---

## Quick reference — file touchpoints

| Area | Files |
|------|--------|
| Design system | `DESIGN-STANDARDS.md`, `styles.css` |
| Layout / header | `index.html`, `styles.css` |
| Logic, joke, tabs, HP badges | `app.js` |
| PWA | `sw.js`, `manifest.webmanifest`, icons |
| Recipes / plan / diet data | `data-seed.js`, `recipes-extra.js`, `rich-dinners.js`, `recipe-details.js` |
| Photos | `food-photos.js`, `dish-photos-ids.json`, `build-food-photos.ps1` |
| Mockups | `mockups/*` (not live) |

*Last consolidated: 2026-12-30 (PII removed from repo copy; auto-push + document updates in rules files).*