/* ============================================================================
   MAIN.JS — Scroll Header, Progress Bar, Reveal, Active Nav, Clocks & Print CV
   ============================================================================ */

(function () {
  function initScrollBehavior() {
    const headerShell = document.getElementById('header-shell');
    const siteHeader = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    function handleScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      const isScrolled = y > 36;

      if (headerShell) headerShell.classList.toggle('scrolled', isScrolled);
      if (siteHeader) siteHeader.classList.toggle('scrolled', isScrolled);
      if (backToTop) backToTop.classList.toggle('show', y > 320);

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
  }

  function initActiveNavHighlight() {
    const navLinks = Array.from(document.querySelectorAll('.nav-desktop a[href^="#"]'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initVisitorCounter() {
    const el = document.getElementById('visitor-counter');
    if (!el) return;

    let count = 4219;
    try {
      const stored = parseInt(localStorage.getItem('daniel-90s-visitors'), 10);
      count = Number.isFinite(stored) && stored >= 4219 ? stored + 1 : 4219;
      localStorage.setItem('daniel-90s-visitors', String(count));
    } catch (e) {}

    el.textContent = String(count).padStart(6, '0');
  }

  function initTaskbarClocks() {
    const clock98 = document.getElementById('clock-win98');
    const clockXP = document.getElementById('clock-winxp');
    if (!clock98 && !clockXP) return;

    function updateClocks() {
      const time = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      });
      if (clock98) clock98.textContent = time;
      if (clockXP) clockXP.textContent = time;
    }

    updateClocks();
    setInterval(updateClocks, 15000);
  }

  function initResumePrintButtons() {
    document.querySelectorAll('[data-print-cv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });
  }

  function initCopyEmailButtons() {
    const buttons = document.querySelectorAll('[data-copy-email]');
    if (!buttons.length) return;

    const email = ['contato', 'danieldneto.com'].join('@');

    buttons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        const msg =
          window.I18N && window.I18N.t
            ? window.I18N.t('email.copiedToast')
            : `E-mail copiado: ${email}`;

        try {
          await navigator.clipboard.writeText(email);
          if (window.showToast) window.showToast(msg);
        } catch (e) {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initHeroPopoutParallax() {
    const stage = document.getElementById('hero-popout-stage');
    const backdrop = document.getElementById('hero-popout-backdrop');
    const img = document.getElementById('hero-popout-img');
    if (!stage || !backdrop || !img) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    if (prefersReduced || !finePointer) return;

    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      backdrop.style.transform = `translate3d(${(-nx * 7).toFixed(1)}px, ${(-ny * 7).toFixed(1)}px, 0)`;
      img.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(-6 + ny * 6).toFixed(1)}px, 0) scale(1.03)`;
    });

    stage.addEventListener('mouseleave', () => {
      backdrop.style.transform = '';
      img.style.transform = '';
    });
  }

  function initStaggeredCards() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const groups = document.querySelectorAll('.skills-grid, .projects-grid, .education-grid, .timeline');
    if (!groups.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const items = entry.target.children;
          Array.from(items).forEach((item, idx) => {
            item.style.transitionDelay = `${idx * 65}ms`;
            item.classList.add('visible');
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );

    groups.forEach((group) => {
      Array.from(group.children).forEach((item) => {
        item.classList.add('reveal');
      });
      observer.observe(group);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollBehavior();
    initRevealObserver();
    initStaggeredCards();
    initHeroPopoutParallax();
    initActiveNavHighlight();
    initVisitorCounter();
    initTaskbarClocks();
    initResumePrintButtons();
    initCopyEmailButtons();
    initFooterYear();
  });
})();
