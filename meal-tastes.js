/* House taste prefs — one list in localStorage, shapes meal pickers. */
(function () {
  const KEY = "mealbox_tastes_v1";

  function loadJson(fallback) {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function defaultTastes() {
    return {
      likeCuisines: "",
      dislikeCuisines: "",
      likeIngredients: "",
      dislikeIngredients: "",
      likeMealTypes: "",
      dislikeMealTypes: "",
      wantFoods: "",
      spiceMax: "any",
      hideDisliked: true,
    };
  }

  function getTastes() {
    return { ...defaultTastes(), ...loadJson(defaultTastes()) };
  }

  function setTastes(patch) {
    localStorage.setItem(KEY, JSON.stringify({ ...defaultTastes(), ...patch }));
  }

  function tokenize(str) {
    return (str || "")
      .split(/[,;\n]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length > 1);
  }

  function scoreHaystack(hay, tastes) {
    tastes = tastes || getTastes();
    const text = (hay || "").toLowerCase();
    let score = 0;
    let hide = false;

    tokenize(tastes.dislikeIngredients).forEach((t) => {
      if (text.includes(t)) {
        score -= 8;
        if (tastes.hideDisliked) hide = true;
      }
    });
    tokenize(tastes.dislikeCuisines).forEach((t) => {
      if (text.includes(t)) {
        score -= 6;
        if (tastes.hideDisliked) hide = true;
      }
    });
    tokenize(tastes.dislikeMealTypes).forEach((t) => {
      if (text.includes(t)) {
        score -= 5;
        if (tastes.hideDisliked) hide = true;
      }
    });
    tokenize(tastes.likeIngredients).forEach((t) => {
      if (text.includes(t)) score += 3;
    });
    tokenize(tastes.likeCuisines).forEach((t) => {
      if (text.includes(t)) score += 3;
    });
    tokenize(tastes.likeMealTypes).forEach((t) => {
      if (text.includes(t)) score += 2;
    });
    tokenize(tastes.wantFoods).forEach((t) => {
      if (text.includes(t)) score += 5;
    });

    const hotWords = ["chipotle", "cajun", "buffalo", "jalape", "sriracha", "spicy", "hot honey", "blackened", "gochujang"];
    const isHot = hotWords.some((w) => text.includes(w));
    if (tastes.spiceMax === "mild" && isHot) {
      score -= 10;
      if (tastes.hideDisliked) hide = true;
    } else if (tastes.spiceMax === "medium" && (text.includes("jalape") || text.includes("chipotle"))) {
      score -= 4;
    }

    return { score, hide };
  }

  window.MealboxTastes = { getTastes, setTastes, tokenize, scoreHaystack, KEY };
})();