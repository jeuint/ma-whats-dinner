(function () {
  const FA = window.MealboxFamily;

  function launchApp() {
    if (!FA.initForSession()) return;

  const STORAGE = {
    plan: "mealbox_plan_2027-01_v3",
    ideas: "mealbox_ideas",
    liked: "mealbox_liked_recipes",
    prices: "mealbox_prices",
    zip: "mealbox_zip",
    planVersion: "mealbox_plan_version",
    highProtein: "mealbox_high_protein",
  };

  function familyBlob() {
    return FA.getBlob(FA.getActiveFamilyId());
  }

  const PLAN_YEAR = 2027;
  const PLAN_MONTH = 0;

  const STORES = [
    { id: "albertsons", label: "Albertsons" },
    { id: "costco", label: "Costco" },
    { id: "smartfinal", label: "Smart & Final" },
  ];

  const MEAL_INGREDIENTS = {
    "sticky soy-ginger beef": ["ground beef", "basmati rice", "soy sauce", "honey", "ginger"],
    "butter chicken": ["chicken thighs", "butter chicken simmer sauce", "basmati rice"],
    "carne asada": ["skirt steak", "flour tortillas", "lime", "basmati rice"],
    "cheesy italian chicken": ["chicken breast", "mozzarella", "marinara sauce", "potatoes"],
    "chow mein": ["chicken thighs", "stir fry noodles", "soy sauce"],
    "cheeseburger pasta": ["ground beef", "penne pasta", "cheddar", "tomato"],
    "baked ziti": ["penne pasta", "ricotta", "mozzarella", "marinara sauce"],
    "pesto chicken": ["chicken breast", "penne pasta", "pesto"],
    "teriyaki beef tacos": ["ground beef", "flour tortillas", "teriyaki sauce", "coleslaw mix"],
    "chicken lo mein": ["chicken thighs", "stir fry noodles", "soy sauce"],
    "chipotle beef rigatoni": ["ground beef", "penne pasta", "cheddar"],
    "gyros": ["chicken thighs", "pita", "tzatziki", "potatoes"],
    "lemon-garlic chicken": ["chicken breast", "basmati rice", "lemon", "garlic"],
    "buffalo wraps": ["chicken breast", "tortillas", "hot sauce", "ranch"],
    "garlic butter chicken pasta": ["chicken breast", "penne pasta", "butter", "garlic"],
    "chili cheese dogs": ["hot dogs", "beanless chili", "cheddar", "tater tots"],
    "honey-soy chicken": ["chicken thighs", "basmati rice", "soy sauce", "honey"],
    "spaghetti": ["ground beef", "spaghetti", "marinara sauce"],
    "mango salsa beef tacos": ["ground beef", "flour tortillas", "mango", "lime"],
    "chicken parm": ["chicken breast", "penne pasta", "mozzarella", "marinara sauce"],
    "turkey burgers": ["ground turkey", "buns", "sweet potatoes"],
    "beef broccoli": ["flank steak", "frozen broccoli", "basmati rice", "soy sauce"],
    "pepperoni flatbread": ["pizza dough", "pepperoni", "mozzarella", "honey"],
    "pork chops": ["pork chops", "honey", "potatoes"],
    "coconut curry chicken": ["chicken thighs", "coconut milk", "curry paste", "basmati rice"],
    "burrito bowls": ["ground beef", "basmati rice", "cheddar", "salsa", "avocado"],
    "ziti": ["penne pasta", "ricotta", "mozzarella", "marinara sauce"],
    "fried rice": ["chicken thighs", "basmati rice", "eggs", "soy sauce"],
    "shredded beef tacos": ["skirt steak", "flour tortillas", "salsa"],
    "ravioli": ["ravioli", "italian sausage", "marinara sauce", "peppers"],
    "thai basil beef": ["ground beef", "basmati rice", "thai basil", "soy sauce"],
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normItem(s) {
    return s.trim().toLowerCase();
  }

  function storeSearchUrl(storeId, query, zip) {
    const q = encodeURIComponent(query);
    const z = encodeURIComponent(zip || "92021");
    switch (storeId) {
      case "albertsons":
        return `https://www.albertsons.com/shop/search-results.html?q=${q}`;
      case "costco":
        return `https://www.costco.com/CatalogSearch?dept=All&keyword=${q}`;
      case "smartfinal":
        return `https://www.smartandfinal.com/sm/planning/rsid/130/results?q=${q}`;
      default:
        return `https://www.google.com/search?q=${q}+grocery+near+${z}`;
    }
  }

  function findCatalog(mealName) {
    if (!mealName) return null;
    const lower = mealName.toLowerCase();
    const cat = window.MEALBOX_SEED.mealCatalog || {};
    if (cat[lower]) return cat[lower];
    let best = null;
    for (const [key, val] of Object.entries(cat)) {
      if (lower.includes(key) || key.includes(lower)) {
        if (!best || key.length > best.key.length) best = { key, val };
      }
    }
    return best ? best.val : null;
  }

  function ingredientsForMealName(name) {
    const catalog = findCatalog(name);
    if (catalog && catalog.items) return catalog.items.map((i) => i.name);
    const lower = name.toLowerCase();
    for (const [key, list] of Object.entries(MEAL_INGREDIENTS)) {
      if (lower.includes(key)) return list;
    }
    const idea = getIdeas().find((i) => i.name === name);
    if (idea && idea.ingredients) return idea.ingredients;
    return [];
  }

  function isFlexWeekday(year, month, day) {
    const dow = new Date(year, month, day).getDay();
    return dow === 5 || dow === 6;
  }

  function formatQty(n) {
    if (Number.isInteger(n) || Math.abs(n - Math.round(n)) < 0.05) return String(Math.round(n));
    return n.toFixed(1).replace(/\.0$/, "");
  }

  function isHighProtein() {
    return !!familyBlob().highProtein;
  }

  function setHighProtein(on) {
    FA.patchActiveBlob({ highProtein: !!on });
    const cb = document.getElementById("high-protein-mode");
    if (cb) cb.checked = on;
    renderWeekPanel();
    renderRecipeBoard();
  }

  function getProteinBoost(key) {
    const p = window.MEALBOX_PROTEIN || {};
    if (p[key]) return p[key];
    const lower = (key || "").toLowerCase();
    for (const [k, v] of Object.entries(p)) {
      if (lower.includes(k) || k.includes(lower)) return v;
    }
    return window.MEALBOX_PROTEIN_FALLBACK || null;
  }

  function mealHasHighProteinLabel(key, meta) {
    const tags = meta?.tags || [];
    if (tags.includes("protein")) return true;
    const p = window.MEALBOX_PROTEIN || {};
    let entry = p[key];
    if (!entry) {
      const lower = (key || "").toLowerCase();
      for (const [k, v] of Object.entries(p)) {
        if (lower.includes(k) || k.includes(lower)) {
          entry = v;
          break;
        }
      }
    }
    if (!entry) return false;
    if (entry.badge === "HP") return true;
    return (entry.tags || []).includes("protein");
  }

  function aggregateWeekItems(meals) {
    const map = new Map();
    const addLine = (line) => {
      const key = `${normItem(line.name)}|${line.unit}`;
      const prev = map.get(key) || { name: line.name, unit: line.unit, qty: 0 };
      prev.qty += line.qty;
      map.set(key, prev);
    };
    meals.forEach((mealName) => {
      const catalog = findCatalog(mealName);
      if (!catalog || !catalog.items) return;
      catalog.items.forEach(addLine);
      if (isHighProtein()) {
        const boost = getProteinBoost(catalogKeyForDisplay(mealName));
        (boost?.extras || []).forEach(addLine);
      }
    });
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  function getIdeas() {
    const ideas = familyBlob().ideas;
    return ideas == null ? window.MEALBOX_SEED.starterIdeas : ideas;
  }

  function setIdeas(list) {
    FA.patchActiveBlob({ ideas: list });
  }

  function getPrices() {
    return familyBlob().prices || [];
  }

  function setPrices(list) {
    FA.patchActiveBlob({ prices: list });
  }

  function findPrice(item) {
    const key = normItem(item);
    return getPrices().find((p) => normItem(p.item) === key);
  }

  function getPlan() {
    return familyBlob().plan || {};
  }

  function setPlan(plan) {
    FA.patchActiveBlob({ plan });
  }

  function planDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getMealForDate(date) {
    const plan = getPlan();
    const iso = planDateKey(date);
    if (plan[iso]) return plan[iso];
    if (date.getFullYear() === PLAN_YEAR && date.getMonth() === PLAN_MONTH) {
      const legacy = plan[String(date.getDate())];
      if (legacy) return legacy;
    }
    return "";
  }

  function setMealForDate(date, mealName) {
    const plan = getPlan();
    const iso = planDateKey(date);
    const trimmed = (mealName || "").trim();
    if (trimmed) {
      plan[iso] = trimmed;
      if (date.getFullYear() === PLAN_YEAR && date.getMonth() === PLAN_MONTH) {
        plan[String(date.getDate())] = trimmed;
      }
    } else {
      delete plan[iso];
      if (date.getFullYear() === PLAN_YEAR && date.getMonth() === PLAN_MONTH) {
        delete plan[String(date.getDate())];
      }
    }
    setPlan(plan);
  }

  function getZip() {
    return familyBlob().zip || "92021";
  }

  function mealSuggestionHaystack(key, meta, displayTitle) {
    const title = displayTitle || displayNameForKey(key);
    const catalog = window.MEALBOX_SEED.mealCatalog[key] || findCatalog(title);
    const items = catalog?.items?.map((i) => i.name).join(" ") || "";
    return [
      key,
      title,
      meta?.pitch || "",
      (meta?.tags || []).join(" "),
      items,
      ingredientsForMealName(title).join(" "),
    ]
      .join(" ")
      .toLowerCase();
  }

  function scoreMealKey(key) {
    const meta = findRecipeMeta(key);
    return FA.scoreHaystack(mealSuggestionHaystack(key, meta), FA.getTastes());
  }

  function isProfileFavoriteMeal(mealNameOrKey) {
    if (!mealNameOrKey) return false;
    const fav = (FA.getActiveProfile().favorites || "").toLowerCase();
    if (!fav.trim()) return false;
    const tokens = FA.tokenize(fav.replace(/\n/g, ","));
    const key = catalogKeyForDisplay(mealNameOrKey);
    const lower = mealNameOrKey.toLowerCase();
    return tokens.some((t) => key.includes(t) || lower.includes(t) || t.includes(key));
  }

  function profileAvoidHits(mealName) {
    const avoid = (FA.getActiveProfile().avoidText || "").trim();
    if (!avoid || !mealName) return null;
    const tokens = FA.tokenize(avoid);
    const hay = `${mealName} ${ingredientsForMealName(mealName).join(" ")}`.toLowerCase();
    const hits = tokens.filter((t) => hay.includes(t));
    return hits.length ? hits : null;
  }

  function rankedRecipeKeys() {
    const keys = listRecipeKeys();
    const scored = keys.map((key) => ({ key, ...scoreMealKey(key) }));
    const visible = scored.filter((x) => !x.hide);
    visible.sort(
      (a, b) =>
        b.score - a.score || displayNameForKey(a.key).localeCompare(displayNameForKey(b.key))
    );
    return visible;
  }

  function activeStores() {
    return [...document.querySelectorAll(".store-toggle:checked")].map((el) => el.dataset.store);
  }

  const DEFAULT_MEAL_IMG =
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80";

  function mealImage(key, catalogEntry) {
    const k = (key && catalogKeyForDisplay(key)) || key;
    if (k && typeof window.mealPhotoUrl === "function") return window.mealPhotoUrl(k);
    return (catalogEntry && catalogEntry.image) || DEFAULT_MEAL_IMG;
  }

  // --- Tabs ---
  function activateTab(tabId) {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    const panel = document.getElementById(`panel-${tabId}`);
    if (panel) panel.classList.add("active");
    if (tabId === "week") renderWeekPanel();
    if (tabId === "ideas") renderRecipeBoard();
    if (tabId === "rich") renderRichPanel();
    if (tabId === "shop") document.getElementById("shop-week").value = document.getElementById("week-start").value;
  }

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  document.querySelectorAll(".bento-jump").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  document.body.addEventListener("click", (e) => {
    const jump = e.target.closest(".bento-jump-inline");
    if (jump?.dataset.tab) {
      e.preventDefault();
      activateTab(jump.dataset.tab);
    }
  });

  function findRecipeMeta(mealKey) {
    const recipes = window.MEALBOX_RECIPES || {};
    if (recipes[mealKey]) return recipes[mealKey];
    const lower = mealKey.toLowerCase();
    for (const [k, v] of Object.entries(recipes)) {
      if (lower.includes(k) || k.includes(lower)) return v;
    }
    return { pitch: "Family favorite—full grocery list in This week.", tags: [], steps: [] };
  }

  function displayNameForKey(key) {
    const fromJan = (window.MEALBOX_SEED.january2027 || []).find(
      (m) => m.name.toLowerCase() === key || m.name.toLowerCase().includes(key) || key.includes(m.name.toLowerCase())
    );
    if (fromJan) return fromJan.name;
    return key.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function catalogKeyForDisplay(name) {
    const lower = name.toLowerCase();
    const cat = window.MEALBOX_SEED.mealCatalog || {};
    if (cat[lower]) return lower;
    for (const k of Object.keys(cat)) {
      if (lower.includes(k) || k.includes(lower)) return k;
    }
    return lower;
  }

  function listRecipeKeys() {
    const keys = new Set([
      ...Object.keys(window.MEALBOX_SEED.mealCatalog || {}),
      ...Object.keys(window.MEALBOX_RECIPES || {}),
    ]);
    return [...keys].sort((a, b) => displayNameForKey(a).localeCompare(displayNameForKey(b)));
  }

  function getLiked() {
    return familyBlob().liked || [];
  }

  function setLiked(list) {
    FA.patchActiveBlob({ liked: list });
  }

  function toggleLiked(key) {
    const liked = getLiked();
    const i = liked.indexOf(key);
    if (i >= 0) liked.splice(i, 1);
    else liked.push(key);
    setLiked(liked);
    renderRecipeBoard();
    renderLikedStrip();
  }

  let activeRecipeKey = null;
  let activeFilterTag = "all";

  function renderLikedStrip() {
    const el = document.getElementById("liked-recipes");
    const liked = getLiked();
    if (!liked.length) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.innerHTML =
      "<h3>Your yes list</h3><p class=\"hint\">Meals you said sound good—swap these onto the month anytime.</p><ul>" +
      liked.map((k) => `<li>${displayNameForKey(k)}</li>`).join("") +
      "</ul>";
  }

  function renderRecipeBoard() {
    const grid = document.getElementById("recipe-grid");
    const mood = (document.getElementById("recipe-mood")?.value || "").toLowerCase().trim();
    grid.innerHTML = "";
    renderLikedStrip();

    let boardKeys = rankedRecipeKeys();
    const prof = FA.getActiveProfile();
    if (prof.filterFavoritesOnly) {
      boardKeys = boardKeys.filter((x) => isProfileFavoriteMeal(x.key));
    }
    boardKeys.forEach(({ key, score }) => {
      const meta = findRecipeMeta(key);
      const tags = meta.tags || [];
      const proteinMeta = getProteinBoost(key);
      if (activeFilterTag === "protein") {
        const proteinTagged =
          tags.includes("protein") || (proteinMeta?.tags || []).includes("protein");
        if (!proteinTagged) return;
      } else if (activeFilterTag !== "all" && !tags.includes(activeFilterTag)) return;
      const title = displayNameForKey(key);
      const hay = (title + " " + key + " " + tags.join(" ") + " " + (meta.pitch || "")).toLowerCase();
      if (mood && !mood.split(/\s+/).some((w) => w.length > 2 && hay.includes(w))) return;

      const catalog = window.MEALBOX_SEED.mealCatalog[key] || findCatalog(title);
      const img = mealImage(key, catalog);
      const mins =
        (window.MEALBOX_SEED.january2027 || []).find(
          (m) => m.name.toLowerCase() === key || m.name.toLowerCase().includes(key) || key.includes(m.name.toLowerCase())
        )?.mins || 25;
      const liked = getLiked().includes(key);
      const familyPick = score >= 3 ? '<span class="family-pick-badge">Family pick</span>' : "";
      const myFav = isProfileFavoriteMeal(key) ? '<span class="profile-fav-badge">Your pick</span>' : "";

      const card = document.createElement("article");
      const hpBadge = mealHasHighProteinLabel(key, meta)
        ? '<span class="hp-badge">High protein</span>'
        : "";
      card.className = "recipe-pick-card" + (isProfileFavoriteMeal(key) ? " profile-fav-card" : "");
      card.innerHTML = `
        <img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <div class="pick-body">
          <h3>${title}</h3>${hpBadge}${familyPick}${myFav}
          <p class="pitch">${meta.pitch || ""}</p>
          <p class="meta">${mins} min · ${tags.slice(0, 3).join(" · ") || "dinner"}</p>
          <div class="pick-actions">
            <button type="button" class="btn-open-recipe">See recipe</button>
            <button type="button" class="btn-like ${liked ? "liked" : ""}">${liked ? "Saved" : "Sounds good"}</button>
          </div>
        </div>`;
      card.querySelector(".btn-open-recipe").addEventListener("click", () => openRecipeDialog(key, title));
      card.querySelector(".btn-like").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLiked(key);
      });
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        openRecipeDialog(key, title);
      });
      grid.appendChild(card);
    });
  }

  function renderRichPanel() {
    const grid = document.getElementById("rich-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const rich = window.MEALBOX_RICH || {};
    Object.keys(rich)
      .sort((a, b) => a.localeCompare(b))
      .forEach((key) => {
        const r = rich[key];
        const title = displayNameForKey(key);
        const img = mealImage(key, r);
        const liked = getLiked().includes(key);
        const card = document.createElement("article");
        card.className = "recipe-pick-card rich-pick-card";
        card.innerHTML = `
        <img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <div class="pick-body">
          <span class="rich-cost-badge">~$${r.estCost} groceries</span>
          <h3>${title}</h3>
          <p class="rich-vibe">${r.vibe || "Fine dining · home stove"}</p>
          <p class="pitch">${r.pitch || ""}</p>
          <p class="meta">${r.mins || 45} min · cap under $250</p>
          <div class="pick-actions">
            <button type="button" class="btn-open-recipe">See recipe</button>
            <button type="button" class="btn-like ${liked ? "liked" : ""}">${liked ? "Saved" : "Sounds good"}</button>
          </div>
        </div>`;
        card.querySelector(".btn-open-recipe").addEventListener("click", () => openRecipeDialog(key, title));
        card.querySelector(".btn-like").addEventListener("click", (e) => {
          e.stopPropagation();
          toggleLiked(key);
          renderRichPanel();
        });
        card.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          openRecipeDialog(key, title);
        });
        grid.appendChild(card);
      });
  }

  function openRecipeDialog(key, title) {
    activeRecipeKey = key;
    const rich = (window.MEALBOX_RICH || {})[key];
    const catalog = rich
      ? { items: rich.items, seasonings: rich.seasonings, image: rich.image }
      : window.MEALBOX_SEED.mealCatalog[key] || findCatalog(title);
    const meta = rich
      ? {
          pitch: rich.pitch,
          steps: rich.steps,
          tags: [],
          source: rich.source,
          sourceUrl: rich.sourceUrl,
        }
      : findRecipeMeta(key);
    const body = document.getElementById("recipe-dialog-body");
    const steps =
      meta.steps && meta.steps.length
        ? "<ol class=\"recipe-steps\">" + meta.steps.map((s) => `<li>${s}</li>`).join("") + "</ol>"
        : "<p class=\"hint\">Steps coming soon—use ingredients from This week.</p>";
    const items =
      catalog && catalog.items
        ? "<ul class=\"recipe-ing\">" +
          catalog.items.map((i) => `<li>${formatQty(i.qty)} ${i.unit} ${i.name}</li>`).join("") +
          "</ul>"
        : "";
    const season = catalog && catalog.seasonings ? `<p class=\"recipe-season\"><strong>Seasoning:</strong> ${catalog.seasonings}</p>` : "";
    const boost = getProteinBoost(key);
    const hpBlock = boost
        ? `<aside class="hp-box"><h4>Make high protein</h4><p>${boost.note}</p>${
            boost.extras && boost.extras.length
              ? "<ul class=\"recipe-ing\">" +
                boost.extras.map((i) => `<li>+ ${formatQty(i.qty)} ${i.unit} ${i.name}</li>`).join("") +
                "</ul>"
              : ""
          }</aside>`
        : "";
    const richCost = rich
      ? `<p class="rich-cost-line"><strong>Est. grocery:</strong> ~$${rich.estCost} for 3–4 (under $250 cap) · ${rich.vibe || ""}</p>`
      : "";
    const sourceLine =
      meta.sourceUrl && meta.source
        ? `<p class="recipe-source">Adapted from <a href="${meta.sourceUrl}" target="_blank" rel="noopener noreferrer">${meta.source}</a> — written here in simple steps for our house.</p>`
        : meta.sourceUrl
          ? `<p class="recipe-source"><a href="${meta.sourceUrl}" target="_blank" rel="noopener noreferrer">See original recipe</a> (we simplified the steps).</p>`
          : "";
    body.innerHTML = `
      <h2>${title}</h2>
      <p class="pitch">${meta.pitch || ""}</p>
      ${sourceLine}
      ${richCost}
      ${hpBlock}
      <div class="recipe-dialog-cols">
        <div><h4>Get this</h4>${items}</div>
        <div><h4>How to make it (simple)</h4>${steps}${season}</div>
      </div>`;
    const likeBtn = document.getElementById("recipe-like-btn");
    likeBtn.textContent = getLiked().includes(key) ? "Remove from yes list" : "Sounds good";
    likeBtn.onclick = () => {
      toggleLiked(key);
      likeBtn.textContent = getLiked().includes(key) ? "Remove from yes list" : "Sounds good";
    };
    document.getElementById("recipe-dialog").showModal();
  }

  document.querySelectorAll("#recipe-chips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#recipe-chips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilterTag = chip.dataset.tag;
      renderRecipeBoard();
    });
  });

  document.getElementById("recipe-mood")?.addEventListener("input", () => renderRecipeBoard());

  // --- This week (readable view) ---
  function weekMealsFromStart(startDate) {
    const days = [];
    const start = new Date(startDate);
    start.setHours(12, 0, 0, 0);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      d.setHours(12, 0, 0, 0);
      const dayNum = d.getDate();
      const dow = d.toLocaleDateString("en-US", { weekday: "long" });
      const meal = getMealForDate(d);
      const flexNight = isFlexWeekday(d.getFullYear(), d.getMonth(), dayNum);
      const flex = flexNight && !meal;
      days.push({
        date: d,
        dayNum,
        dow,
        flex,
        flexNight,
        meal,
        label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      });
    }
    return days;
  }

  function sameCalendarDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function abbrevMeal(meal, flex) {
    if (flex) return "Flex";
    if (!meal) return "—";
    const first = meal.trim().split(/\s+/)[0] || "";
    return first.length <= 5 ? first : first.slice(0, 5);
  }

  function renderMonthTeaser(weekStart) {
    const grid = document.getElementById("month-teaser-grid");
    if (!grid) return;
    let activeWeek = 1;
    if (weekStart.getMonth() === PLAN_MONTH && weekStart.getFullYear() === PLAN_YEAR) {
      activeWeek = Math.min(5, Math.floor((weekStart.getDate() - 1) / 7) + 1);
    }
    let html = "";
    for (let i = 1; i <= 5; i++) {
      html += `<i class="${i === activeWeek ? "on" : ""}">W${i}</i>`;
    }
    grid.innerHTML = html;
  }

  function renderWeekPanel() {
    const startVal = document.getElementById("week-start").value;
    const start = startVal ? new Date(startVal + "T12:00:00") : new Date(PLAN_YEAR, PLAN_MONTH, 3);
    const days = weekMealsFromStart(start);
    const plannedMeals = days.filter((d) => d.meal).map((d) => d.meal);
    const aggregated = aggregateWeekItems(plannedMeals);
    const flexLabel = window.MEALBOX_SEED.flexLabel || "Flex night";
    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const miniEl = document.getElementById("week-days-mini");
    if (miniEl) {
      miniEl.innerHTML = "";
      days.forEach((day) => {
        const el = document.createElement("button");
        el.type = "button";
        const dowShort = (day.dow || "").slice(0, 3).toUpperCase();
        const isToday = day.date && sameCalendarDay(day.date, today);
        el.className =
          "mini-day" + (day.flex ? " flex" : "") + (isToday ? " hot" : "");
        el.title = `Set dinner for ${day.dow}`;
        el.innerHTML = `<b>${dowShort}</b>${abbrevMeal(day.meal, day.flex)}`;
        el.addEventListener("click", () => openDayForDate(day.date, day.meal || ""));
        miniEl.appendChild(el);
      });
    }

    const heroCover = document.getElementById("week-hero-cover");
    const heroCaption = document.getElementById("week-hero-caption");
    if (heroCover && heroCaption) {
      let heroDay =
        days.find((d) => d.date && sameCalendarDay(d.date, today) && !d.flex && d.meal) ||
        days.find((d) => !d.flex && d.meal) ||
        days[0];
      if (!heroDay) heroDay = days[0];
      const catalog = heroDay.meal ? findCatalog(heroDay.meal) : null;
      const imgSrc = heroDay.meal ? mealImage(heroDay.meal, catalog) : DEFAULT_MEAL_IMG;
      heroCover.style.backgroundImage = `url("${imgSrc}")`;
      if (heroDay.flex) {
        heroCaption.textContent = `${heroDay.dow}: flex night`;
      } else if (heroDay.meal) {
        const tonight = heroDay.date && sameCalendarDay(heroDay.date, today);
        heroCaption.textContent = `${tonight ? "Tonight" : heroDay.dow}: ${heroDay.meal}`;
      } else {
        heroCaption.textContent = "Pick dinners in month plan";
      }
    }

    const richTeaser = document.getElementById("rich-teaser-title");
    if (richTeaser) {
      const richKeys = Object.keys(window.MEALBOX_RICH || {});
      const pick = richKeys[0];
      richTeaser.textContent = pick ? `${displayNameForKey(pick)} · tap` : "Open the gallery";
    }

    renderMonthTeaser(start);

    const statsEl = document.getElementById("bento-stats");
    if (statsEl) {
      const richCount = Object.keys(window.MEALBOX_RICH || {}).length;
      const nights = days.filter((d) => !d.flex && d.meal).length;
      statsEl.innerHTML = `
        <div class="stat"><strong>${listRecipeKeys().length}</strong><span>Sounds good</span></div>
        <div class="stat"><strong>${richCount}</strong><span>Rich dinners</span></div>
        <div class="stat"><strong>${nights}</strong><span>Planned nights</span></div>
        <div class="stat"><strong>${getLiked().length}</strong><span>Saved yes</span></div>`;
    }

    const shopEl = document.getElementById("week-shopping");
    let shopHtml = `<h2 class="tile-heading">Ingredients this week</h2>`;
    shopHtml += `<p class="shop-lead">Family of 3–4 · totals add across planned dinners${
      isHighProtein() ? " · high protein extras" : ""
    }</p>`;
    if (!aggregated.length) {
      shopHtml += '<p class="week-ing-empty">Load January plan for a list.</p>';
    } else {
      shopHtml += '<ul class="week-ing-grid">';
      aggregated.forEach((line) => {
        const q = formatQty(line.qty);
        shopHtml += `<li><span class="week-ing-qty">${q} ${line.unit}</span> ${line.name}</li>`;
      });
      shopHtml += "</ul>";
    }
    shopEl.innerHTML = shopHtml;

    const daysEl = document.getElementById("week-days");
    daysEl.innerHTML = "";

    days.forEach((day) => {
      const card = document.createElement("article");
      const favMeal = day.meal && isProfileFavoriteMeal(day.meal);
      const avoidHits = day.meal ? profileAvoidHits(day.meal) : null;
      card.className =
        "week-day-card" +
        (day.flex ? " flex-night" : "") +
        (favMeal ? " profile-fav-card" : "") +
        (avoidHits ? " profile-warn-card" : "");
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      const openPicker = () => openDayForDate(day.date, day.meal || "");
      card.addEventListener("click", openPicker);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPicker();
        }
      });
      const catalog = day.meal ? findCatalog(day.meal) : null;
      const imgSrc = day.meal ? mealImage(day.meal, catalog) : DEFAULT_MEAL_IMG;
      let detailHtml = "";
      if (!day.flex && catalog) {
        const ingList =
          catalog.items &&
          "<ul class=\"ing-list\">" +
            catalog.items.map((i) => `<li>${formatQty(i.qty)} ${i.unit} ${i.name}</li>`).join("") +
            "</ul>";
        const seasonText =
          catalog.seasonings ||
          "salt, black pepper, garlic powder (check your pantry)";
        const boost = getProteinBoost(catalogKeyForDisplay(day.meal));
        const hpNote =
          isHighProtein() && boost
            ? `<aside class="hp-inline"><span class="season-label">High protein</span><p>${boost.note}</p></aside>`
            : "";
        const seasonBlock = `<aside class="seasonings"><span class="season-label">Seasoning</span><p>${seasonText}</p>${hpNote}</aside>`;
        detailHtml = `<div class="meal-detail-row">${ingList || ""}${seasonBlock}</div>`;
      }
      const title = day.flex
        ? "Flex night"
        : day.meal
          ? day.meal
          : day.flexNight
            ? "Flex night — tap to plan"
            : "Tap to plan dinner";
      const warnNote = avoidHits
        ? `<p class="profile-warn-note">Heads up for ${FA.getActiveProfile().name}: may include ${avoidHits.join(", ")}</p>`
        : "";
      const favNote = favMeal ? '<p class="profile-fav-note">Your favorite this week</p>' : "";
      card.innerHTML = `
        <img src="${imgSrc}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <div class="body">
          <div class="dow">${day.dow} · ${day.label}</div>
          <h3>${title}</h3>
          ${favNote}${warnNote}
          ${day.flex ? `<p class="hint">${flexLabel}</p>` : detailHtml}
          <p class="week-change-hint">Tap to change</p>
        </div>`;
      daysEl.appendChild(card);
    });
  }

  let editingDate = null;

  function openDayForDate(date, current) {
    editingDate = new Date(date);
    editingDate.setHours(12, 0, 0, 0);
    const title = editingDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    document.getElementById("day-dialog-title").textContent = title;
    fillMealSelect();
    daySelect.value =
      current && [...daySelect.options].some((o) => o.value === current) ? current : "";
    dayCustom.value = current && !daySelect.value ? current : "";
    if (typeof dayDialog.showModal === "function") {
      dayDialog.showModal();
    } else {
      const pick = prompt(`${title} dinner:\n(leave blank to clear)`, current || "");
      if (pick === null) return;
      setMealForDate(editingDate, pick);
      renderCalendar();
      renderWeekPanel();
    }
  }

  document.getElementById("btn-refresh-week").addEventListener("click", renderWeekPanel);
  document.getElementById("week-start").addEventListener("change", () => {
    renderWeekPanel();
    const v = document.getElementById("week-start").value;
    if (v) document.getElementById("shop-week").value = v;
  });

  // --- Calendar ---
  const calendarEl = document.getElementById("calendar");
  const dayDialog = document.getElementById("day-dialog");
  const daySelect = document.getElementById("day-meal-select");
  const dayCustom = document.getElementById("day-meal-custom");

  function renderCalendar() {
    const year = PLAN_YEAR;
    const month = PLAN_MONTH;
    const daysInMonth = 31;
    const flexLabel = "Flex night";
    calendarEl.innerHTML = "";
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      date.setHours(12, 0, 0, 0);
      const dow = date.toLocaleDateString("en-US", { weekday: "short" });
      const flexNight = isFlexWeekday(year, month, d);
      const meal = getMealForDate(date);
      const flex = flexNight && !meal;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-cell" + (flex ? " flex-day" : meal ? "" : " empty");
      const label = flex ? flexLabel : meal || "Tap to plan";
      btn.innerHTML = `<div class="date">Jan ${d} · ${dow}</div><div class="meal">${label}</div>`;
      btn.addEventListener("click", () => openDayForDate(date, meal || ""));
      calendarEl.appendChild(btn);
    }
  }

  function fillMealSelect() {
    const liked = getLiked().map(displayNameForKey);
    const seeds = window.MEALBOX_SEED.january2027.map((m) => m.name);
    const ranked = rankedRecipeKeys().map((x) => displayNameForKey(x.key));
    const names = [...new Set([...liked, ...seeds, ...ranked])];
    const seedSet = new Set(seeds);
    names.sort((a, b) => {
      const ka = catalogKeyForDisplay(a);
      const kb = catalogKeyForDisplay(b);
      const sa = scoreMealKey(ka).score;
      const sb = scoreMealKey(kb).score;
      if (sb !== sa) return sb - sa;
      return a.localeCompare(b);
    });
    daySelect.innerHTML = '<option value="">— pick idea —</option>';
    names.forEach((n) => {
      const ka = catalogKeyForDisplay(n);
      const { hide, score } = scoreMealKey(ka);
      if (hide && !seedSet.has(n) && !liked.includes(n)) return;
      const opt = document.createElement("option");
      opt.value = n;
      opt.textContent = score >= 3 ? `${n} ★` : n;
      daySelect.appendChild(opt);
    });
  }

  document.getElementById("day-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!editingDate) return;
    const name = dayCustom.value.trim() || daySelect.value;
    setMealForDate(editingDate, name);
    renderCalendar();
    renderWeekPanel();
    dayDialog.close();
  });

  document.getElementById("day-clear").addEventListener("click", () => {
    if (!editingDate) return;
    setMealForDate(editingDate, "");
    renderCalendar();
    renderWeekPanel();
    dayDialog.close();
  });

  document.getElementById("btn-load-jan").addEventListener("click", () => {
    const plan = {};
    window.MEALBOX_SEED.january2027.forEach((m) => {
      plan[String(m.day)] = m.name;
    });
    setPlan(plan);
    FA.patchActiveBlob({ planVersion: String(window.MEALBOX_SEED.planVersion || 3) });
    renderCalendar();
    renderRecipeBoard();
    renderWeekPanel();
  });

  document.getElementById("btn-clear-plan").addEventListener("click", () => {
    if (confirm("Clear all meals for January?")) {
      setPlan({});
      renderCalendar();
      renderWeekPanel();
    }
  });

  function showEstimate(title, ingredients) {
    const zip = getZip();
    const body = document.getElementById("estimate-body");
    document.getElementById("estimate-title").textContent = title;
    if (!ingredients.length) ingredients = ingredientsForMealName(title);
    const rows = [];
    let totals = { albertsons: 0, costco: 0, smartfinal: 0 };
    const missing = [];
    ingredients.forEach((item) => {
      const p = findPrice(item);
      if (!p) {
        missing.push(item);
        return;
      }
      STORES.forEach((s) => {
        const val = p[s.id];
        if (typeof val === "number") totals[s.id] += val;
      });
    });
    let html = "<dl>";
    STORES.forEach((s) => {
      html += `<dt>${s.label} est.</dt><dd>$${totals[s.id].toFixed(2)}</dd>`;
    });
    html += "</dl>";
    if (missing.length) {
      html += `<p class="hint">No price book entry: ${missing.join(", ")}</p><p>`;
      missing.forEach((item) => {
        html += `<a href="${storeSearchUrl("albertsons", item, zip)}" target="_blank" rel="noopener">${item} @ Albertsons</a><br/>`;
      });
      html += "</p>";
    }
    body.innerHTML = html;
    document.getElementById("estimate-dialog").showModal();
  }

  // --- Price book ---
  function renderPriceTable() {
    const tbody = document.querySelector("#price-table tbody");
    tbody.innerHTML = "";
    getPrices()
      .sort((a, b) => a.item.localeCompare(b.item))
      .forEach((p, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${p.item}</td>
          <td>${p.unit || ""}</td>
          <td>${fmt(p.albertsons)}</td>
          <td>${fmt(p.costco)}</td>
          <td>${fmt(p.smartfinal)}</td>
          <td><button type="button" data-idx="${idx}">Del</button></td>`;
        tr.querySelector("button").addEventListener("click", () => {
          const list = getPrices();
          list.splice(idx, 1);
          setPrices(list);
          renderPriceTable();
          refreshDatalist();
        });
        tbody.appendChild(tr);
      });
  }

  function fmt(n) {
    return typeof n === "number" && !Number.isNaN(n) ? `$${n.toFixed(2)}` : "—";
  }

  function refreshDatalist() {
    const dl = document.getElementById("ingredient-suggestions");
    dl.innerHTML = "";
    getPrices().forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.item;
      dl.appendChild(opt);
    });
  }

  document.getElementById("price-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const entry = {
      item: normItem(document.getElementById("price-item").value),
      unit: document.getElementById("price-unit").value.trim(),
      albertsons: numOrUndef(document.getElementById("price-albertsons").value),
      costco: numOrUndef(document.getElementById("price-costco").value),
      smartfinal: numOrUndef(document.getElementById("price-smartfinal").value),
      updated: document.getElementById("price-date").value,
    };
    const list = getPrices().filter((p) => normItem(p.item) !== entry.item);
    list.push(entry);
    setPrices(list);
    e.target.reset();
    renderPriceTable();
    refreshDatalist();
  });

  function numOrUndef(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : undefined;
  }

  document.getElementById("btn-seed-prices").addEventListener("click", () => {
    if (!confirm("Load starter SD-area estimates? This won't delete items you already saved.")) return;
    const existing = getPrices();
    const byItem = new Map(existing.map((p) => [normItem(p.item), p]));
    window.MEALBOX_SEED.starterPrices.forEach((p) => {
      const key = normItem(p.item);
      if (!byItem.has(key)) byItem.set(key, { ...p, item: key });
    });
    setPrices([...byItem.values()]);
    renderPriceTable();
    refreshDatalist();
  });

  // --- Shopping list ---
  function mealsForWeek(startDate) {
    const out = [];
    const start = new Date(startDate);
    start.setHours(12, 0, 0, 0);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      d.setHours(12, 0, 0, 0);
      const meal = getMealForDate(d);
      if (meal) out.push(meal);
    }
    return out;
  }

  document.getElementById("btn-build-list").addEventListener("click", () => {
    const weekVal = document.getElementById("shop-week").value;
    const start = weekVal ? new Date(weekVal + "T12:00:00") : new Date(2027, 0, 5);
    const meals = mealsForWeek(start);
    const counts = new Map();
    meals.forEach((meal) => {
      ingredientsForMealName(meal).forEach((ing) => {
        const k = normItem(ing);
        counts.set(k, (counts.get(k) || 0) + 1);
      });
    });
    const stores = activeStores();
    const zip = getZip();
    const totals = {};
    stores.forEach((s) => {
      totals[s] = 0;
    });
    let missingCount = 0;
    const listEl = document.getElementById("shop-list");
    listEl.innerHTML = "";
    [...counts.keys()].sort().forEach((item) => {
      const p = findPrice(item);
      const li = document.createElement("li");
      const left = document.createElement("span");
      left.textContent = `${item} ×${counts.get(item)}`;
      li.appendChild(left);
      stores.forEach((sid) => {
        const span = document.createElement("span");
        if (p && typeof p[sid] === "number") {
          const line = p[sid] * counts.get(item);
          totals[sid] += line;
          span.textContent = `$${line.toFixed(2)}`;
        } else {
          span.textContent = "—";
          missingCount++;
          if (!p) {
            const a = document.createElement("a");
            a.href = storeSearchUrl(sid, item, zip);
            a.target = "_blank";
            a.rel = "noopener";
            a.textContent = `Find @ ${sid}`;
            span.appendChild(document.createTextNode(" "));
            span.appendChild(a);
          }
        }
        li.appendChild(span);
      });
      listEl.appendChild(li);
    });
    const summary = document.getElementById("shop-summary");
    summary.innerHTML = "";
    stores.forEach((sid) => {
      const card = document.createElement("div");
      card.className = "summary-card" + (missingCount ? " missing" : "");
      const label = STORES.find((s) => s.id === sid).label;
      card.innerHTML = `<div>${label} week est.</div><div class="total">$${totals[sid].toFixed(2)}</div>`;
      summary.appendChild(card);
    });
    if (!meals.length) {
      listEl.innerHTML = "<li>Load January plan or set meals on the calendar first.</li>";
    }
  });

  document.getElementById("zip").addEventListener("change", (e) => {
    FA.patchActiveBlob({ zip: e.target.value.trim() });
  });

  const hpCheck = document.getElementById("high-protein-mode");
  if (hpCheck) {
    hpCheck.checked = isHighProtein();
    hpCheck.addEventListener("change", () => setHighProtein(hpCheck.checked));
  }

  document.getElementById("price-date").valueAsDate = new Date();

  function ensurePlanVersion() {
    const ver = familyBlob().planVersion;
    const target = String(window.MEALBOX_SEED.planVersion || 3);
    if (ver !== target) document.getElementById("btn-load-jan").click();
  }

  const DAILY_JOKES = [
    "Why did the taco break up with the burrito? Too wrapped up in themselves.",
    "I told my fridge a joke. It gave me the cold shoulder.",
    "What do you call fake spaghetti? An impasta.",
    "Why don't eggs tell jokes? They'd crack each other up.",
    "Dinner plans: 90% deciding what to eat, 10% eating.",
    "My salad and I aren't dressing alike anymore.",
    "Why did the cookie go to the doctor? It felt crumbly.",
    "Parallel lines have so much in common. It's a shame they'll never meat.",
    "I only have kitchen knives because they're my cutting-edge humor.",
    "What did the grape say when it got stepped on? Nothing—it let out a little wine.",
    "I'm on a seafood diet. I see food and I eat it.",
    "Why did the tomato turn red? Because it saw the salad dressing.",
    "Leftovers are just future-you's microwave treasure.",
    "What do you call a sad coffee? Depresso.",
    "My oven isn't broken; it's just on a permanent preheat of my patience.",
    "Why did the mushroom get invited to parties? He's a fun guy.",
    "Meal prep is just adult lunchables with better branding.",
    "What did one plate say to the other? Lunch is on me.",
    "I asked my dog what's for dinner. He said whatever hits the floor.",
    "Why did the baker go broke? He kneaded dough.",
    "Groceries: where 'just one thing' becomes a cart-wide personality test.",
    "What's a chef's favorite music? Anything with good beets.",
    "I don't need a recipe. I need whoever invented dishwashers.",
    "Why did the banana go to the doctor? It wasn't peeling well.",
    "Friday flex night: democracy, but only if everyone votes for tacos.",
    "What do you call cheese that isn't yours? Nacho cheese.",
    "My spice rack is just a museum of good intentions.",
    "Why did the coffee file a police report? It got mugged.",
    "Cooking tip: if at first you don't sauté, fry, fry again.",
    "What did the baby corn say to mama corn? Where's popcorn?",
    "The road to dinner is paved with 'what sounds good?'",
    "Why don't oysters share? Because they're shellfish.",
    "I thought about going on an all-kale diet, but I chickened out.",
    "What's orange and sounds like a parrot? A carrot.",
    "Rich shit night: when the grocery receipt needs emotional support.",
    "Why did the lettuce win the race? It was ahead of the cabbage.",
    "My favorite exercise is a cross between a lunge and a crunch. I call it lunch.",
    "What do you call a bear with no teeth? A gummy bear.",
    "House rule: no beans. Bean there, tolerated that.",
    "Why did the scarecrow win an award? He was outstanding in his field—and had great stuffing.",
    "Meal plan loaded. Confidence: chef's kiss. Execution: we'll see.",
    "What do elves cook with? Shortening.",
    "I like my steak like I like my jokes: well done.",
    "Why did the fork break up with the spoon? It couldn't handle the stirring drama.",
    "Today's special: whatever's in the week board and vibes.",
    "What do you call a fish with no eyes? A fsh. What do you call dinner with no plan? Tuesday.",
    "The skillet is non-stick; my motivation is not.",
    "Why did the yogurt go to art school? It wanted to be cultured.",
    "Smart & Final run: where 'final' means until next Sunday.",
    "What did the waiter say to the dog? Bone appétit.",
    "I burned my water. It's fine. We don't talk about pasta night.",
    "Why did the cucumber call the police? It got in a pickle.",
    "Kitchen OS retired. Ma still runs the board.",
    "What's a vampire's favorite fruit? A blood orange. What's ours? anything without mustard.",
    "Dinner math: feeds 4 means feeds 3 and a pyramid of snacks.",
    "Why did the bread close its eyes? To loaf around.",
    "If you can't stand the heat, order pizza. It's flex night somewhere.",
    "What do you call a lazy sushi chef? A raw amateur.",
    "Costco chicken: family-sized hope in a foil coffin.",
    "Why did the potato sit down? It was a couch potato waiting for mash time.",
    "Sounds good is a lifestyle, not a button.",
    "What did the hungry clock do? Went back four seconds—for seconds.",
    "El Cajon dinner forecast: partly cloudy with a chance of tacos.",
    "Why don't scientists trust atoms? They make up everything, like my serving sizes.",
    "My price book is fiction until Albertsons proves otherwise.",
    "What do you call an Italian chef who's fixing a leak? A plumber with extra basil.",
    "Ziti twice a month—because happiness has limits.",
    "Why did the oven get promoted? It rose to the occasion.",
    "Green onion OK. Regular onion: not in this house.",
    "What's brown and sticky? A stick. What's green and sticky? Guac—if you mash it.",
  ];

  function dayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    return Math.floor(diff / 86400000);
  }

  function renderDailyJoke() {
    const el = document.getElementById("daily-joke");
    if (!el) return;
    const idx = dayOfYear(new Date()) % DAILY_JOKES.length;
    el.textContent = DAILY_JOKES[idx];
  }

  function renderProfileBar() {
    const p = FA.getActiveProfile();
    const fam = FA.getActiveFamilyMeta();
    const av = document.getElementById("profile-avatar");
    const name = document.getElementById("profile-active-name");
    if (av) {
      av.textContent = p.emoji || "🍽️";
      av.style.background = p.color || FA.PROFILE_COLORS[0];
    }
    if (name) name.textContent = p.name || "Family";
    document.title = `Ma What's Dinner · ${fam?.name || "Family"}`;
  }

  function fillProfileEmojiSelect() {
    const sel = document.getElementById("profile-emoji-input");
    if (!sel || sel.options.length) return;
    FA.PROFILE_EMOJIS.forEach((e) => {
      const o = document.createElement("option");
      o.value = e;
      o.textContent = e;
      sel.appendChild(o);
    });
  }

  function loadProfileEditForm() {
    const p = FA.getActiveProfile();
    document.getElementById("profile-name-input").value = p.name || "";
    document.getElementById("profile-emoji-input").value = p.emoji || "🍽️";
    document.getElementById("profile-color-input").value = p.color || FA.PROFILE_COLORS[0];
    document.getElementById("profile-favorites-input").value = p.favorites || "";
    document.getElementById("profile-avoid-input").value = p.avoidText || "";
    document.getElementById("profile-filter-favorites").checked = !!p.filterFavoritesOnly;
  }

  function renderFamilySwitcher() {
    const label = document.getElementById("family-active-label");
    const session = window.MealboxAuth?.getSession();
    const active = FA.getActiveFamilyMeta();
    if (label) {
      const who = session?.username ? `@${session.username}` : "";
      label.textContent = `${active?.name || "Family"} ${who} · log out to use a different family login on this phone`;
    }
    const tools = document.getElementById("family-account-tools");
    if (tools) tools.hidden = true;
  }

  function renderProfileDialog() {
    renderFamilySwitcher();
    const ownerPanel = document.getElementById("profile-owner-admin");
    const isOwner = FA.isActiveProfileOwner();
    if (ownerPanel) ownerPanel.hidden = !isOwner;

    const members = FA.listMemberProfiles();
    const countEl = document.getElementById("profile-member-count");
    if (countEl) countEl.textContent = `(${members.length})`;

    const memberList = document.getElementById("profile-member-list");
    if (memberList && isOwner) {
      memberList.innerHTML = "";
      const block = FA.getProfilesBlock();
      members.forEach((m) => {
        const li = document.createElement("li");
        li.className = "profile-member-row";
        const role = m.id === block.ownerProfileId ? "Owner" : "Member";
        li.innerHTML = `<span class="member-emoji" style="background:${m.color}">${m.emoji}</span><span class="member-name">${m.name}</span><span class="member-role">${role}</span>`;
        if (m.id !== block.ownerProfileId) {
          const rm = document.createElement("button");
          rm.type = "button";
          rm.className = "ghost member-remove";
          rm.textContent = "Remove";
          rm.addEventListener("click", () => {
            if (!confirm(`Remove ${m.name} from this family account?`)) return;
            FA.removeMemberProfile(m.id);
            renderProfileDialog();
            renderProfileBar();
          });
          li.appendChild(rm);
        }
        memberList.appendChild(li);
      });
    }

    const list = document.getElementById("profile-list");
    if (!list) return;
    list.innerHTML = "";
    members.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "profile-chip" + (m.id === FA.getProfilesBlock().activeId ? " active" : "");
      btn.innerHTML = `<span class="chip-emoji" style="background:${m.color}">${m.emoji}</span><span>${m.name}</span>`;
      btn.addEventListener("click", () => {
        FA.setActiveProfileId(m.id);
        renderProfileBar();
        renderProfileDialog();
        loadProfileEditForm();
        renderWeekPanel();
        renderRecipeBoard();
      });
      list.appendChild(btn);
    });
    loadProfileEditForm();
  }

  function loadTastesForm() {
    const t = FA.getTastes();
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };
    set("taste-like-cuisines", t.likeCuisines || "");
    set("taste-dislike-cuisines", t.dislikeCuisines || "");
    set("taste-like-ingredients", t.likeIngredients || "");
    set("taste-dislike-ingredients", t.dislikeIngredients || "");
    set("taste-like-types", t.likeMealTypes || "");
    set("taste-dislike-types", t.dislikeMealTypes || "");
    set("taste-want-foods", t.wantFoods || "");
    set("taste-spice-max", t.spiceMax || "any");
    const hide = document.getElementById("taste-hide-disliked");
    if (hide) hide.checked = t.hideDisliked !== false;
  }

  function saveTastesFromForm() {
    FA.setTastes({
      likeCuisines: document.getElementById("taste-like-cuisines")?.value || "",
      dislikeCuisines: document.getElementById("taste-dislike-cuisines")?.value || "",
      likeIngredients: document.getElementById("taste-like-ingredients")?.value || "",
      dislikeIngredients: document.getElementById("taste-dislike-ingredients")?.value || "",
      likeMealTypes: document.getElementById("taste-like-types")?.value || "",
      dislikeMealTypes: document.getElementById("taste-dislike-types")?.value || "",
      wantFoods: document.getElementById("taste-want-foods")?.value || "",
      spiceMax: document.getElementById("taste-spice-max")?.value || "any",
      hideDisliked: document.getElementById("taste-hide-disliked")?.checked !== false,
    });
    renderRecipeBoard();
    fillMealSelect();
  }

  const profileDialog = document.getElementById("profile-dialog");
  document.getElementById("btn-profile")?.addEventListener("click", () => {
    fillProfileEmojiSelect();
    renderProfileDialog();
    profileDialog?.showModal();
  });

  document.getElementById("profile-save")?.addEventListener("click", () => {
    FA.updateActiveProfile({
      name: document.getElementById("profile-name-input").value.trim() || "Family",
      emoji: document.getElementById("profile-emoji-input").value,
      color: document.getElementById("profile-color-input").value,
      favorites: document.getElementById("profile-favorites-input").value,
      avoidText: document.getElementById("profile-avoid-input").value,
      filterFavoritesOnly: document.getElementById("profile-filter-favorites").checked,
    });
    renderProfileBar();
    renderWeekPanel();
    renderRecipeBoard();
  });

  document.getElementById("profile-add-member")?.addEventListener("click", () => {
    if (!FA.isActiveProfileOwner()) return;
    FA.addMemberProfile();
    renderProfileDialog();
  });

  document.getElementById("family-tastes-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveTastesFromForm();
    const toast = document.getElementById("tastes-saved-toast");
    if (toast) {
      toast.hidden = false;
      setTimeout(() => {
        toast.hidden = true;
      }, 2500);
    }
  });

  document.getElementById("btn-logout")?.addEventListener("click", () => {
    if (confirm("Log out of this family account on this phone?")) window.MealboxAuth.logout();
  });

  // Init
  renderDailyJoke();
  fillProfileEmojiSelect();
  renderProfileBar();
  loadTastesForm();
  document.getElementById("zip").value = getZip();
  document.getElementById("shop-week").value = "2027-01-03";
  document.getElementById("week-start").value = "2027-01-03";
  ensurePlanVersion();
  if (Object.keys(getPlan()).length === 0) {
    document.getElementById("btn-load-jan").click();
  } else {
    renderCalendar();
    renderWeekPanel();
  }
  renderRecipeBoard();
  renderPriceTable();
  refreshDatalist();

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById("btn-install-pwa");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });
  installBtn?.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    if (installBtn) installBtn.hidden = true;
  });

  const BACKUP_VERSION = 3;

  function exportBackup() {
    const pack = {
      app: "ma-whats-dinner",
      backupVersion: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      account: window.MealboxAuth?.exportAccountForActiveFamily(),
      families: FA.exportAllFamilyData(),
    };
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ma-whats-dinner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importBackupFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const pack = JSON.parse(reader.result);
        if (pack.app !== "ma-whats-dinner") {
          alert("That file doesn't look like a Ma What's Dinner backup.");
          return;
        }
        if (!confirm("Replace this device's family accounts and meal data with the backup?")) return;
        if (pack.backupVersion >= 3 && pack.families) {
          if (pack.account) window.MealboxAuth.importFamilyPack(pack);
          else FA.importAllFamilyData(pack.families);
        } else if (pack.backupVersion >= 2 && pack.families) {
          FA.importAllFamilyData(pack.families);
        } else if (pack.data) {
          Object.values(STORAGE).forEach((key) => localStorage.removeItem(key));
          Object.entries(pack.data).forEach(([key, value]) => {
            if (typeof value === "string") localStorage.setItem(key, value);
          });
          localStorage.removeItem(FA.REGISTRY_KEY);
          FA.dropCache();
          FA.migrateLegacyOnly();
        } else {
          alert("Backup format not recognized.");
          return;
        }
        location.reload();
      } catch {
        alert("Could not read that backup file.");
      }
    };
    reader.readAsText(file);
  }

  document.getElementById("btn-export-backup")?.addEventListener("click", exportBackup);
  document.getElementById("btn-import-backup")?.addEventListener("click", () => {
    document.getElementById("import-backup-file")?.click();
  });
  document.getElementById("import-backup-file")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) importBackupFile(file);
    e.target.value = "";
  });

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    const swUrl = new URL("sw.js", document.baseURI).href;
    const scope = new URL("./", document.baseURI).href;
    let swReloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register(swUrl, { scope, updateViaCache: "none" })
      .then((reg) => {
        reg.update().catch(() => {});
        const activateWaiting = (worker) => {
          if (worker) worker.postMessage({ type: "SKIP_WAITING" });
        };
        activateWaiting(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              activateWaiting(installing);
            }
          });
        });
      })
      .catch(() => {});
  }
  }

  window.addEventListener("mealbox-authenticated", launchApp, { once: true });
  const appShell = document.getElementById("app-shell");
  if (appShell && !appShell.hidden) launchApp();
})();