/* One device can hold multiple isolated family accounts. Only the registry is global. */
(function () {
  const REGISTRY_KEY = "mealbox_registry_v1";

  const LEGACY = {
    plan: "mealbox_plan_2027-01_v3",
    ideas: "mealbox_ideas",
    liked: "mealbox_liked_recipes",
    prices: "mealbox_prices",
    zip: "mealbox_zip",
    planVersion: "mealbox_plan_version",
    highProtein: "mealbox_high_protein",
  };

  const PROFILE_EMOJIS = ["🍽️", "👨‍🍳", "🌮", "🥗", "🍕", "🥘", "🌶️", "🧒", "👩", "👨", "⭐", "🐾"];
  const PROFILE_COLORS = ["#c8f542", "#5eead4", "#ff6b4a", "#f0b429", "#a78bfa", "#f472b6", "#38bdf8", "#fb923c"];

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

  function familyBlobKey(familyId) {
    return `mealbox_family_${familyId}_v1`;
  }

  function newId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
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

  function defaultProfiles() {
    return {
      activeId: "default",
      ownerProfileId: "default",
      list: [
        {
          id: "default",
          role: "owner",
          name: "Family",
          emoji: "🍽️",
          color: PROFILE_COLORS[0],
          favorites: "",
          avoidText: "",
          filterFavoritesOnly: false,
        },
      ],
    };
  }

  function normalizeProfilesBlock(block) {
    if (!block || !block.list?.length) return defaultProfiles();
    if (!block.ownerProfileId) {
      const tagged = block.list.find((p) => p.role === "owner");
      block.ownerProfileId = tagged ? tagged.id : block.list[0].id;
    }
    block.list.forEach((p) => {
      if (p.id === block.ownerProfileId) p.role = "owner";
      else if (!p.role) p.role = "member";
    });
    if (!block.list.some((p) => p.id === block.activeId)) block.activeId = block.list[0].id;
    return block;
  }

  function defaultFamilyBlob() {
    return {
      version: 1,
      plan: {},
      ideas: null,
      liked: [],
      prices: [],
      zip: "92021",
      planVersion: null,
      highProtein: false,
      profiles: defaultProfiles(),
      tastes: defaultTastes(),
    };
  }

  let cacheId = null;
  let cache = null;

  function dropCache() {
    cacheId = null;
    cache = null;
  }

  function getRegistry() {
    return loadJson(REGISTRY_KEY, null);
  }

  function saveRegistry(reg) {
    saveJson(REGISTRY_KEY, reg);
  }

  function ensureRegistry() {
    let reg = getRegistry();
    if (reg && reg.families?.length) return reg;
    const id = newId("f");
    saveBlob(id, defaultFamilyBlob());
    reg = {
      version: 1,
      activeFamilyId: id,
      families: [{ id, name: "Our family", emoji: "🏠" }],
    };
    saveRegistry(reg);
    return reg;
  }

  function migrateLegacy() {
    if (getRegistry()) return;
    const blob = defaultFamilyBlob();
    const rawPlan = localStorage.getItem(LEGACY.plan);
    if (rawPlan) {
      try {
        blob.plan = JSON.parse(rawPlan);
      } catch {
        /* ignore */
      }
    }
    const rawIdeas = localStorage.getItem(LEGACY.ideas);
    if (rawIdeas) {
      try {
        blob.ideas = JSON.parse(rawIdeas);
      } catch {
        /* ignore */
      }
    }
    blob.liked = loadJson(LEGACY.liked, []);
    blob.prices = loadJson(LEGACY.prices, []);
    const zip = localStorage.getItem(LEGACY.zip);
    if (zip) blob.zip = zip;
    const pv = localStorage.getItem(LEGACY.planVersion);
    if (pv) blob.planVersion = pv;
    blob.highProtein = localStorage.getItem(LEGACY.highProtein) === "1";

    const familyId = newId("f");
    saveBlob(familyId, blob);
    saveRegistry({
      version: 1,
      activeFamilyId: familyId,
      families: [{ id: familyId, name: "Our family", emoji: "🏠" }],
    });
    Object.values(LEGACY).forEach((k) => localStorage.removeItem(k));
  }

  function saveBlob(familyId, blob) {
    saveJson(familyBlobKey(familyId), blob);
    if (cacheId === familyId) cache = blob;
  }

  function getBlob(familyId) {
    if (!familyId) return defaultFamilyBlob();
    if (cache && cacheId === familyId) return cache;
    const blob = loadJson(familyBlobKey(familyId), null) || defaultFamilyBlob();
    if (!blob.profiles) blob.profiles = defaultProfiles();
    blob.profiles = normalizeProfilesBlock(blob.profiles);
    if (!blob.tastes) blob.tastes = defaultTastes();
    cache = blob;
    cacheId = familyId;
    return blob;
  }

  function getActiveFamilyId() {
    const reg = getRegistry();
    return reg?.activeFamilyId || null;
  }

  function getActiveFamilyMeta() {
    const reg = getRegistry();
    if (!reg) return null;
    return reg.families.find((f) => f.id === reg.activeFamilyId) || reg.families[0];
  }

  function listFamilies() {
    const reg = getRegistry();
    return reg?.families || [];
  }

  function patchActiveBlob(patch) {
    const id = getActiveFamilyId();
    const next = { ...getBlob(id), ...patch };
    saveBlob(id, next);
    return next;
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

  function getTastes() {
    return getBlob(getActiveFamilyId()).tastes || defaultTastes();
  }

  function setTastes(tastes) {
    patchActiveBlob({ tastes: { ...defaultTastes(), ...tastes } });
  }

  function getProfilesBlock() {
    const block = normalizeProfilesBlock(getBlob(getActiveFamilyId()).profiles || defaultProfiles());
    return block;
  }

  function isActiveProfileOwner() {
    const block = getProfilesBlock();
    return block.activeId === block.ownerProfileId;
  }

  function listMemberProfiles() {
    return getProfilesBlock().list;
  }

  function saveProfilesBlock(block) {
    patchActiveBlob({ profiles: block });
  }

  function getActiveProfile() {
    const block = getProfilesBlock();
    return block.list.find((p) => p.id === block.activeId) || block.list[0];
  }

  function setActiveProfileId(profileId) {
    const block = getProfilesBlock();
    if (!block.list.some((p) => p.id === profileId)) return;
    block.activeId = profileId;
    saveProfilesBlock(block);
  }

  function updateActiveProfile(patch) {
    const block = getProfilesBlock();
    const idx = block.list.findIndex((p) => p.id === block.activeId);
    if (idx < 0) return;
    block.list[idx] = { ...block.list[idx], ...patch };
    saveProfilesBlock(block);
  }

  function addMemberProfile() {
    if (!isActiveProfileOwner()) return null;
    const block = getProfilesBlock();
    const n = block.list.length;
    const p = {
      id: newId("p"),
      role: "member",
      name: `Person ${n + 1}`,
      emoji: PROFILE_EMOJIS[n % PROFILE_EMOJIS.length],
      color: PROFILE_COLORS[n % PROFILE_COLORS.length],
      favorites: "",
      avoidText: "",
      filterFavoritesOnly: false,
    };
    block.list.push(p);
    saveProfilesBlock(block);
    return p;
  }

  function removeMemberProfile(profileId) {
    if (!isActiveProfileOwner()) return false;
    const block = getProfilesBlock();
    if (profileId === block.ownerProfileId) return false;
    if (block.list.length <= 1) return false;
    const idx = block.list.findIndex((p) => p.id === profileId);
    if (idx < 0) return false;
    block.list.splice(idx, 1);
    if (block.activeId === profileId) block.activeId = block.ownerProfileId;
    saveProfilesBlock(block);
    return true;
  }

  function switchFamily(familyId) {
    const reg = ensureRegistry();
    if (!reg.families.some((f) => f.id === familyId)) return;
    reg.activeFamilyId = familyId;
    saveRegistry(reg);
    dropCache();
    window.location.reload();
  }

  function createFamily(name) {
    const reg = ensureRegistry();
    const id = newId("f");
    saveBlob(id, defaultFamilyBlob());
    reg.families.push({ id, name: (name || "New family").trim() || "New family", emoji: "🏠" });
    reg.activeFamilyId = id;
    saveRegistry(reg);
    dropCache();
    window.location.reload();
  }

  function deleteFamily(familyId) {
    const reg = ensureRegistry();
    if (reg.families.length <= 1) return false;
    reg.families = reg.families.filter((f) => f.id !== familyId);
    localStorage.removeItem(familyBlobKey(familyId));
    if (reg.activeFamilyId === familyId) reg.activeFamilyId = reg.families[0].id;
    saveRegistry(reg);
    dropCache();
    window.location.reload();
    return true;
  }

  function renameActiveFamily(name) {
    const reg = ensureRegistry();
    const meta = reg.families.find((f) => f.id === reg.activeFamilyId);
    if (!meta) return;
    meta.name = name.trim() || meta.name;
    saveRegistry(reg);
  }

  function exportAllFamilyData() {
    const reg = getRegistry();
    const families = {};
    (reg?.families || []).forEach((f) => {
      families[f.id] = getBlob(f.id);
    });
    return { registry: reg, families };
  }

  function importAllFamilyData(pack) {
    if (!pack?.registry?.families?.length || !pack.families) return false;
    saveRegistry(pack.registry);
    dropCache();
    Object.entries(pack.families).forEach(([id, blob]) => {
      saveBlob(id, blob);
    });
    dropCache();
    return true;
  }

  function migrateLegacyOnly() {
    migrateLegacy();
  }

  function initForSession() {
    const reg = getRegistry();
    if (!reg?.families?.length) return false;
    return true;
  }

  window.MealboxFamily = {
    init: initForSession,
    migrateLegacyOnly,
    initForSession,
    newFamilyId: () => newId("f"),
    createDefaultBlob: defaultFamilyBlob,
    saveBlobPublic: saveBlob,
    saveRegistry,
    REGISTRY_KEY,
    familyBlobKey,
    PROFILE_EMOJIS,
    PROFILE_COLORS,
    getRegistry,
    listFamilies,
    getActiveFamilyId,
    getActiveFamilyMeta,
    renameActiveFamily,
    switchFamily,
    createFamily,
    deleteFamily,
    getBlob,
    patchActiveBlob,
    getTastes,
    setTastes,
    tokenize,
    scoreHaystack,
    getProfilesBlock,
    getActiveProfile,
    setActiveProfileId,
    updateActiveProfile,
    isActiveProfileOwner,
    listMemberProfiles,
    addMemberProfile,
    removeMemberProfile,
    normalizeProfilesBlock,
    exportAllFamilyData,
    importAllFamilyData,
    dropCache,
  };
})();