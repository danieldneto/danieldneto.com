/* ============================================================================
   ARTICLES.JS — Motor Estático de Artigos (JSON + Markdown + i18n + JSON-LD)
   ============================================================================ */

(function () {
  const DEFAULT_CONFIG = {
    homeLimit: 3,
    perPage: 3,
    sortBy: 'date',
    sortOrder: 'desc',
    showDrafts: false,
    wordsPerMinute: 200
  };

  const state = {
    loaded: false,
    config: { ...DEFAULT_CONFIG },
    articles: [],
    allArticlesCount: 0,
    categories: new Map(),
    tags: new Map(),
    error: null
  };

  function getRoot() {
    return document.body.getAttribute('data-root') || '.';
  }

  function getLang() {
    return window.I18N ? window.I18N.getLang() : 'pt-BR';
  }

  function tr(key, vars) {
    return window.I18N ? window.I18N.t(key, vars) : key;
  }

  function getLocalized(article, field) {
    if (getLang() === 'en-US' && article[`${field}_en`]) {
      return article[`${field}_en`];
    }
    return article[field] || '';
  }

  function escapeHtml(value) {
    if (window.MarkdownParser && window.MarkdownParser.escapeHtml) {
      return window.MarkdownParser.escapeHtml(value);
    }
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDateLocalized(isoDate) {
    if (!isoDate) return '';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString(getLang() === 'en-US' ? 'en-US' : 'pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function sortArticles(list, config) {
    const dir = config.sortOrder === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => {
      if (config.sortBy === 'title') {
        return a.title.localeCompare(b.title, 'pt-BR') * dir;
      }
      const dateA = new Date(a.date || '1970-01-01').getTime();
      const dateB = new Date(b.date || '1970-01-01').getTime();
      return (dateA - dateB) * dir;
    });
  }

  async function loadManifest() {
    if (state.loaded) return state;

    const root = getRoot();
    const manifestUrl = `${root}/articles/articles.json`;

    try {
      const response = await fetch(manifestUrl, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ao carregar ${manifestUrl}`);
      }

      const data = await response.json();
      const config = { ...DEFAULT_CONFIG, ...(data.config || {}) };
      const rawList = Array.isArray(data.articles) ? data.articles : [];

      const visible = rawList.filter((item) => config.showDrafts || item.published !== false);
      const sorted = sortArticles(visible, config);

      const categories = new Map();
      const tags = new Map();

      sorted.forEach((article) => {
        if (article.category) {
          categories.set(article.category, (categories.get(article.category) || 0) + 1);
        }
        (article.tags || []).forEach((tag) => {
          tags.set(tag, (tags.get(tag) || 0) + 1);
        });
      });

      state.loaded = true;
      state.config = config;
      state.articles = sorted;
      state.allArticlesCount = rawList.length;
      state.categories = categories;
      state.tags = tags;
      state.error = null;
    } catch (err) {
      state.error = err;
    }

    return state;
  }

  function updateGlobalArticleCounters() {
    const total = state.articles.length;
    document.querySelectorAll('[data-articles-total]').forEach((el) => {
      el.textContent = String(total);
    });
    document.querySelectorAll('[data-articles-categories-total]').forEach((el) => {
      el.textContent = String(state.categories.size);
    });
  }

  function buildArticleCardHTML(article, root) {
    const url = `${root}/pages/artigo.html?slug=${encodeURIComponent(article.slug)}`;
    const title = getLocalized(article, 'title');
    const summary = getLocalized(article, 'summary');
    const category = getLocalized(article, 'category') || 'Artigo';
    const readingTime = getLocalized(article, 'readingTime') || '5 min';

    const tagsHtml = (article.tags || [])
      .slice(0, 3)
      .map((tag) => `<span class="t-badge">${escapeHtml(tag)}</span>`)
      .join('');

    const featuredBadge = article.featured
      ? `<span class="article-featured-badge">${escapeHtml(tr('art.featured'))}</span>`
      : '';

    return `
      <article class="t-card t-card-hover article-card" data-article-slug="${escapeHtml(article.slug)}">
        <div class="win-titlebar">
          <span>📝 ${escapeHtml(article.slug)}.md</span>
          <span class="win-ctrls"><span class="win-ctrl-btn">_</span><span class="win-ctrl-btn close">X</span></span>
        </div>
        <a href="${url}" class="article-card-link">
          <div>
            <div class="article-card-meta">
              <span>${escapeHtml(category)}</span>
              <span>${escapeHtml(formatDateLocalized(article.date))} · ${escapeHtml(readingTime)}</span>
            </div>
            ${featuredBadge}
            <h3 class="article-card-title">${escapeHtml(title)}</h3>
            <p class="article-card-summary">${escapeHtml(summary)}</p>
          </div>
          <div>
            <div class="t-badge-list" style="margin-bottom: 14px;">${tagsHtml}</div>
            <div class="article-card-footer">
              <span>${escapeHtml(tr('art.readMore'))}</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </a>
      </article>
    `;
  }

  function buildErrorStateHTML() {
    const isFileProtocol = window.location.protocol === 'file:';
    const hint = isFileProtocol
      ? 'Você abriu o arquivo diretamente via <code>file://</code>. Por segurança, navegadores bloqueiam <code>fetch()</code> local. Inicie um servidor estático rápido na raiz do projeto (ex.: <code>npx serve</code> ou <code>python -m http.server</code>).'
      : 'Não foi possível carregar <code>articles/articles.json</code>. Verifique se o arquivo existe e está com JSON válido.';

    return `
      <div class="t-card state-box" style="grid-column: 1 / -1;">
        <h3 style="font-size: 1.05rem; font-weight: 700;">Não foi possível carregar os artigos</h3>
        <p class="t-text-muted" style="font-size: 0.88rem; max-width: 58ch;">${hint}</p>
      </div>
    `;
  }

  /* ==========================================================================
     MODO 1: VITRINE NA PÁGINA INICIAL (index.html)
     ========================================================================== */
  async function renderHomePreview() {
    const grid = document.getElementById('home-articles-grid');
    if (!grid) return;

    const metaEl = document.getElementById('home-articles-meta');
    const ctaBtn = document.getElementById('home-articles-all-btn');
    const root = getRoot();

    await loadManifest();

    if (state.error) {
      grid.innerHTML = buildErrorStateHTML();
      if (metaEl) metaEl.textContent = 'Erro ao ler articles/articles.json';
      return;
    }

    updateGlobalArticleCounters();

    const total = state.articles.length;
    const configuredLimit = Math.max(1, Number(state.config.homeLimit) || 3);

    const ordered = [
      ...state.articles.filter((a) => a.featured),
      ...state.articles.filter((a) => !a.featured)
    ];

    const slice = ordered.slice(0, configuredLimit);
    grid.innerHTML = slice.length
      ? slice.map((article) => buildArticleCardHTML(article, root)).join('')
      : `<div class="t-card state-box" style="grid-column: 1 / -1;"><p class="t-text-muted">Nenhum artigo publicado ainda.</p></div>`;

    const renderedInPage = grid.querySelectorAll('[data-article-slug]').length;

    if (metaEl) {
      metaEl.innerHTML =
        `<span>${tr('art.homeMeta', { rendered: renderedInPage, total })}</span>` +
        `<span class="t-badge t-badge-muted font-mono">homeLimit: ${configuredLimit}</span>`;
    }

    if (ctaBtn) {
      ctaBtn.textContent =
        total > renderedInPage
          ? tr('art.exploreAll', { total })
          : tr('art.viewHub', { total });
    }
  }

  /* ==========================================================================
     MODO 2: LISTAGEM COMPLETA (pages/artigos.html)
     ========================================================================== */
  let articlesIndexInitialized = false;
  let articlesIndexView = null;
  let articlesIndexRenderFn = null;

  async function renderArticlesIndex() {
    const grid = document.getElementById('articles-list-grid');
    if (!grid) return;

    if (articlesIndexInitialized && articlesIndexRenderFn) {
      articlesIndexRenderFn();
      return;
    }

    const root = getRoot();
    const searchInput = document.getElementById('articles-search');
    const perPageSelect = document.getElementById('articles-per-page');
    const tagsBar = document.getElementById('articles-tags-bar');
    const statsBar = document.getElementById('articles-stats-bar');
    const paginationBar = document.getElementById('articles-pagination');

    await loadManifest();

    if (state.error) {
      grid.innerHTML = buildErrorStateHTML();
      return;
    }

    updateGlobalArticleCounters();

    const params = new URLSearchParams(window.location.search);
    const defaultPerPage = Math.max(1, Number(state.config.perPage) || 3);

    const view = {
      query: params.get('q') || '',
      tag: params.get('tag') || 'all',
      page: Math.max(1, parseInt(params.get('page'), 10) || 1),
      perPage: Math.max(1, parseInt(params.get('perPage'), 10) || defaultPerPage)
    };
    articlesIndexView = view;

    if (searchInput) searchInput.value = view.query;

    function renderPerPageOptions() {
      if (!perPageSelect) return;
      const options = Array.from(new Set([defaultPerPage, 3, 6, 9, 12])).sort((a, b) => a - b);
      perPageSelect.innerHTML = options
        .map(
          (n) =>
            `<option value="${n}" ${n === view.perPage ? 'selected' : ''}>${escapeHtml(
              tr('art.hub.perPageOpt', { n })
            )}${n === defaultPerPage ? ' (JSON)' : ''}</option>`
        )
        .join('');
    }

    function syncUrl() {
      const next = new URLSearchParams();
      if (view.query) next.set('q', view.query);
      if (view.tag && view.tag !== 'all') next.set('tag', view.tag);
      if (view.page > 1) next.set('page', String(view.page));
      if (view.perPage !== defaultPerPage) next.set('perPage', String(view.perPage));
      const qs = next.toString();
      const target = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', target);
    }

    function renderTags() {
      if (!tagsBar) return;
      const entries = Array.from(state.tags.entries()).sort((a, b) => b[1] - a[1]);
      const allBtn = `<button type="button" data-tag-filter="all" class="${
        view.tag === 'all' ? 't-btn-primary' : 't-btn-secondary'
      } t-btn-sm">${escapeHtml(tr('art.hub.allTag', { count: state.articles.length }))}</button>`;

      const tagBtns = entries
        .map(([tag, count]) => {
          const active = view.tag.toLowerCase() === tag.toLowerCase();
          return `<button type="button" data-tag-filter="${escapeHtml(tag)}" class="${
            active ? 't-btn-primary' : 't-btn-secondary'
          } t-btn-sm">${escapeHtml(tag)} (${count})</button>`;
        })
        .join('');

      tagsBar.innerHTML = allBtn + tagBtns;

      tagsBar.querySelectorAll('[data-tag-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          view.tag = btn.getAttribute('data-tag-filter') || 'all';
          view.page = 1;
          render();
        });
      });
    }

    function renderPagination(totalPages) {
      if (!paginationBar) return;
      if (totalPages <= 1) {
        paginationBar.innerHTML = '';
        return;
      }

      let buttonsHtml = `
        <button type="button" class="pagination-btn" data-page="${view.page - 1}" ${
        view.page <= 1 ? 'disabled' : ''
      }>${escapeHtml(tr('art.hub.prev'))}</button>
      `;

      for (let p = 1; p <= totalPages; p += 1) {
        buttonsHtml += `
          <button type="button" class="pagination-btn ${p === view.page ? 'active' : ''}" data-page="${p}" aria-current="${
          p === view.page ? 'page' : 'false'
        }">${p}</button>
        `;
      }

      buttonsHtml += `
        <button type="button" class="pagination-btn" data-page="${view.page + 1}" ${
        view.page >= totalPages ? 'disabled' : ''
      }>${escapeHtml(tr('art.hub.next'))}</button>
      `;

      paginationBar.innerHTML = `
        <span class="t-text-muted font-mono" style="font-size: 0.78rem;">${escapeHtml(
          tr('art.hub.pageOf', { page: view.page, totalPages })
        )}</span>
        <div class="pagination-controls">${buttonsHtml}</div>
      `;

      paginationBar.querySelectorAll('[data-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = parseInt(btn.getAttribute('data-page'), 10);
          if (Number.isFinite(next) && next >= 1 && next <= totalPages && next !== view.page) {
            view.page = next;
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    }

    function render() {
      renderPerPageOptions();
      const q = view.query.trim().toLowerCase();

      const filtered = state.articles.filter((article) => {
        const matchesTag =
          view.tag === 'all' ||
          (article.tags || []).some((t) => t.toLowerCase() === view.tag.toLowerCase()) ||
          (article.category || '').toLowerCase() === view.tag.toLowerCase() ||
          (article.category_en || '').toLowerCase() === view.tag.toLowerCase();

        if (!matchesTag) return false;
        if (!q) return true;

        const haystack = [
          article.title,
          article.title_en,
          article.subtitle,
          article.subtitle_en,
          article.summary,
          article.summary_en,
          article.category,
          article.category_en,
          ...(article.tags || [])
        ]
          .join(' ')
          .toLowerCase();

        return haystack.includes(q);
      });

      const totalFiltered = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalFiltered / view.perPage));
      if (view.page > totalPages) view.page = totalPages;

      const startIdx = (view.page - 1) * view.perPage;
      const pageItems = filtered.slice(startIdx, startIdx + view.perPage);

      grid.innerHTML = pageItems.length
        ? pageItems.map((article) => buildArticleCardHTML(article, root)).join('')
        : `
          <div class="t-card state-box" style="grid-column: 1 / -1;">
            <h3 style="font-size: 1.05rem; font-weight: 700;">${escapeHtml(tr('art.hub.emptyTitle'))}</h3>
            <p class="t-text-muted" style="font-size: 0.88rem;">${escapeHtml(tr('art.hub.emptyDesc'))}</p>
            <button type="button" id="reset-article-filters" class="t-btn-secondary t-btn-sm">${escapeHtml(
              tr('art.hub.clearFilters')
            )}</button>
          </div>
        `;

      const resetBtn = document.getElementById('reset-article-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          view.query = '';
          view.tag = 'all';
          view.page = 1;
          if (searchInput) searchInput.value = '';
          render();
        });
      }

      const renderedCount = grid.querySelectorAll('[data-article-slug]').length;
      const fromItem = totalFiltered ? startIdx + 1 : 0;
      const toItem = totalFiltered ? startIdx + renderedCount : 0;

      if (statsBar) {
        statsBar.innerHTML = `
          <div class="articles-meta-stats">
            <span>${tr('art.hub.stats', {
              from: fromItem,
              to: toItem,
              filtered: totalFiltered,
              total: state.articles.length
            })}</span>
            <span class="t-badge t-badge-muted font-mono">${escapeHtml(
              tr('art.hub.onPage', { rendered: renderedCount, perPage: view.perPage })
            )}</span>
            <span class="t-badge t-badge-muted font-mono">${escapeHtml(
              tr('art.hub.pageOf', { page: view.page, totalPages })
            )}</span>
          </div>
          <span class="font-mono t-text-muted" style="font-size: 0.75rem;">${escapeHtml(tr('art.hub.source'))}</span>
        `;
      }

      renderTags();
      renderPagination(totalPages);
      syncUrl();
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        view.query = searchInput.value;
        view.page = 1;
        render();
      });
    }

    if (perPageSelect) {
      perPageSelect.addEventListener('change', () => {
        view.perPage = Math.max(1, parseInt(perPageSelect.value, 10) || defaultPerPage);
        view.page = 1;
        render();
      });
    }

    articlesIndexInitialized = true;
    articlesIndexRenderFn = render;
    render();
  }

  /* ==========================================================================
     MODO 3: LEITOR DE ARTIGO INDIVIDUAL (pages/artigo.html?slug=...)
     ========================================================================== */
  function injectArticleJsonLd(article, wordCount) {
    const existing = document.getElementById('dynamic-article-jsonld');
    if (existing) existing.remove();

    const canonicalUrl = `https://danieldneto.com/pages/artigo.html?slug=${encodeURIComponent(article.slug)}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', getLocalized(article, 'summary'));

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${getLocalized(article, 'title')} — Daniel Douglas`);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', getLocalized(article, 'summary'));

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: getLocalized(article, 'title'),
      description: getLocalized(article, 'summary'),
      datePublished: article.date,
      dateModified: article.date,
      wordCount,
      inLanguage: 'pt-BR',
      image: 'https://danieldneto.com/assets/img/og-cover.png',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl
      },
      author: {
        '@type': 'Person',
        name: 'Daniel Douglas Melo Gomes Neto',
        url: 'https://danieldneto.com'
      },
      publisher: {
        '@type': 'Person',
        name: 'Daniel Douglas Melo Gomes Neto',
        url: 'https://danieldneto.com'
      },
      keywords: (article.tags || []).join(', ')
    };

    const script = document.createElement('script');
    script.id = 'dynamic-article-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  async function renderSingleArticle() {
    const contentEl = document.getElementById('article-content');
    if (!contentEl) return;

    const root = getRoot();
    const headerEl = document.getElementById('article-header');
    const breadcrumbCurrent = document.getElementById('breadcrumb-article-title');
    const tocList = document.getElementById('article-toc-list');
    const tocAside = document.getElementById('article-toc-aside');
    const navEl = document.getElementById('article-prev-next');
    const relatedGrid = document.getElementById('article-related-grid');
    const winTitle = document.getElementById('article-win-title');

    await loadManifest();

    if (state.error) {
      contentEl.innerHTML = buildErrorStateHTML();
      return;
    }

    updateGlobalArticleCounters();

    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get('slug');
    const idx = requestedSlug
      ? state.articles.findIndex((a) => a.slug === requestedSlug)
      : 0;

    if (idx === -1 || !state.articles[idx]) {
      if (headerEl) {
        headerEl.innerHTML = `
          <h1 class="article-hero-title">${escapeHtml(tr('art.reader.notFoundTitle'))}</h1>
          <p class="article-hero-subtitle">${escapeHtml(tr('art.reader.notFoundDesc'))}</p>
          <div style="margin-top: 18px;">
            <a href="${root}/pages/artigos.html" class="t-btn-primary">${escapeHtml(tr('art.reader.backAll'))}</a>
          </div>
        `;
      }
      contentEl.innerHTML = '';
      if (tocAside) tocAside.style.display = 'none';
      return;
    }

    const article = state.articles[idx];
    const localizedTitle = getLocalized(article, 'title');
    const localizedSubtitle = getLocalized(article, 'subtitle') || getLocalized(article, 'summary');
    const localizedCategory = getLocalized(article, 'category') || 'Artigo';

    document.title = `${localizedTitle} — Daniel Douglas`;

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = localizedTitle;
    if (winTitle) winTitle.textContent = `📝 ${article.slug}.md`;

    try {
      const mdUrl = `${root}/${article.file}`;
      const res = await fetch(mdUrl, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status} ao carregar ${mdUrl}`);

      const markdownText = await res.text();
      const parsed = window.MarkdownParser.parse(markdownText);
      const wpm = Number(state.config.wordsPerMinute) || 200;
      const computedMinutes = Math.max(1, Math.ceil(parsed.wordCount / wpm));
      const readTimeLabel = tr('art.reader.readTime', { min: computedMinutes, words: parsed.wordCount });

      injectArticleJsonLd(article, parsed.wordCount);

      if (headerEl) {
        const tagsHtml = (article.tags || [])
          .map(
            (tag) =>
              `<a href="${root}/pages/artigos.html?tag=${encodeURIComponent(tag)}" class="t-badge">${escapeHtml(tag)}</a>`
          )
          .join('');

        const langNotice = tr('art.reader.langNotice');
        const langNoticeHtml = langNotice
          ? `<div class="article-lang-notice font-mono">${escapeHtml(langNotice)}</div>`
          : '';

        headerEl.innerHTML = `
          <div class="hero-meta-row">
            <span class="t-badge">${escapeHtml(localizedCategory)}</span>
            <span class="t-badge t-badge-muted font-mono">${escapeHtml(formatDateLocalized(article.date))}</span>
            <span class="t-badge t-badge-muted font-mono">${escapeHtml(readTimeLabel)}</span>
          </div>
          <h1 class="article-hero-title">${escapeHtml(localizedTitle)}</h1>
          <p class="article-hero-subtitle">${escapeHtml(localizedSubtitle)}</p>
          ${langNoticeHtml}
          <div class="article-hero-meta">
            <div class="t-badge-list">${tagsHtml}</div>
            <button type="button" id="share-article-btn" class="t-btn-secondary t-btn-sm">${escapeHtml(
              tr('art.reader.copyLink')
            )}</button>
          </div>
        `;

        const shareBtn = document.getElementById('share-article-btn');
        if (shareBtn) {
          shareBtn.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(window.location.href);
              if (window.showToast) window.showToast(tr('art.reader.linkCopied'));
            } catch (e) {
              if (window.showToast) window.showToast(window.location.href);
            }
          });
        }
      }

      contentEl.innerHTML = parsed.html;

      contentEl.querySelectorAll('[data-copy-code]').forEach((btn) => {
        btn.textContent = tr('art.reader.copyCode');
        btn.addEventListener('click', async () => {
          const codeEl = btn.closest('.md-code-block').querySelector('pre code');
          if (!codeEl) return;
          try {
            await navigator.clipboard.writeText(codeEl.textContent);
            btn.textContent = tr('art.reader.copiedCode');
            setTimeout(() => {
              btn.textContent = tr('art.reader.copyCode');
            }, 1800);
          } catch (e) {}
        });
      });

      if (tocList && tocAside) {
        if (parsed.headings.length) {
          tocList.innerHTML = parsed.headings
            .map(
              (h) =>
                `<li><a href="#${escapeHtml(h.id)}" class="toc-link toc-level-${h.level}">${escapeHtml(h.text)}</a></li>`
            )
            .join('');
        } else {
          tocAside.style.display = 'none';
        }
      }

      if (navEl) {
        const prev = state.articles[idx + 1] || null;
        const next = state.articles[idx - 1] || null;

        const prevHtml = prev
          ? `
            <a href="${root}/pages/artigo.html?slug=${encodeURIComponent(prev.slug)}" class="t-card t-card-hover article-nav-card">
              <span class="font-mono t-text-muted" style="font-size: 0.72rem;">${escapeHtml(tr('art.reader.prevLabel'))}</span>
              <strong style="font-size: 0.94rem;">${escapeHtml(getLocalized(prev, 'title'))}</strong>
            </a>
          `
          : '<div></div>';

        const nextHtml = next
          ? `
            <a href="${root}/pages/artigo.html?slug=${encodeURIComponent(next.slug)}" class="t-card t-card-hover article-nav-card align-right">
              <span class="font-mono t-text-muted" style="font-size: 0.72rem;">${escapeHtml(tr('art.reader.nextLabel'))}</span>
              <strong style="font-size: 0.94rem;">${escapeHtml(getLocalized(next, 'title'))}</strong>
            </a>
          `
          : '<div></div>';

        navEl.innerHTML = prevHtml + nextHtml;
      }

      if (relatedGrid) {
        const others = state.articles
          .filter((a) => a.slug !== article.slug)
          .slice(0, 3);
        relatedGrid.innerHTML = others.map((a) => buildArticleCardHTML(a, root)).join('');
      }
    } catch (err) {
      contentEl.innerHTML = buildErrorStateHTML();
    }
  }

  window.ArticlesEngine = {
    state,
    loadManifest,
    renderHomePreview,
    renderArticlesIndex,
    renderSingleArticle
  };

  window.addEventListener('portfolio:langchange', () => {
    if (!state.loaded) return;
    renderHomePreview();
    renderArticlesIndex();
    renderSingleArticle();
  });

  document.addEventListener('DOMContentLoaded', () => {
    renderHomePreview();
    renderArticlesIndex();
    renderSingleArticle();
  });
})();
