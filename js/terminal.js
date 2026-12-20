/* ============================================================================
   TERMINAL.JS — CLI Interativo do Tema Terminal Verde (CRT)
   ============================================================================ */

(function () {
  function initTerminalCLI() {
    const termForm = document.getElementById('term-form');
    const termInput = document.getElementById('term-input');
    const termOutput = document.getElementById('term-output');

    if (!termForm || !termInput || !termOutput) return;

    const root = document.body.getAttribute('data-root') || '.';

    const COMMANDS = {
      help: () => [
        'Comandos disponíveis:',
        '  whoami        - Identificação rápida',
        '  sobre         - Resumo profissional',
        '  skills        - Competências técnicas',
        '  projetos      - Projetos desenvolvidos',
        '  artigos       - Listar artigos carregados do articles.json',
        '  ler <slug>    - Abrir artigo pelo slug',
        '  experiencia   - Experiência profissional',
        '  formacao      - Formação e certificações',
        '  links         - GitHub, LinkedIn e domínios',
        '  cv            - Abrir visualização de impressão / PDF do currículo',
        '  tema <nome>   - dark | light | retro90s | win98 | winxp | terminal',
        '  lang <pt|en>  - Alternar idioma (Português / English)',
        '  clear         - Limpar terminal'
      ].join('\n'),

      whoami: () =>
        'Daniel Douglas Melo Gomes Neto — Desenvolvedor Full Stack & DevOps (Goiânia - GO)',

      sobre: () =>
        'Mais de 4 anos unindo Engenharia de Software, Infraestrutura de TI, Cloud (AWS), Docker, Linux, CI/CD, Java, Node.js, React, React Native, TypeScript, Kotlin e Flutter.',

      skills: () =>
        '[Infra/DevOps] Linux, Docker, AWS (EC2, S3, IAM, VPC), CI/CD, Git, TCP/IP, Bash/Python\n' +
        '[Linguagens]   Java, TypeScript, JavaScript, Kotlin, Dart, Python, SQL\n' +
        '[Backend]      Spring Boot, Node.js, Express, FastAPI, Hibernate/JPA, REST, JWT/OAuth\n' +
        '[Front/Mobile] React, React Native, Angular, Flutter, HTML5, CSS3, UI/UX Responsivo\n' +
        '[DB/QA]        PostgreSQL, MySQL, SQLite, JUnit 5, Mockito, Selenium',

      projetos: () =>
        '• Capsys PDF        [Participação]  Flutter, Dart, C#, Google ML Kit (OCR) — https://capsys.com.br\n' +
        '• OpenCNPJ          [Participação]  Web, Mobile, Extensão, APIs + LGPD     — https://opencnpj.com\n' +
        '• UaiPDF/UaiQRCode  [Participação]  React, TypeScript, Vite (Client-Side)  — https://uaipdf.com | https://uaiqrcode.com\n' +
        '• OpenCaramelo      [Participação]  Arquitetura Modular, CI/CD Open-Source — https://opencaramelo.com',

      experiencia: () =>
        '• Desenvolvedor Full Stack & Infraestrutura de TI | Setor de tecnologia e gestão de impressão (Set/2022 – Presente)\n' +
        '• Auxiliar de TI / Suporte Técnico | Serviços gráficos e TI (Abr/2022 – Set/2022)',

      formacao: () =>
        '• Bacharelado em Engenharia de Software — Faculdade SENAI FATESG (2023 – 2027, 7º Período)\n' +
        '• AWS Academy Graduate - Cloud Foundations (Nov/2025)\n' +
        '• Scrum Fundamentals Certified (Nov/2026)\n' +
        '• Idiomas: Português (Nativo) | Inglês (Leitura técnica avançada)',

      links: () =>
        'Site:      https://danieldneto.com\n' +
        'E-mail:    contato@danieldneto.com\n' +
        'GitHub:    https://github.com/danieldneto\n' +
        'LinkedIn:  https://www.linkedin.com/in/danieldneto\n' +
        'RSS Feed:  https://danieldneto.com/feed.xml',

      artigos: () => {
        const engine = window.ArticlesEngine;
        if (!engine || !engine.state || !engine.state.loaded) {
          return 'Carregando manifesto de artigos... Tente novamente em instantes.';
        }
        const list = engine.state.articles;
        if (!list.length) return 'Nenhum artigo publicado encontrado em articles/articles.json.';
        const lines = list.map(
          (a, i) => `  [${i + 1}] ${a.title}\n      slug: ${a.slug} | data: ${a.date} | categoria: ${a.category}`
        );
        return `Artigos publicados (${list.length}):\n${lines.join('\n')}\n\nUse "ler <slug>" para abrir um artigo.`;
      }
    };

    function appendOutput(text, bold) {
      const div = document.createElement('div');
      div.textContent = text;
      if (bold) div.style.fontWeight = '700';
      termOutput.appendChild(div);
    }

    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = termInput.value.trim();
      if (!raw) return;

      const parts = raw.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const arg = parts[1] ? parts[1].toLowerCase() : '';

      appendOutput(`daniel@portfolio:~$ ${raw}`, true);

      if (cmd === 'clear') {
        termOutput.innerHTML = '';
      } else if (cmd === 'cv') {
        appendOutput('Abrindo diálogo de impressão / exportação do currículo em PDF...');
        setTimeout(() => window.print(), 250);
      } else if (cmd === 'ler') {
        if (!arg) {
          appendOutput('Uso: ler <slug> (digite "artigos" para ver os slugs disponíveis)');
        } else {
          appendOutput(`Abrindo artigo "${arg}"...`);
          window.location.href = `${root}/pages/artigo.html?slug=${encodeURIComponent(arg)}`;
        }
      } else if (cmd === 'lang') {
        if (arg === 'en' || arg === 'en-us' || arg === 'english') {
          if (window.I18N) window.I18N.setLanguage('en-US', true);
          appendOutput('Language switched to: English (US)');
        } else if (arg === 'pt' || arg === 'pt-br' || arg === 'portugues') {
          if (window.I18N) window.I18N.setLanguage('pt-BR', true);
          appendOutput('Idioma alterado para: Português (BR)');
        } else {
          appendOutput('Uso / Usage: lang <pt | en>');
        }
      } else if (cmd === 'tema') {
        const normalized = arg === '90s' ? 'retro90s' : arg;
        const labels = window.ThemeManager ? window.ThemeManager.THEME_LABELS : {};
        if (normalized && labels[normalized]) {
          window.ThemeManager.setTheme(normalized);
          appendOutput(`Tema alterado para: ${labels[normalized]}`);
        } else {
          appendOutput('Uso: tema <dark | light | retro90s | win98 | winxp | terminal>');
        }
      } else if (COMMANDS[cmd]) {
        appendOutput(COMMANDS[cmd]());
      } else {
        appendOutput(`Comando não encontrado: "${cmd}". Digite "help" para listar os comandos.`);
      }

      termInput.value = '';
      termOutput.scrollTop = termOutput.scrollHeight;
    });
  }

  document.addEventListener('DOMContentLoaded', initTerminalCLI);
})();
