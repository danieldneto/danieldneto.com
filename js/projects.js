/* ============================================================================
   PROJECTS.JS — Filtro Interativo e Contagem Dinâmica de Projetos (com i18n)
   ============================================================================ */

(function () {
  function initProjectFilters() {
    const filterContainer = document.getElementById('project-filters');
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const countEl = document.getElementById('projects-count-label');

    if (!filterContainer || !cards.length) return;

    const buttons = Array.from(filterContainer.querySelectorAll('[data-filter]'));
    let activeCategory = 'all';

    function updateCountLabel(visibleCount) {
      if (!countEl) return;
      if (window.I18N && window.I18N.t) {
        countEl.textContent = window.I18N.t('proj.countLabel', {
          visible: visibleCount,
          total: cards.length
        });
      } else {
        countEl.textContent = `Exibindo ${visibleCount} de ${cards.length} projetos`;
      }
    }

    function applyFilter(category) {
      activeCategory = category;
      let visibleCount = 0;

      cards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const match = category === 'all' || categories.includes(category);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount += 1;
      });

      buttons.forEach((btn) => {
        const isActive = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('t-btn-primary', isActive);
        btn.classList.toggle('t-btn-secondary', !isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      updateCountLabel(visibleCount);
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    window.addEventListener('portfolio:langchange', () => {
      applyFilter(activeCategory);
    });

    applyFilter('all');
  }

  document.addEventListener('DOMContentLoaded', initProjectFilters);
})();
