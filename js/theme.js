(function (global) {
  'use strict';

  const BariHub = (global.BariHub = global.BariHub || {});
  const THEME_KEY = 'bari_theme';
  const LEGACY_KEY = 'vibe_theme';

  const root = document.documentElement;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const mql = global.matchMedia ? global.matchMedia('(prefers-color-scheme: dark)') : null;

  function safeGet(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      global.localStorage.setItem(key, value);
    } catch (_err) {
      // Storage blocked — theme still applies for current session
    }
  }

  function safeRemove(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function getSystemScheme() {
    return mql && mql.matches ? 'dark' : 'light';
  }

  function getStoredOverride() {
    const primary = safeGet(THEME_KEY);
    if (primary === 'dark' || primary === 'light') return primary;
    const legacy = safeGet(LEGACY_KEY);
    if (legacy === 'dark' || legacy === 'light') return legacy;
    return null;
  }

  function getUrlOverride() {
    try {
      const param = new URLSearchParams(global.location.search).get('theme');
      if (param === 'dark' || param === 'light') return param;
    } catch (_err) {
      // Ignore malformed search
    }
    return null;
  }

  function updateToggleButton(resolved, isSystem) {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const nextLabel = resolved === 'dark'
      ? 'Chuyển sang giao diện Sáng'
      : 'Chuyển sang giao diện Tối';
    const modeNote = isSystem ? ' (Đang theo hệ thống)' : '';
    btn.setAttribute('aria-label', nextLabel);
    btn.setAttribute('title', nextLabel + modeNote);
    btn.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
  }

  function applyScheme(override) {
    const hasOverride = override === 'dark' || override === 'light';
    const resolved = hasOverride ? override : getSystemScheme();

    if (metaScheme) {
      metaScheme.setAttribute('content', hasOverride ? override : 'light dark');
    }
    root.dataset.theme = resolved;
    updateToggleButton(resolved, !hasOverride);
    return resolved;
  }

  function initTheme() {
    const urlOverride = getUrlOverride();
    const stored = getStoredOverride();
    applyScheme(urlOverride || stored);
  }

  function toggleTheme() {
    const currentResolved = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const target = currentResolved === 'dark' ? 'light' : 'dark';
    const systemPref = getSystemScheme();

    if (target === systemPref) {
      // User returned to matching system default: remove stored override
      safeRemove(THEME_KEY);
      safeRemove(LEGACY_KEY);
      applyScheme(null);
      if (BariHub.Utils && BariHub.Utils.showToast) {
        BariHub.Utils.showToast(
          'Giao diện ' + (target === 'dark' ? 'Tối' : 'Sáng') + ' (Theo hệ thống)'
        );
      }
    } else {
      safeSet(THEME_KEY, target);
      safeRemove(LEGACY_KEY);
      applyScheme(target);
      if (BariHub.Utils && BariHub.Utils.showToast) {
        BariHub.Utils.showToast(
          'Đã chuyển sang giao diện ' + (target === 'dark' ? 'Tối' : 'Sáng')
        );
      }
    }
  }

  // Listen for OS color-scheme changes WITHOUT removing any pinned user override
  if (mql && typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', function () {
      if (!getUrlOverride() && !getStoredOverride()) {
        applyScheme(null);
      }
    });
  }

  // Sync theme override across browser tabs
  global.addEventListener('storage', function (event) {
    if (event.key === THEME_KEY || event.key === LEGACY_KEY || event.key === null) {
      if (!getUrlOverride()) {
        applyScheme(getStoredOverride());
      }
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', toggleTheme);
    }
  });

  BariHub.Theme = {
    toggle: toggleTheme,
    getResolved: function () {
      return root.dataset.theme === 'dark' ? 'dark' : 'light';
    },
    apply: applyScheme
  };
})(window);
