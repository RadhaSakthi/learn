/**
 * Radhasakthi Multi-App Learning Platform SDK (window.LearnPlatform)
 * Reusable across /, /apchem/, /physics/, /math/, /admin/, etc.
 */
(function () {
  const cfg = window.LEARN_PLATFORM_CONFIG || {
    googleClientId: "",
    siteName: "Radhasakthi Learning Hub",
    apiBase: "/api",
  };

  let currentUser = null;
  let currentAppId = "portal";
  let saveTimer = null;
  let pendingPayload = null;
  let gisLoadedPromise = null;

  function apiUrl(path) {
    return `${cfg.apiBase}${path}`;
  }

  async function apiFetch(path, options = {}) {
    const resp = await fetch(apiUrl(path), {
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
    let data = {};
    try {
      data = await resp.json();
    } catch (_) {}
    if (!resp.ok) {
      const err = new Error(data.error || `Request failed (${resp.status})`);
      err.status = resp.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  function loadGoogleGisScript() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      return Promise.resolve();
    }
    if (gisLoadedPromise) return gisLoadedPromise;
    gisLoadedPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load Google Sign-In script"));
      document.head.appendChild(s);
    });
    return gisLoadedPromise;
  }

  function setSyncPill(status, text) {
    const el = document.getElementById("rs-sync-pill");
    if (!el) return;
    el.className = `rs-sync-pill ${status}`;
    el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTopBar(user, opts) {
    if (opts.showBar === false) return;
    let bar = document.getElementById("rs-platform-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "rs-platform-bar";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    bar.className = `rs-bar ${opts.compactBar ? "rs-bar-compact" : ""}`;
    const isPortal = opts.appId === "portal";
    const isAdminPage = opts.appId === "admin";
    const avatarHtml = user.picture
      ? `<img class="rs-avatar" src="${escapeHtml(user.picture)}" alt="" referrerpolicy="no-referrer" />`
      : "";

    bar.innerHTML = `
      <div class="rs-bar-inner">
        <div class="rs-bar-left">
          ${!isPortal ? `<a class="rs-nav-link" href="/">← All Apps</a>` : `<span style="font-weight:700; color:#f8fafc;">🎓 ${escapeHtml(cfg.siteName)}</span>`}
          ${user.isAdmin && !isAdminPage ? `<a class="rs-nav-link" href="/admin/">Admin</a>` : ""}
        </div>
        <div class="rs-bar-right">
          ${!isPortal && !isAdminPage ? `<span id="rs-sync-pill" class="rs-sync-pill synced">☁️ Synced</span>` : ""}
          <span class="rs-user-chip">${avatarHtml}<span>${escapeHtml(user.givenName || user.name || user.email)}</span></span>
          <button type="button" class="rs-signout-btn" id="rs-signout-btn">Sign Out</button>
        </div>
      </div>
    `;

    const btn = document.getElementById("rs-signout-btn");
    if (btn) btn.addEventListener("click", logout);
  }

  function removeAuthOverlay() {
    const existing = document.getElementById("rs-auth-overlay");
    if (existing) existing.remove();
  }

  function showLoadingOverlay(opts) {
    removeAuthOverlay();
    const overlay = document.createElement("div");
    overlay.id = "rs-auth-overlay";
    overlay.className = "rs-auth-overlay";
    overlay.innerHTML = `
      <div class="rs-auth-card">
        <div class="rs-auth-icon">${opts.appIcon || "🎓"}</div>
        <h2>${escapeHtml(opts.appTitle || cfg.siteName)}</h2>
        <div class="rs-auth-spinner"></div>
        <p class="rs-auth-note">Checking your Google session...</p>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  function showSignInGate(opts, onSignedIn) {
    removeAuthOverlay();
    const overlay = document.createElement("div");
    overlay.id = "rs-auth-overlay";
    overlay.className = "rs-auth-overlay";

    const hasClientId = Boolean(cfg.googleClientId && cfg.googleClientId.trim());
    overlay.innerHTML = `
      <div class="rs-auth-card">
        <div class="rs-auth-icon">${opts.appIcon || "🎓"}</div>
        <h2>${escapeHtml(opts.appTitle || cfg.siteName)}</h2>
        <p class="rs-auth-sub">Sign in with Google so your study progress saves securely and syncs automatically across your phone, iPad, Chromebook, and laptop.</p>
        ${
          hasClientId
            ? `<div id="rs-google-btn-wrap" class="rs-google-btn-wrap"></div>`
            : `<div class="rs-auth-pending">
                 <strong>Google Sign-In Setup Pending</strong><br/>
                 This platform is live on AWS, and needs the Google OAuth 2.0 Web Client ID configured via <code>./scripts/set-google-client-id.sh</code>.
               </div>`
        }
        <div id="rs-auth-error" class="rs-auth-error" style="display:none;"></div>
        <p class="rs-auth-note">Works with both school Google Workspace accounts and personal Gmail accounts.</p>
        <p class="rs-auth-note" style="margin-top:8px;">
          <a href="/privacy/" style="color:#2563eb; text-decoration:none;">Privacy Policy</a> ·
          <a href="/terms/" style="color:#2563eb; text-decoration:none;">Terms of Service</a>
        </p>
      </div>
    `;
    document.body.appendChild(overlay);

    if (!hasClientId) return;

    const showErr = (msg) => {
      const box = document.getElementById("rs-auth-error");
      if (box) {
        box.textContent = msg;
        box.style.display = "block";
      }
    };

    loadGoogleGisScript()
      .then(() => {
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId.trim(),
          callback: async (response) => {
            if (!response || !response.credential) {
              showErr("Google did not return a sign-in token. Please try again.");
              return;
            }
            const errBox = document.getElementById("rs-auth-error");
            if (errBox) errBox.style.display = "none";
            try {
              const data = await apiFetch("/auth/google", {
                method: "POST",
                body: JSON.stringify({
                  credential: response.credential,
                  appId: opts.appId || "portal",
                }),
              });
              currentUser = data.user;
              sessionStorage.setItem(`rs_visited_${opts.appId}`, "1");
              removeAuthOverlay();
              onSignedIn(data.user);
            } catch (err) {
              showErr(err.message || "Sign-in failed. Please try again.");
            }
          },
        });

        const wrap = document.getElementById("rs-google-btn-wrap");
        if (wrap) {
          window.google.accounts.id.renderButton(wrap, {
            theme: "outline",
            size: "large",
            shape: "pill",
            text: "signin_with",
            width: 280,
          });
        }
      })
      .catch((err) => showErr(err.message));
  }

  function cacheKey(appId, sub) {
    return `rs_learn_cache_${appId}_${sub}`;
  }

  async function flushProgress(useKeepalive = false) {
    if (!pendingPayload || !currentUser) return;
    const { appId, state, summary } = pendingPayload;
    pendingPayload = null;
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }

    setSyncPill("saving", "☁️ Saving...");
    try {
      await fetch(apiUrl(`/apps/${encodeURIComponent(appId)}/progress`), {
        method: "PUT",
        credentials: "same-origin",
        keepalive: useKeepalive,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, summary }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Sync failed (${r.status})`);
      });
      setSyncPill("synced", "☁️ Synced");
    } catch (_) {
      setSyncPill("offline", "⚠ Saved locally");
    }
  }

  function saveProgress(state, summary) {
    if (!currentUser || !currentAppId) return;
    try {
      localStorage.setItem(
        cacheKey(currentAppId, currentUser.sub),
        JSON.stringify({ state, summary, savedAt: new Date().toISOString() })
      );
    } catch (_) {}

    pendingPayload = { appId: currentAppId, state, summary };
    setSyncPill("saving", "☁️ Saving...");
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => flushProgress(false), 800);
  }

  async function logout() {
    await flushProgress(true);
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch (_) {}
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch (_) {}
    }
    currentUser = null;
    window.location.reload();
  }

  async function completeAppBootstrap(user, opts, meData) {
    currentUser = user;
    renderTopBar(user, opts);

    // Record returning session visit once per tab/session for activity analytics
    const visitKey = `rs_visited_${opts.appId}`;
    if (opts.appId && opts.appId !== "admin" && !sessionStorage.getItem(visitKey)) {
      sessionStorage.setItem(visitKey, "1");
      apiFetch(`/apps/${encodeURIComponent(opts.appId)}/visit`, { method: "POST" }).catch(() => {});
    }

    let cloudState = null;
    let cloudSummary = null;
    if (opts.loadProgress !== false && opts.appId !== "portal" && opts.appId !== "admin") {
      try {
        const prog = await apiFetch(`/apps/${encodeURIComponent(opts.appId)}/progress`);
        cloudState = prog.state || null;
        cloudSummary = prog.summary || null;
        if (cloudState) {
          localStorage.setItem(
            cacheKey(opts.appId, user.sub),
            JSON.stringify({ state: cloudState, summary: cloudSummary, savedAt: prog.updatedAt })
          );
        }
      } catch (_) {
        // Fallback to user's local cache if temporarily offline
        try {
          const cached = JSON.parse(localStorage.getItem(cacheKey(opts.appId, user.sub)) || "null");
          if (cached && cached.state) {
            cloudState = cached.state;
            cloudSummary = cached.summary || null;
          }
        } catch (__) {}
        setSyncPill("offline", "⚠ Offline cache");
      }
    }

    if (typeof opts.onReady === "function") {
      opts.onReady({
        user,
        cloudState,
        cloudSummary,
        progressSummaries: (meData && meData.progressSummaries) || {},
      });
    }
  }

  async function init(opts = {}) {
    currentAppId = opts.appId || "portal";
    showLoadingOverlay(opts);

    // Flush unsaved progress if user switches/closes tab
    window.addEventListener("pagehide", () => flushProgress(true));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushProgress(true);
    });

    try {
      const meData = await apiFetch("/me");
      removeAuthOverlay();
      await completeAppBootstrap(meData.user, opts, meData);
    } catch (_) {
      showSignInGate(opts, async (user) => {
        let meData = null;
        try {
          meData = await apiFetch("/me");
        } catch (__) {}
        await completeAppBootstrap(user, opts, meData);
      });
    }
  }

  window.LearnPlatform = {
    init,
    saveProgress,
    flushProgress,
    logout,
    apiFetch,
    getUser: () => currentUser,
  };
})();
