/* ============================================================================
   I18N.JS — Internacionalização completa Português (pt-BR) & English (en-US)
   Suporta ?lang=en / ?lang=pt, localStorage e atualização dinâmica de módulos
   ============================================================================ */

(function () {
  const STORAGE_LANG_KEY = 'daniel-portfolio-lang';

  const TRANSLATIONS = {
    'pt-BR': {
      // Meta / Titles
      'page.home.title': 'Daniel Douglas — Desenvolvedor Full Stack & DevOps',
      'page.articles.title': 'Artigos — Daniel Douglas',
      'page.article.title': 'Leitura de Artigo — Daniel Douglas',

      // Skip & Nav
      'skip.content': 'Pular para o conteúdo principal',
      'nav.about': 'Sobre',
      'nav.skills': 'Competências',
      'nav.experience': 'Experiência',
      'nav.projects': 'Projetos',
      'nav.articles': 'Artigos',
      'nav.education': 'Formação',
      'nav.homePortfolio': 'Início / Portfólio',
      'nav.allArticles': 'Todos os Artigos',

      // Preferences Popover & Themes
      'prefs.themeTitle': 'Tema visual (6 estilos)',
      'prefs.langTitle': 'Idioma',
      'theme.dark': 'Escuro',
      'theme.light': 'Claro',
      'theme.retro90s': 'Anos 90',
      'theme.win98': 'Win 98',
      'theme.winxp': 'Win XP',
      'theme.terminal': 'Terminal',
      'lang.switched': 'Idioma alterado para Português (BR).',

      // First-visit theme explorer notice
      'notice.themes.badge': '🎨 6 temas interativos',
      'notice.themes.text': 'Você está no tema Escuro. Quer explorar um diferencial? Teste o site em modo Terminal (CLI), Anos 90, Win 98, Win XP ou Claro!',
      'notice.themes.terminalBtn': 'Terminal',
      'notice.themes.retroBtn': 'Anos 90',
      'notice.themes.allBtn': 'Ver todos',
      'notice.themes.closeAria': 'Fechar aviso de temas',

      // Marquee & Retro Strip
      'marquee.home': '*** BEM-VINDO AO DANIELDNETO.COM *** PORTFÓLIO, CURRÍCULO & ARTIGOS *** FULL STACK • DEVOPS • LINUX • CLOUD • JAVA • NODE.JS • MOBILE ***',
      'marquee.articles': '*** CENTRAL DE ARTIGOS TÉCNICOS — DANIELDNETO.COM *** MARKDOWN + JSON DINÂMICO *** BUSCA, FILTROS & PAGINAÇÃO AUTOMÁTICA ***',
      'marquee.article': '*** LEITOR DE MARKDOWN NATIVO — DANIELDNETO.COM *** ARTIGOS RENDERIZADOS EM TEMPO REAL NO NAVEGADOR ***',
      'retro.built': '⚡ Construído com HTML, CSS, JS & Café',
      'retro.res': '🖥️ Otimizado para 800x600+',
      'retro.visitor': 'Visitante nº',

      // Hero & Print CV
      'hero.role': 'Desenvolvedor Full Stack & DevOps · Infraestrutura, Cloud, Java, Node.js & Mobile',
      'hero.bio': 'Desenvolvedor Full Stack com mais de 4 anos de atuação unindo Engenharia de Software, Infraestrutura de TI, Cloud (AWS) e cultura DevOps (Docker, Linux, CI/CD, Git e automação de deploy). Experiência sólida na construção de APIs RESTful, sistemas web e aplicativos mobile multiplataforma utilizando Java (Spring Boot), Node.js, React, React Native, TypeScript, Kotlin e Flutter. Forte base operacional em servidores, redes, bancos de dados relacionais (PostgreSQL/MySQL) e governança de TI, graduando em Engenharia de Software pela Faculdade SENAI FATESG.',
      'hero.btnProjects': 'Ver Projetos',
      'hero.btnArticles': 'Ler Artigos',
      'hero.btnPrint': 'Imprimir / PDF (CV)',
      'email.copyTitle': 'Copiar e-mail (contato@danieldneto.com)',
      'email.copiedToast': 'E-mail copiado: contato@danieldneto.com',
      'email.copyBtn': 'Copiar e-mail',
      'vision.title': 'Visão Técnica',
      'vision.subtitle': 'Resumo executivo de atuação',
      'vision.years': 'Anos de experiência',
      'vision.fullstack': 'Web, Mobile & APIs',
      'vision.devops': 'Linux, Docker & AWS',
      'vision.degree': 'Eng. de Software',
      'vision.articles': 'Artigos publicados',
      'vision.stackLabel': 'Stack principal no dia a dia',

      // Skills
      'skills.eyebrow': '// 01. Stack & Domínio',
      'skills.title': 'Competências Técnicas',
      'skills.subtitle': 'Tecnologias, plataformas e práticas de engenharia aplicadas em sistemas de produção.',
      'skills.pillars': '5 pilares técnicos',
      'skills.cat1': 'Infraestrutura, DevOps & Cloud',
      'skills.cat2': 'Linguagens',
      'skills.cat3': 'Backend & APIs',
      'skills.cat4': 'Frontend & Mobile',
      'skills.cat5': 'Bancos de Dados & Qualidade',
      'skills.badge.networks': 'Redes TCP/IP',
      'skills.badge.servers': 'Servidores Windows/Linux',
      'skills.badge.monitoring': 'Monitoramento',
      'skills.badge.automation': 'Automação (Bash/Python)',
      'skills.badge.integration': 'Integração de Sistemas',
      'skills.badge.uiux': 'UI/UX Responsivo',
      'skills.badge.modeling': 'Modelagem Relacional',

      // Experience
      'exp.eyebrow': '// 02. Trajetória',
      'exp.title': 'Experiência Profissional',
      'exp.subtitle': 'Atuação prática integrando desenvolvimento full stack, aplicativos mobile e operação de infraestrutura.',
      'exp.job1.role': 'Desenvolvedor Full Stack & Infraestrutura de TI',
      'exp.job1.org': 'Empresa do setor de tecnologia e gestão de impressão · Aparecida de Goiânia - GO',
      'exp.job1.period': 'Set 2022 – Presente',
      'exp.job1.b1': '<strong>Infraestrutura, Linux, Docker e Operações:</strong> Administração de servidores, redes, bancos de dados e containers em produção, além de automação de rotinas operacionais e gestão em lote nos ambientes MPS Monitor e PaperCut.',
      'exp.job1.b2': '<strong>Desenvolvimento Mobile (React Native):</strong> Projetei e implantei os aplicativos corporativos de abertura de chamados internos e contagem de estoque, centralizando a comunicação e reduzindo o tempo de resposta das equipes de suporte e patrimônio.',
      'exp.job1.b3': '<strong>Desenvolvimento Web Full Stack (React, Angular e Node.js):</strong> Criei sistemas internos para emissão automatizada de crachás, controle digital de termos de responsabilidade e padronização de fotos no fluxo de onboarding.',
      'exp.job2.role': 'Auxiliar de TI / Suporte Técnico',
      'exp.job2.org': 'Empresa de serviços gráficos e TI',
      'exp.job2.period': 'Abr 2022 – Set 2022',
      'exp.job2.b1': '<strong>Suporte de TI e Infraestrutura Local:</strong> Manutenção preventiva e corretiva de estações de trabalho, redes locais e configuração/manutenção de impressoras.',
      'exp.job2.b2': '<strong>Coordenação de Demandas:</strong> Gestão de fluxo de pedidos e projetos gráficos sob demanda, assegurando cumprimento de prazos.',
      'exp.job2.t1': 'Suporte N1/N2',
      'exp.job2.t2': 'Redes Locais',
      'exp.job2.t3': 'Hardware & Impressão',

      // Projects
      'proj.eyebrow': '// 03. Portfólio',
      'proj.title': 'Projetos & Participações',
      'proj.subtitle': 'Soluções multiplataforma, web e open-source nas quais participei do desenvolvimento e arquitetura.',
      'proj.filter.all': 'Todos',
      'proj.filter.web': 'Web',
      'proj.filter.mobile': 'Mobile / Desktop',
      'proj.filter.devops': 'Open-Source',
      'proj.countLabel': 'Exibindo {visible} de {total} projetos',
      'proj.tag.participation': 'Participação',
      'proj.capsys.kind': 'Participação · Mobile & Desktop',
      'proj.capsys.desc': 'Participação no desenvolvimento do aplicativo multiplataforma (Android, iOS, Windows, macOS e Linux) para gerenciamento, edição, scanner e assinatura de PDFs, construído com Flutter e Dart junto a um motor nativo em C# e integração com Google ML Kit para OCR avançado.',
      'proj.opencnpj.kind': 'Participação · Web, Mobile & Extensão',
      'proj.opencnpj.desc': 'Participação no desenvolvimento da plataforma de consulta empresarial integrada às bases da Receita Federal (incluindo suporte ao novo padrão alfanumérico), com OCR documental, geração automatizada de PDFs e foco em adequação à LGPD.',
      'proj.opencnpj.ext': 'Extensão',
      'proj.uai.kind': 'Participação · Web Apps',
      'proj.uai.desc': 'Participação no desenvolvimento de utilitários web client-side para edição/compressão de PDFs e geração/leitura de QR Codes em alta resolução, com todo o processamento executado localmente no navegador do usuário.',
      'proj.caramelo.kind': 'Participação · Open-Source & DevOps',
      'proj.caramelo.desc': 'Participação no projeto open-source focado em automação de fluxos, desempenho e boas práticas de arquitetura modular, engenharia de software e pipelines de deploy contínuo.',
      'proj.caramelo.arch': 'Arquitetura Modular',
      'proj.moreText': 'Quer explorar outros repositórios, estudos e experimentos de código aberto?',
      'proj.moreBtn': 'Ver mais projetos no GitHub →',

      // Articles (Home, Index, Reader)
      'art.eyebrow': '// 04. Escrita Técnica',
      'art.title': 'Artigos & Notas de Engenharia',
      'art.subtitle': 'Conteúdo carregado dinamicamente a partir de arquivos Markdown (.md) indexados e controlados pelo manifesto articles/articles.json.',
      'art.allBtn': 'Ver todos os artigos →',
      'art.exploreAll': 'Explorar todos os {total} artigos →',
      'art.viewHub': 'Ver central de artigos ({total}) →',
      'art.homeMeta': 'Exibindo <strong style="color: var(--text);">{rendered}</strong> de <strong style="color: var(--text);">{total}</strong> artigos publicados',
      'art.readMore': 'Ler artigo completo',
      'art.featured': '★ Destaque',
      'art.breadcrumb.home': 'Início',
      'art.breadcrumb.articles': 'Artigos',
      'art.hub.total': 'Total:',
      'art.hub.articlesWord': 'artigos',
      'art.hub.categoriesWord': 'categorias',
      'art.hub.title': 'Artigos & Notas Técnicas',
      'art.hub.subtitle': 'Textos escritos em Markdown (.md) sobre arquitetura de software, IA, DevOps, Linux, Docker, Cloud, APIs e desenvolvimento mobile. A quantidade exibida por página é controlada dinamicamente por articles/articles.json.',
      'art.hub.searchPlaceholder': 'Buscar por título, assunto ou tecnologia...',
      'art.hub.showLabel': 'Exibir:',
      'art.hub.perPageOpt': '{n} por página',
      'art.hub.allTag': 'Todos ({count})',
      'art.hub.stats': 'Exibindo <strong style="color: var(--text);">{from}–{to}</strong> de <strong style="color: var(--text);">{filtered}</strong> artigos ({total} no total)',
      'art.hub.onPage': 'na página: {rendered}/{perPage}',
      'art.hub.pageOf': 'Página {page} de {totalPages}',
      'art.hub.source': 'fonte: articles/articles.json',
      'art.hub.prev': '← Anterior',
      'art.hub.next': 'Próxima →',
      'art.hub.emptyTitle': 'Nenhum artigo encontrado',
      'art.hub.emptyDesc': 'Tente outro termo de busca ou limpe o filtro de tags.',
      'art.hub.clearFilters': 'Limpar filtros',
      'art.reader.readTime': '{min} min de leitura · {words} palavras',
      'art.reader.copyLink': 'Copiar link do artigo',
      'art.reader.linkCopied': 'Link do artigo copiado!',
      'art.reader.copyCode': 'Copiar',
      'art.reader.copiedCode': 'Copiado ✓',
      'art.reader.tocTitle': 'Neste artigo',
      'art.reader.backAll': '← Todos os artigos',
      'art.reader.prevLabel': '← Artigo anterior',
      'art.reader.nextLabel': 'Próximo artigo →',
      'art.reader.keepReading': '// Continue lendo',
      'art.reader.relatedTitle': 'Outros artigos',
      'art.reader.notFoundTitle': 'Artigo não encontrado',
      'art.reader.notFoundDesc': 'O slug solicitado não existe ou não está publicado em articles/articles.json.',
      'art.reader.langNotice': '',
      'art.author.writtenBy': 'Escrito por',
      'art.author.bio': 'Desenvolvedor Full Stack & DevOps · Engenharia de Software, Cloud, Linux, Docker, Java, Node.js e Mobile.',
      'art.author.portfolio': 'Ver Portfólio',
      'art.author.transparencyLabel': 'Transparência editorial',
      'art.author.transparencyText': 'Os temas, experiências práticas, decisões técnicas e revisão final deste artigo são autorais de <strong>Daniel Douglas</strong>, com apoio de <strong>Inteligência Artificial</strong> no aprimoramento da redação, clareza e organização do texto.',

      // Education
      'edu.eyebrow': '// 05. Base Acadêmica',
      'edu.title': 'Formação, Certificações & Idiomas',
      'edu.subtitle': 'Qualificação formal, certificações técnicas e idiomas.',
      'edu.period': '2023 – 2027 · 7º Período',
      'edu.degree': 'Bacharelado em Engenharia de Software',
      'edu.school': 'Faculdade SENAI FATESG (Goiânia - GO)',
      'edu.desc': 'Formação voltada para arquitetura de software, engenharia de requisitos, qualidade e testes, estruturas de dados, computação em nuvem e gestão ágil de projetos.',
      'edu.cert1.sub': 'Amazon Web Services (AWS) · Novembro de 2025',
      'edu.cert2.sub': 'SCRUMstudy · Novembro de 2026',
      'edu.langs.title': 'Idiomas',
      'edu.langs.desc': '<strong style="color: var(--text);">Português</strong> (Nativo) · <strong style="color: var(--text);">Inglês</strong> (Leitura técnica e interpretação avançada de documentações)',

      // Contact & Footer
      'contact.eyebrow': '// Vamos conversar',
      'contact.title': 'Vamos conectar',
      'contact.desc': 'Aberto para conexões técnicas, projetos desafiadores em Full Stack, Mobile ou DevOps e troca de experiências.',
      'footer.source': 'Código deste site',
      'footer.activeTheme': 'Tema ativo:',
      'footer.backPortfolio': '← Voltar ao Portfólio',
      'footer.portfolio': 'Portfólio',
      'btn.top': '↑ Topo',
      'taskbar.start': 'Iniciar',
      'taskbar.startXp': 'iniciar'
    },

    'en-US': {
      // Meta / Titles
      'page.home.title': 'Daniel Douglas — Full Stack & DevOps Engineer',
      'page.articles.title': 'Articles — Daniel Douglas',
      'page.article.title': 'Article Reader — Daniel Douglas',

      // Skip & Nav
      'skip.content': 'Skip to main content',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.articles': 'Articles',
      'nav.education': 'Education',
      'nav.homePortfolio': 'Home / Portfolio',
      'nav.allArticles': 'All Articles',

      // Preferences Popover & Themes
      'prefs.themeTitle': 'Visual theme (6 styles)',
      'prefs.langTitle': 'Language',
      'theme.dark': 'Dark',
      'theme.light': 'Light',
      'theme.retro90s': '90s',
      'theme.win98': 'Win 98',
      'theme.winxp': 'Win XP',
      'theme.terminal': 'Terminal',
      'lang.switched': 'Language switched to English (US).',

      // First-visit theme explorer notice
      'notice.themes.badge': '🎨 6 interactive themes',
      'notice.themes.text': 'You are viewing the Dark theme. Want to try a fun twist? Explore this portfolio in Terminal (CLI), 90s, Win 98, Win XP, or Light mode!',
      'notice.themes.terminalBtn': 'Terminal',
      'notice.themes.retroBtn': '90s',
      'notice.themes.allBtn': 'View all',
      'notice.themes.closeAria': 'Dismiss themes notice',

      // Marquee & Retro Strip
      'marquee.home': '*** WELCOME TO DANIELDNETO.COM *** PORTFOLIO, RESUME & ARTICLES *** FULL STACK • DEVOPS • LINUX • CLOUD • JAVA • NODE.JS • MOBILE ***',
      'marquee.articles': '*** TECHNICAL ARTICLES HUB — DANIELDNETO.COM *** DYNAMIC MARKDOWN + JSON *** SEARCH, FILTERS & AUTO PAGINATION ***',
      'marquee.article': '*** NATIVE MARKDOWN READER — DANIELDNETO.COM *** ARTICLES RENDERED IN REAL TIME IN YOUR BROWSER ***',
      'retro.built': '⚡ Built with HTML, CSS, JS & Coffee',
      'retro.res': '🖥️ Best viewed in 800x600+',
      'retro.visitor': 'Visitor #',

      // Hero & Print CV
      'hero.role': 'Full Stack & DevOps Engineer · Infrastructure, Cloud, Java, Node.js & Mobile',
      'hero.bio': 'Full Stack Developer with 4+ years of experience combining Software Engineering, IT Infrastructure, Cloud (AWS), and DevOps culture (Docker, Linux, CI/CD, Git, and deployment automation). Strong background building RESTful APIs, web systems, and cross-platform mobile apps with Java (Spring Boot), Node.js, React, React Native, TypeScript, Kotlin, and Flutter. Solid operational foundation in servers, networking, relational databases (PostgreSQL/MySQL), and IT governance, currently pursuing a B.S. in Software Engineering at SENAI FATESG.',
      'hero.btnProjects': 'View Projects',
      'hero.btnArticles': 'Read Articles',
      'hero.btnPrint': 'Print / PDF (Resume)',
      'email.copyTitle': 'Copy email (contato@danieldneto.com)',
      'email.copiedToast': 'Email copied: contato@danieldneto.com',
      'email.copyBtn': 'Copy email',
      'vision.title': 'Technical Overview',
      'vision.subtitle': 'Executive engineering snapshot',
      'vision.years': 'Years of experience',
      'vision.fullstack': 'Web, Mobile & APIs',
      'vision.devops': 'Linux, Docker & AWS',
      'vision.degree': 'Software Eng.',
      'vision.articles': 'Published articles',
      'vision.stackLabel': 'Core daily stack',

      // Skills
      'skills.eyebrow': '// 01. Stack & Craft',
      'skills.title': 'Technical Skills',
      'skills.subtitle': 'Technologies, platforms, and engineering practices applied in production systems.',
      'skills.pillars': '5 technical pillars',
      'skills.cat1': 'Infrastructure, DevOps & Cloud',
      'skills.cat2': 'Languages',
      'skills.cat3': 'Backend & APIs',
      'skills.cat4': 'Frontend & Mobile',
      'skills.cat5': 'Databases & Quality',
      'skills.badge.networks': 'TCP/IP Networking',
      'skills.badge.servers': 'Windows/Linux Servers',
      'skills.badge.monitoring': 'Monitoring',
      'skills.badge.automation': 'Automation (Bash/Python)',
      'skills.badge.integration': 'System Integration',
      'skills.badge.uiux': 'Responsive UI/UX',
      'skills.badge.modeling': 'Relational Modeling',

      // Experience
      'exp.eyebrow': '// 02. Career Path',
      'exp.title': 'Professional Experience',
      'exp.subtitle': 'Hands-on experience bridging full stack development, mobile apps, and infrastructure operations.',
      'exp.job1.role': 'Full Stack Developer & IT Infrastructure',
      'exp.job1.org': 'Technology & Managed Print Services company · Aparecida de Goiânia, Brazil',
      'exp.job1.period': 'Sep 2022 – Present',
      'exp.job1.b1': '<strong>Infrastructure, Linux, Docker & Operations:</strong> Administration of production servers, networks, databases, and containers, plus operational automation and batch management across MPS Monitor and PaperCut environments.',
      'exp.job1.b2': '<strong>Mobile Development (React Native):</strong> Designed and deployed internal corporate apps for IT ticketing and inventory counting, centralizing communication and cutting response times for support and asset teams.',
      'exp.job1.b3': '<strong>Full Stack Web Development (React, Angular & Node.js):</strong> Built internal web platforms for automated badge issuance, digital equipment accountability forms, and photo standardization in onboarding workflows.',
      'exp.job2.role': 'IT Assistant / Technical Support',
      'exp.job2.org': 'Print & IT services company',
      'exp.job2.period': 'Apr 2022 – Sep 2022',
      'exp.job2.b1': '<strong>IT Support & Local Infrastructure:</strong> Preventive and corrective maintenance of workstations, local networks, and printer deployment/troubleshooting.',
      'exp.job2.b2': '<strong>Demand Coordination:</strong> Workflow coordination for on-demand print and technical orders, ensuring SLA compliance.',
      'exp.job2.t1': 'L1/L2 Support',
      'exp.job2.t2': 'Local Networks',
      'exp.job2.t3': 'Hardware & Print',

      // Projects
      'proj.eyebrow': '// 03. Portfolio',
      'proj.title': 'Projects & Contributions',
      'proj.subtitle': 'Cross-platform, web, and open-source solutions where I contributed to development and architecture.',
      'proj.filter.all': 'All',
      'proj.filter.web': 'Web',
      'proj.filter.mobile': 'Mobile / Desktop',
      'proj.filter.devops': 'Open-Source',
      'proj.countLabel': 'Showing {visible} of {total} projects',
      'proj.tag.participation': 'Contributor',
      'proj.capsys.kind': 'Contributor · Mobile & Desktop',
      'proj.capsys.desc': 'Contributed to the cross-platform application (Android, iOS, Windows, macOS, and Linux) for PDF management, editing, scanning, and digital signing, built with Flutter and Dart alongside a native C# engine and Google ML Kit for advanced OCR.',
      'proj.opencnpj.kind': 'Contributor · Web, Mobile & Extension',
      'proj.opencnpj.desc': 'Contributed to the Brazilian company lookup platform integrated with Receita Federal datasets (including support for the new alphanumeric CNPJ format), featuring document OCR, PDF generation, and LGPD privacy alignment.',
      'proj.opencnpj.ext': 'Extension',
      'proj.uai.kind': 'Contributor · Web Apps',
      'proj.uai.desc': 'Contributed to 100% client-side web utilities for PDF editing/compression and high-resolution QR Code generation/scanning, with all processing executed locally in the browser.',
      'proj.caramelo.kind': 'Contributor · Open-Source & DevOps',
      'proj.caramelo.desc': 'Contributed to the open-source utility focused on workflow automation, performance, modular software architecture, and continuous deployment pipelines.',
      'proj.caramelo.arch': 'Modular Architecture',
      'proj.moreText': 'Want to explore more repositories, studies, and open-source experiments?',
      'proj.moreBtn': 'View more projects on GitHub →',

      // Articles (Home, Index, Reader)
      'art.eyebrow': '// 04. Technical Writing',
      'art.title': 'Articles & Engineering Notes',
      'art.subtitle': 'Content loaded dynamically from Markdown (.md) files indexed and controlled via articles/articles.json.',
      'art.allBtn': 'View all articles →',
      'art.exploreAll': 'Explore all {total} articles →',
      'art.viewHub': 'Open articles hub ({total}) →',
      'art.homeMeta': 'Showing <strong style="color: var(--text);">{rendered}</strong> of <strong style="color: var(--text);">{total}</strong> published articles',
      'art.readMore': 'Read full article',
      'art.featured': '★ Featured',
      'art.breadcrumb.home': 'Home',
      'art.breadcrumb.articles': 'Articles',
      'art.hub.total': 'Total:',
      'art.hub.articlesWord': 'articles',
      'art.hub.categoriesWord': 'categories',
      'art.hub.title': 'Articles & Technical Notes',
      'art.hub.subtitle': 'Posts written in Markdown (.md) covering software architecture, AI, DevOps, Linux, Docker, Cloud, APIs, and mobile engineering. Page limits are controlled dynamically by articles/articles.json.',
      'art.hub.searchPlaceholder': 'Search by title, topic, or technology...',
      'art.hub.showLabel': 'Show:',
      'art.hub.perPageOpt': '{n} per page',
      'art.hub.allTag': 'All ({count})',
      'art.hub.stats': 'Showing <strong style="color: var(--text);">{from}–{to}</strong> of <strong style="color: var(--text);">{filtered}</strong> articles ({total} total)',
      'art.hub.onPage': 'on page: {rendered}/{perPage}',
      'art.hub.pageOf': 'Page {page} of {totalPages}',
      'art.hub.source': 'source: articles/articles.json',
      'art.hub.prev': '← Previous',
      'art.hub.next': 'Next →',
      'art.hub.emptyTitle': 'No articles found',
      'art.hub.emptyDesc': 'Try a different search term or clear the selected tag filter.',
      'art.hub.clearFilters': 'Clear filters',
      'art.reader.readTime': '{min} min read · {words} words',
      'art.reader.copyLink': 'Copy article link',
      'art.reader.linkCopied': 'Article link copied!',
      'art.reader.copyCode': 'Copy',
      'art.reader.copiedCode': 'Copied ✓',
      'art.reader.tocTitle': 'In this article',
      'art.reader.backAll': '← All articles',
      'art.reader.prevLabel': '← Previous article',
      'art.reader.nextLabel': 'Next article →',
      'art.reader.keepReading': '// Keep reading',
      'art.reader.relatedTitle': 'More articles',
      'art.reader.notFoundTitle': 'Article not found',
      'art.reader.notFoundDesc': 'The requested slug does not exist or is not published in articles/articles.json.',
      'art.reader.langNotice': 'Note: The full body of this article is currently written in Portuguese (PT-BR).',
      'art.author.writtenBy': 'Written by',
      'art.author.bio': 'Full Stack & DevOps Engineer · Software Engineering, Cloud, Linux, Docker, Java, Node.js & Mobile.',
      'art.author.portfolio': 'View Portfolio',
      'art.author.transparencyLabel': 'Editorial transparency',
      'art.author.transparencyText': 'The topics, real-world experience, technical decisions, and final review of this article are authored by <strong>Daniel Douglas</strong>, with assistance from <strong>Artificial Intelligence</strong> to refine clarity, structure, and writing quality.',

      // Education
      'edu.eyebrow': '// 05. Academic Background',
      'edu.title': 'Education, Certifications & Languages',
      'edu.subtitle': 'Formal degree, technical certifications, and language proficiency.',
      'edu.period': '2023 – 2027 · 7th Semester',
      'edu.degree': 'B.S. in Software Engineering',
      'edu.school': 'SENAI FATESG College (Goiânia, Brazil)',
      'edu.desc': 'Degree focused on software architecture, requirements engineering, software quality and testing, data structures, cloud computing, and agile project management.',
      'edu.cert1.sub': 'Amazon Web Services (AWS) · November 2025',
      'edu.cert2.sub': 'SCRUMstudy · November 2026',
      'edu.langs.title': 'Languages',
      'edu.langs.desc': '<strong style="color: var(--text);">Portuguese</strong> (Native) · <strong style="color: var(--text);">English</strong> (Advanced technical reading and documentation comprehension)',

      // Contact & Footer
      'contact.eyebrow': '// Get in touch',
      'contact.title': 'Let’s connect',
      'contact.desc': 'Open to technical connections, challenging Full Stack, Mobile, or DevOps projects, and knowledge sharing.',
      'footer.source': 'Site source code',
      'footer.activeTheme': 'Active theme:',
      'footer.backPortfolio': '← Back to Portfolio',
      'footer.portfolio': 'Portfolio',
      'btn.top': '↑ Top',
      'taskbar.start': 'Start',
      'taskbar.startXp': 'start'
    }
  };

  function normalizeLang(raw) {
    if (!raw) return 'pt-BR';
    const lower = String(raw).toLowerCase();
    if (lower.startsWith('en')) return 'en-US';
    return 'pt-BR';
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang) return normalizeLang(urlLang);

    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved) return normalizeLang(saved);
    } catch (e) {}

    return 'pt-BR';
  }

  let currentLang = detectInitialLang();

  function t(key, vars) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS['pt-BR'];
    let value = dict[key];
    if (value === undefined) value = TRANSLATIONS['pt-BR'][key] || key;
    if (vars && typeof value === 'string') {
      Object.keys(vars).forEach((k) => {
        value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
      });
    }
    return value;
  }

  function applyTranslations() {
    document.documentElement.setAttribute('lang', currentLang === 'en-US' ? 'en' : 'pt-BR');

    const pageType = document.body.getAttribute('data-page');
    if (pageType === 'home') document.title = t('page.home.title');
    else if (pageType === 'articles') document.title = t('page.articles.title');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });

    const langPill = document.getElementById('prefs-current-lang');
    if (langPill) langPill.textContent = currentLang === 'en-US' ? 'EN' : 'PT';

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      const mark = btn.querySelector('.lang-check');
      if (mark) mark.textContent = isActive ? '✓' : '';
    });
  }

  function setLanguage(lang, silent) {
    currentLang = normalizeLang(lang);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (e) {}

    applyTranslations();
    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));

    if (!silent && window.showToast) {
      window.showToast(t('lang.switched'));
    }
  }

  function getLang() {
    return currentLang;
  }

  window.I18N = {
    t,
    getLang,
    setLanguage,
    applyTranslations
  };
  window.setLanguage = setLanguage;

  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));
  });
})();
