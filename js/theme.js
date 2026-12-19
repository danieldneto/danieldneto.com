/* ============================================================================
   THEME.JS — 6 Temas (Escuro como padrão), Aviso Discreto na 1ª Visita e UI
   ============================================================================ */

(function () {
  const DEFAULT_THEME = 'dark';
  const STORAGE_THEME_KEY = 'daniel-portfolio-theme';
  const STORAGE_NOTICE_KEY = 'daniel-portfolio-themes-notice-dismissed';

  const VALID_THEMES = ['dark', 'light', 'retro90s', 'win98', 'winxp', 'terminal'];

  const FALLBACK_LABELS = {
    dark: 'Escuro',
    light: 'Claro',
    retro90s: 'Anos 90',
    win98: 'Win 98',
    winxp: 'Win XP',
    terminal: 'Terminal'
  };

  let currentTheme = DEFAULT_THEME;
  let toastTimer = null;

  function getThemeLabel(theme) {
    if (window.I18N && window.I18N.t) {
      return window.I18N.t(`theme.${theme}`);
    }
    return FALLBACK_LABELS[theme] || theme;
  }

  function getThemeLabelsMap() {
    const map = {};
    VALID_THEMES.forEach((key) => {
      map[key] = getThemeLabel(key);
    });
    return map;
  }

  function showToast(message) {
    const toast = document.getElementById('toast-notice');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function normalizeTheme(theme) {
    if (theme === '90s') return 'retro90s';
    if (!theme || !VALID_THEMES.includes(theme)) return DEFAULT_THEME;
    return theme;
  }

  function dismissThemesNotice(persist) {
    const notice = document.getElementById('theme-welcome-notice');
    if (notice) notice.classList.remove('show');
    if (persist) {
      try {
        localStorage.setItem(STORAGE_NOTICE_KEY, '1');
      } catch (e) {}
    }
  }

  function refreshThemeLabels() {
    const label = getThemeLabel(currentTheme);

    const activeLabel = document.getElementById('active-theme-label');
    if (activeLabel) activeLabel.textContent = label;

    const triggerLabel = document.getElementById('prefs-current-theme');
    if (triggerLabel) triggerLabel.textContent = label;
  }

  function setTheme(theme, options) {
    const opts = options || {};
    const validTheme = normalizeTheme(theme);
    currentTheme = validTheme;

    document.documentElement.setAttribute('data-theme', validTheme);

    try {
      localStorage.setItem(STORAGE_THEME_KEY, validTheme);
    } catch (e) {}

    refreshThemeLabels();

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-theme-btn') === validTheme;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      const check = btn.querySelector('.check-mark');
      if (check) check.textContent = isActive ? '✓' : '';
    });

    if (opts.userInitiated) {
      dismissThemesNotice(true);
    }
  }

  function initPreferencesUI() {
    const prefsTrigger = document.getElementById('prefs-trigger');
    const prefsPopover = document.getElementById('prefs-popover');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');

    function openPrefsPopover() {
      if (!prefsPopover || !prefsTrigger) return;
      prefsPopover.classList.add('open');
      prefsTrigger.setAttribute('aria-expanded', 'true');
      closeMobileDrawer();
    }

    function closePrefsPopover() {
      if (!prefsPopover || !prefsTrigger) return;
      prefsPopover.classList.remove('open');
      prefsTrigger.setAttribute('aria-expanded', 'false');
    }

    function closeMobileDrawer() {
      if (!mobileDrawer || !mobileMenuBtn) return;
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    window.openPrefsPopover = openPrefsPopover;
    window.closeMobileDrawer = closeMobileDrawer;

    if (prefsTrigger && prefsPopover) {
      prefsTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !prefsPopover.classList.contains('open');
        prefsPopover.classList.toggle('open', willOpen);
        prefsTrigger.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) {
          closeMobileDrawer();
          dismissThemesNotice(true);
        }
      });

      prefsPopover.addEventListener('click', (e) => e.stopPropagation());
    }

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !mobileDrawer.classList.contains('open');
        mobileDrawer.classList.toggle('open', willOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) closePrefsPopover();
      });
    }

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-theme-btn');
        setTheme(chosen, { userInitiated: true });
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-lang-btn');
        if (window.I18N && window.I18N.setLanguage) {
          window.I18N.setLanguage(chosen, false);
        }
      });
    });

    document.addEventListener('click', closePrefsPopover);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePrefsPopover();
        closeMobileDrawer();
      }
    });
  }

  function initFirstVisitThemesNotice() {
    const notice = document.getElementById('theme-welcome-notice');
    if (!notice) return;

    const closeBtn = document.getElementById('notice-themes-close');
    const openThemesBtn = document.getElementById('notice-themes-open');
    const quickTerminalBtn = document.getElementById('notice-themes-terminal');
    const quickRetroBtn = document.getElementById('notice-themes-retro');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dismissThemesNotice(true));
    }

    if (quickTerminalBtn) {
      quickTerminalBtn.addEventListener('click', () => {
        setTheme('terminal', { userInitiated: true });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (quickRetroBtn) {
      quickRetroBtn.addEventListener('click', () => {
        setTheme('retro90s', { userInitiated: true });
      });
    }

    if (openThemesBtn) {
      openThemesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissThemesNotice(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          if (window.openPrefsPopover) window.openPrefsPopover();
        }, 220);
      });
    }

    let alreadyDismissed = false;
    try {
      alreadyDismissed = localStorage.getItem(STORAGE_NOTICE_KEY) === '1';
    } catch (e) {}

    if (!alreadyDismissed) {
      setTimeout(() => {
        notice.classList.add('show');
      }, 750);
    }
  }

  function initSavedTheme() {
    let saved = DEFAULT_THEME;
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY) || DEFAULT_THEME;
    } catch (e) {}
    setTheme(saved, { userInitiated: false });
  }

  window.ThemeManager = {
    get THEME_LABELS() {
      return getThemeLabelsMap();
    },
    DEFAULT_THEME,
    setTheme,
    showToast
  };
  window.setTheme = (theme) => setTheme(theme, { userInitiated: true });
  window.showToast = showToast;

  window.addEventListener('portfolio:langchange', refreshThemeLabels);

  document.addEventListener('DOMContentLoaded', () => {
    initPreferencesUI();
    initSavedTheme();
    initFirstVisitThemesNotice();
  });
})();
