/* Family login — PBKDF2 hashes only; app shell hidden until authenticated. */
(function () {
  const ACCOUNTS_KEY = "mealbox_auth_accounts_v1";
  const SESSION_KEY = "mealbox_auth_session";
  const PBKDF2_ITERATIONS = 150000;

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

  function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let s = "";
    bytes.forEach((b) => {
      s += String.fromCharCode(b);
    });
    return btoa(s);
  }

  function b64ToBuf(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function normUsername(u) {
    return (u || "").trim().toLowerCase();
  }

  function getAccounts() {
    return loadJson(ACCOUNTS_KEY, { version: 1, byUsername: {} });
  }

  function saveAccounts(acc) {
    saveJson(ACCOUNTS_KEY, acc);
  }

  async function deriveHash(password, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
      keyMaterial,
      256
    );
    return bufToB64(bits);
  }

  async function hashPassword(password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await deriveHash(password, salt);
    return { saltB64: bufToB64(salt), hashB64: hash, iterations: PBKDF2_ITERATIONS };
  }

  async function verifyPassword(password, record) {
    const salt = b64ToBuf(record.saltB64);
    const hash = await deriveHash(password, salt);
    return hash === record.hashB64;
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s?.familyId || !s?.username) return null;
      return s;
    } catch {
      return null;
    }
  }

  function setSession(familyId, username) {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ familyId, username, at: Date.now() })
    );
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function showLogin(msg) {
    const gate = document.getElementById("login-gate");
    const shell = document.getElementById("app-shell");
    if (gate) gate.hidden = false;
    if (shell) shell.hidden = true;
    const err = document.getElementById("login-error");
    if (err) {
      err.textContent = msg || "";
      err.hidden = !msg;
    }
  }

  function showApp() {
    const gate = document.getElementById("login-gate");
    const shell = document.getElementById("app-shell");
    if (gate) gate.hidden = true;
    if (shell) shell.hidden = false;
  }

  function setActiveFamily(familyId) {
    const MF = window.MealboxFamily;
    if (!MF) return false;
    const reg = MF.getRegistry();
    if (!reg?.families?.some((f) => f.id === familyId)) return false;
    reg.activeFamilyId = familyId;
    MF.saveRegistry(reg);
    MF.dropCache();
    return true;
  }

  async function login(username, password) {
    const u = normUsername(username);
    const acc = getAccounts();
    const record = acc.byUsername[u];
    if (!record) return { ok: false, error: "No family account with that username on this device." };
    if (!(await verifyPassword(password, record))) return { ok: false, error: "Wrong password." };
    if (!setActiveFamily(record.familyId)) return { ok: false, error: "Family data missing on this device." };
    setSession(record.familyId, u);
    return { ok: true };
  }

  async function register(username, password, familyName) {
    const u = normUsername(username);
    if (u.length < 3) return { ok: false, error: "Username needs at least 3 characters." };
    if ((password || "").length < 6) return { ok: false, error: "Password needs at least 6 characters." };
    const acc = getAccounts();
    if (acc.byUsername[u]) return { ok: false, error: "That username is already taken on this device." };

    const MF = window.MealboxFamily;
    const familyId = MF.newFamilyId();
    const blob = MF.createDefaultBlob();
    MF.saveBlobPublic(familyId, blob);
    let reg = MF.getRegistry();
    if (!reg) {
      reg = {
        version: 1,
        activeFamilyId: familyId,
        families: [
          {
            id: familyId,
            name: (familyName || "Our family").trim() || "Our family",
            emoji: "🏠",
          },
        ],
      };
    } else {
      if (!reg.families.some((f) => f.id === familyId)) {
        reg.families.push({
          id: familyId,
          name: (familyName || "Our family").trim() || "Our family",
          emoji: "🏠",
        });
      }
      reg.activeFamilyId = familyId;
    }
    MF.saveRegistry(reg);

    const { saltB64, hashB64, iterations } = await hashPassword(password);
    acc.byUsername[u] = { familyId, saltB64, hashB64, iterations, role: "owner" };
    saveAccounts(acc);
    setSession(familyId, u);
    return { ok: true };
  }

  async function secureLegacyFamily(username, password, familyName) {
    const MF = window.MealboxFamily;
    MF.migrateLegacyOnly();
    const reg = MF.getRegistry();
    if (!reg?.families?.length) return { ok: false, error: "Nothing to secure." };
    const familyId = reg.activeFamilyId || reg.families[0].id;
    if (familyName) {
      const meta = reg.families.find((f) => f.id === familyId);
      if (meta) meta.name = familyName.trim() || meta.name;
      MF.saveRegistry(reg);
    }
    const u = normUsername(username);
    if (getAccounts().byUsername[u]) return { ok: false, error: "Username taken." };
    if ((password || "").length < 6) return { ok: false, error: "Password needs at least 6 characters." };
    const { saltB64, hashB64, iterations } = await hashPassword(password);
    const acc = getAccounts();
    acc.byUsername[u] = { familyId, saltB64, hashB64, iterations, role: "owner" };
    saveAccounts(acc);
    setSession(familyId, u);
    return { ok: true };
  }

  function needsLegacySecure() {
    const acc = getAccounts();
    if (Object.keys(acc.byUsername || {}).length) return false;
    const MF = window.MealboxFamily;
    MF.migrateLegacyOnly();
    const reg = MF.getRegistry();
    return !!(reg && reg.families?.length);
  }

  function importFamilyPack(pack) {
    if (!pack?.families?.registry || !pack.families?.families) return false;
    window.MealboxFamily.importAllFamilyData(pack.families);
    if (pack.account?.username && pack.account.saltB64 && pack.account.hashB64) {
      const acc = getAccounts();
      const u = normUsername(pack.account.username);
      acc.byUsername[u] = {
        familyId: pack.account.familyId,
        saltB64: pack.account.saltB64,
        hashB64: pack.account.hashB64,
        iterations: pack.account.iterations || PBKDF2_ITERATIONS,
        role: pack.account.role || "owner",
      };
      saveAccounts(acc);
    }
    return true;
  }

  function exportAccountForActiveFamily() {
    const session = getSession();
    if (!session) return null;
    const acc = getAccounts();
    const record = acc.byUsername[session.username];
    if (!record) return null;
    return {
      username: session.username,
      familyId: record.familyId,
      saltB64: record.saltB64,
      hashB64: record.hashB64,
      iterations: record.iterations,
      role: record.role,
    };
  }

  function logout() {
    clearSession();
    window.MealboxFamily?.dropCache();
    showLogin();
    window.location.reload();
  }

  function wireLoginUi() {
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    const legacyForm = document.getElementById("legacy-secure-form");
    const loginPanel = document.getElementById("login-panel");
    const signupPanel = document.getElementById("signup-panel");
    const legacyPanel = document.getElementById("legacy-secure-panel");

    document.getElementById("show-signup")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (loginPanel) loginPanel.hidden = true;
      if (signupPanel) signupPanel.hidden = false;
      if (legacyPanel) legacyPanel.hidden = true;
    });
    document.getElementById("show-login")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (loginPanel) loginPanel.hidden = false;
      if (signupPanel) signupPanel.hidden = true;
    });

    loginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = document.getElementById("login-username").value;
      const pass = document.getElementById("login-password").value;
      const btn = document.getElementById("login-submit");
      if (btn) btn.disabled = true;
      const res = await login(user, pass);
      if (btn) btn.disabled = false;
      if (!res.ok) {
        showLogin(res.error);
        return;
      }
      showApp();
      window.dispatchEvent(new CustomEvent("mealbox-authenticated"));
    });

    signupForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = document.getElementById("signup-username").value;
      const pass = document.getElementById("signup-password").value;
      const pass2 = document.getElementById("signup-password2").value;
      const fam = document.getElementById("signup-family-name").value;
      if (pass !== pass2) {
        showLogin("Passwords do not match.");
        return;
      }
      const btn = document.getElementById("signup-submit");
      if (btn) btn.disabled = true;
      const res = await register(user, pass, fam);
      if (btn) btn.disabled = false;
      if (!res.ok) {
        showLogin(res.error);
        return;
      }
      showApp();
      window.dispatchEvent(new CustomEvent("mealbox-authenticated"));
    });

    legacyForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = document.getElementById("legacy-username").value;
      const pass = document.getElementById("legacy-password").value;
      const fam = document.getElementById("legacy-family-name").value;
      const res = await secureLegacyFamily(user, pass, fam);
      if (!res.ok) {
        showLogin(res.error);
        return;
      }
      showApp();
      window.dispatchEvent(new CustomEvent("mealbox-authenticated"));
    });

    document.getElementById("login-import-file")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        const pack = JSON.parse(await file.text());
        if (pack.app !== "ma-whats-dinner") throw new Error("bad");
        if (pack.backupVersion >= 3 && pack.families) {
          if (pack.account) importFamilyPack(pack);
          else window.MealboxFamily.importAllFamilyData(pack.families);
        } else if (pack.backupVersion >= 2 && pack.families) {
          window.MealboxFamily.importAllFamilyData(pack.families);
        } else {
          showLogin("Import a v3 family login file from the owner.");
          return;
        }
        showLogin("Family imported. Log in with your username and password.");
      } catch {
        showLogin("Could not read that file.");
      }
    });
  }

  function boot() {
    wireLoginUi();
    const session = getSession();
    if (session && setActiveFamily(session.familyId)) {
      showApp();
      window.dispatchEvent(new CustomEvent("mealbox-authenticated"));
      return;
    }
    clearSession();
    showLogin();
    if (needsLegacySecure()) {
      const legacyPanel = document.getElementById("legacy-secure-panel");
      const loginPanel = document.getElementById("login-panel");
      if (legacyPanel && loginPanel) {
        loginPanel.hidden = true;
        legacyPanel.hidden = false;
      }
    }
  }

  window.MealboxAuth = {
    boot,
    getSession,
    login,
    register,
    logout,
    exportAccountForActiveFamily,
    importFamilyPack,
    normUsername,
    PBKDF2_ITERATIONS,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();