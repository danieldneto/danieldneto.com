/* ============================================================================
   MARKDOWN.JS — Parser leve e zero-dependência de Markdown (.md) para HTML
   Suporta: frontmatter YAML (ignorado), headings com âncoras, parágrafos,
   negrito, itálico, código inline, blocos de código com botão copiar,
   listas ordenadas/não-ordenadas, blockquotes, tabelas, links e divisórias.
   ============================================================================ */

(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(text) {
    return String(text)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function stripFrontmatter(md) {
    const match = md.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
    return match ? md.slice(match[0].length) : md;
  }

  function formatInline(text) {
    let out = escapeHtml(text);

    // Inline code (`code`) — protege antes de outras regras
    const codeSnippets = [];
    out = out.replace(/`([^`]+)`/g, (_, code) => {
      const token = `@@CODE_${codeSnippets.length}@@`;
      codeSnippets.push(`<code>${code}</code>`);
      return token;
    });

    // Links [texto](url)
    out = out.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+|#[^\s)]+)\)/g,
      (_, label, href) => {
        const isExternal = /^https?:\/\//i.test(href);
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${href}"${attrs}>${label}</a>`;
      }
    );

    // Bold + Italic (***text***)
    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    // Bold (**text**)
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic (*text*)
    out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
    // Strikethrough (~~text~~)
    out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');

    // Restaura inline code
    codeSnippets.forEach((snippet, idx) => {
      out = out.replace(`@@CODE_${idx}@@`, snippet);
    });

    return out;
  }

  function parseTable(lines, startIndex) {
    const headerLine = lines[startIndex];
    const sepLine = lines[startIndex + 1];
    if (!sepLine || !/^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(sepLine)) {
      return null;
    }

    const splitRow = (line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => formatInline(cell.trim()));

    const headers = splitRow(headerLine);
    const rows = [];
    let i = startIndex + 2;

    while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
      rows.push(splitRow(lines[i]));
      i += 1;
    }

    const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>`;
    const tbody = `<tbody>${rows
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
      .join('')}</tbody>`;

    return {
      html: `<table>${thead}${tbody}</table>`,
      nextIndex: i
    };
  }

  function parse(markdown) {
    const clean = stripFrontmatter(String(markdown || '')).replace(/\r\n/g, '\n');
    const lines = clean.split('\n');
    const htmlParts = [];
    const headings = [];
    const usedIds = new Map();

    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      // Linha em branco
      if (!trimmed) {
        i += 1;
        continue;
      }

      // Bloco de código cercado (```lang)
      const fenceMatch = trimmed.match(/^```([\w-]*)/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'texto';
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1; // pula fechamento ```
        const escapedCode = escapeHtml(codeLines.join('\n'));
        htmlParts.push(
          `<div class="md-code-block">` +
            `<div class="md-code-header">` +
              `<span>${escapeHtml(lang)}</span>` +
              `<button type="button" class="md-copy-btn" data-copy-code>Copiar</button>` +
            `</div>` +
            `<pre><code>${escapedCode}</code></pre>` +
          `</div>`
        );
        continue;
      }

      // Divisória horizontal
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        htmlParts.push('<hr />');
        i += 1;
        continue;
      }

      // Headings (# até ####)
      const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawText = headingMatch[2].trim();
        let id = slugify(rawText) || `secao-${headings.length + 1}`;
        const seen = usedIds.get(id) || 0;
        usedIds.set(id, seen + 1);
        if (seen > 0) id = `${id}-${seen + 1}`;

        // Evita duplicar o <h1> principal se vier no topo do .md (usa h2 para o corpo)
        const tagLevel = level === 1 ? 2 : level;
        if (tagLevel === 2 || tagLevel === 3) {
          headings.push({ level: tagLevel, text: rawText, id });
        }
        htmlParts.push(`<h${tagLevel} id="${id}">${formatInline(rawText)}</h${tagLevel}>`);
        i += 1;
        continue;
      }

      // Tabela Markdown
      if (trimmed.includes('|') && i + 1 < lines.length) {
        const table = parseTable(lines, i);
        if (table) {
          htmlParts.push(table.html);
          i = table.nextIndex;
          continue;
        }
      }

      // Blockquote (> ...)
      if (trimmed.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        htmlParts.push(`<blockquote><p>${formatInline(quoteLines.join(' '))}</p></blockquote>`);
        continue;
      }

      // Lista não-ordenada (- ou *)
      if (/^[-*+]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
          i += 1;
        }
        htmlParts.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Lista ordenada (1. ...)
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
          i += 1;
        }
        htmlParts.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      // Parágrafo normal (agrupa linhas contínuas)
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !/^(#{1,4}\s|```|>|[-*+]\s|\d+\.\s|-{3,}$|\*{3,}$)/.test(lines[i].trim())
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      htmlParts.push(`<p>${formatInline(paraLines.join(' '))}</p>`);
    }

    const plainWords = clean
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[#>*`_\-\[\]()]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    return {
      html: htmlParts.join('\n'),
      headings,
      wordCount: plainWords
    };
  }

  window.MarkdownParser = { parse, escapeHtml, slugify };
})();
