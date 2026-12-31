# Meal Planner — UI mockups (not live)

These files are **design exploration only**. The production app at `../index.html` is unchanged.

## Reference apps studied

| App | Why we looked at it |
|-----|---------------------|
| **Todoist** | Warm minimal canvas, single confident accent, list-first hierarchy, opacity-based text — great for “This week” clarity. |
| **Any.do** | Airy cards, soft shadows, one blue accent, pill controls — planner-friendly without clutter. |
| **Paprika** | Recipe-card DNA: spice palette, aisle-sorted groceries, meal calendar as first-class — matches our shop + plan mental model. |
| **Yummly** | Photo-dominant feeds, full-bleed recipe heroes, bottom nav — “Sounds good” discovery pattern. |
| **Whisk / Samsung Food** | Bento dashboards, meal kits + lists on one board, playful color blocks — modern grocery/meal hub. |

Sources: public design write-ups (e.g. Screenrove DESIGN.md pages for Todoist/Any.do), Paprika brand/color essays, Yummly/“Pasta” design-system redesign case studies, and common patterns in recipe-app UX reviews (PCMag, portfolio case studies).

## Three mockup directions

Open **`index.html`** in a browser to jump between them.

| File | Direction | Rationale |
|------|-----------|-----------|
| `direction-warm-desk.html` | **Warm Desk** | Todoist × Paprika: warm paper sidebar, tomato accent, magazine recipe rail — calm planning desktop. |
| `direction-feast-scroll.html` | **Feast Scroll** | Yummly × stories: full-bleed food, horizontal “craving” lanes, floating bottom nav — phone-first discovery. |
| `direction-neon-bento.html` | **Neon Bento** | Whisk × brutal grid: asymmetric bento, electric accents, stats tiles — “command center” for groceries & week. |

## How to review

1. Double-click `mockups/index.html` or open from `Documents\MealPlanner\mockups\`.
2. Use the hub links or open each `direction-*.html` in separate windows for side-by-side.
3. All imagery is remote (Pexels URLs); nothing is stored locally beyond HTML/CSS.

When you pick a direction (or mix), we can port **colors + patterns** into `styles.css` without adopting every layout change.