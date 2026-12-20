# Daniel Douglas — Portfólio, Currículo & Artigos (`danieldneto.com`)

Site pessoal, currículo interativo e central de artigos técnicos de **Daniel Douglas Melo Gomes Neto** — Desenvolvedor Full Stack & DevOps.

Construído com **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, sem frameworks pesados e sem etapa de build, priorizando performance, acessibilidade, código limpo e facilidade de manutenção.

---

## Principais Recursos

- **Portfólio & Currículo integrados**: apresentação técnica, competências organizadas em bento grid, linha do tempo profissional, formação acadêmica e certificações.
- **Bilíngue (Português BR & English US)**: alternância instantânea de idioma pelo seletor do cabeçalho, parâmetro de URL (`?lang=en` / `?lang=pt`) ou terminal CLI (`lang en`), com persistência em `localStorage`.
- **Exportação direta para Currículo em PDF (`@media print`)**: botão dedicado na página inicial que aplica uma folha de estilos executiva em A4, independente do tema ativo na tela.
- **6 Temas Visuais Interativos** (persistidos via `localStorage` entre todas as páginas, com **Escuro** como padrão e aviso discreto na primeira visita convidando a explorar os demais estilos):
  - **Escuro** — dark mode editorial moderno *(padrão)*
  - **Claro** — tema claro de alto contraste
  - **Anos 90** — estética GeoCities com letreiro animado e contador de visitantes
  - **Windows 98** — janelas com moldura bevel clássica, barra de tarefas e relógio em tempo real
  - **Windows XP** — estilo Luna/Bliss com botões arredondados e barra iniciar
  - **Terminal Verde (CRT)** — visual fosforescente com scanlines e **CLI interativo funcional** (`help`, `whoami`, `skills`, `projetos`, `artigos`, `ler <slug>`, `links`, `lang <pt|en>`, `cv`, `tema <nome>`, `clear`)
- **SEO & Compartilhamento Social completos**: `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`, tags `canonical`/`hreflang`, Open Graph (`og:image` 1200×630), Twitter Cards e dados estruturados **JSON-LD** (`Person`, `WebSite`, `Blog` e `BlogPosting`).
- **Motor Estático de Artigos (JSON + Markdown)**:
  - Manifesto central em `articles/articles.json` controlando metadados e quantidades por página.
  - Parser de Markdown (`.md`) próprio, leve e sem dependências externas.
  - Contagem automática de artigos publicados, categorias, tags, palavras e tempo estimado de leitura.
  - Busca instantânea, filtro por tags, paginação dinâmica e sumário automático (TOC) em cada artigo.

---

## Projetos & Participações

| Projeto | Atuação | Descrição | Stack Principal | Link |
| --- | --- | --- | --- | --- |
| **Capsys PDF** | Participação (Mobile & Desktop) | Aplicativo multiplataforma (Android, iOS, Windows, macOS e Linux) para gerenciamento, edição, scanner e assinatura de PDFs com motor nativo em C# e OCR avançado via Google ML Kit. | Flutter, Dart, C#, Google ML Kit | [capsys.com.br](https://capsys.com.br) |
| **OpenCNPJ** | Participação (Web, Mobile & Extensão) | Consulta empresarial integrada às bases da Receita Federal (incluindo padrão alfanumérico), OCR documental, geração de PDFs e foco em LGPD. | Web, Mobile, Extensão, APIs | [opencnpj.com](https://opencnpj.com) |
| **UaiPDF & UaiQRCode** | Participação (Web Apps) | Utilitários 100% client-side para edição/compressão de PDFs e geração/leitura de QR Codes direto no navegador, sem envio de arquivos. | React, TypeScript, Vite | [uaipdf.com](https://uaipdf.com) · [uaiqrcode.com](https://uaiqrcode.com) |
| **OpenCaramelo** | Participação (Open-Source & DevOps) | Projeto open-source voltado para automação, desempenho, arquitetura modular e pipelines de entrega contínua. | Arquitetura Modular, CI/CD | [opencaramelo.com](https://opencaramelo.com) |

---

## Estrutura de Pastas

```text
.
├── index.html                  # Página inicial (Portfólio, Currículo e vitrine de artigos)
├── 404.html                    # Página personalizada de erro 404
├── _headers                    # Cabeçalhos de segurança HTTP e cache de assets estáticos
├── feed.xml                    # Feed RSS 2.0 dos artigos técnicos
├── robots.txt                  # Regras de indexação para buscadores
├── sitemap.xml                 # Mapa do site com todas as páginas e artigos
├── site.webmanifest            # Manifesto PWA / metadados do navegador
├── README.md                   # Documentação do projeto
├── assets/
│   ├── favicon.svg             # Favicon em SVG gerado a partir da logo
│   └── img/
│       ├── foto_perfil.png             # Foto de perfil usada no currículo (PDF) e créditos dos artigos
│       ├── foto_perfil_sem_fundo.webp  # Recorte sem fundo otimizado usado no efeito 3D pop-out do Hero
│       ├── logo_daniel.png             # Logo usada no cabeçalho e como favicon PNG
│       └── og-cover.png                # Imagem 1200x630 para pré-visualização em compartilhamentos
├── css/
│   ├── base.css                # Tokens, reset, tipografia, animações e modo de impressão (CV)
│   ├── layout.css              # Header flutuante, grids, hero, timeline, leitor e footer
│   ├── components.css          # Cards, badges, botões, popover, busca, paginação e Markdown prose
│   └── themes.css              # Definição completa dos 6 temas visuais
├── js/
│   ├── i18n.js                 # Tradução completa Português (pt-BR) e English (en-US)
│   ├── theme.js                # Troca de temas, aviso discreto na 1ª visita, popover e localStorage
│   ├── main.js                 # Scroll, barra de progresso, reveal, nav ativa, relógios e print CV
│   ├── projects.js             # Filtro por categoria e contagem dinâmica de projetos
│   ├── terminal.js             # Terminal CLI interativo do tema Terminal Verde
│   ├── markdown.js             # Parser leve de Markdown (.md) para HTML com copy de código e TOC
│   └── articles.js             # Motor de artigos: lê articles.json, calcula quantidades, JSON-LD e .md
├── pages/
│   ├── artigos.html            # Central completa de artigos (busca, tags, per-page e paginação)
│   └── artigo.html             # Página individual de leitura de artigo (?slug=...)
└── articles/
    ├── articles.json           # Configuração de quantidades + índice bilíngue de todos os artigos
    └── posts/                  # Arquivos Markdown (.md) com o conteúdo de cada artigo
        ├── ia-local-privacidade-dados-sensiveis.md
        ├── ia-para-aprendizado-nao-vibe-coding.md
        ├── sdd-spec-driven-development-na-pratica.md
        ├── arquitetura-offline-first-flutter-csharp-ocr.md
        ├── docker-linux-producao-boas-praticas.md
        ├── padrao-alfanumerico-cnpj-engenharia.md
        └── apis-resilientes-spring-boot-nodejs.md
```

---

## Como Funciona o Sistema de Artigos

O sistema de artigos foi projetado para ser 100% orientado a arquivos estáticos, separando **configuração/metadados** (`articles/articles.json`) do **conteúdo** (`articles/posts/*.md`).

### 1. Configuração e Contagem Automática (`articles/articles.json`)

O bloco `config` define como as páginas se comportam:

```json
{
  "config": {
    "homeLimit": 3,
    "perPage": 3,
    "sortBy": "date",
    "sortOrder": "desc",
    "showDrafts": false,
    "wordsPerMinute": 200
  },
  "articles": [ ... ]
}
```

| Propriedade | Função |
| --- | --- |
| `homeLimit` | Quantidade máxima de artigos exibidos na vitrine da página inicial (`index.html`). |
| `perPage` | Quantidade padrão de artigos exibidos por página em `pages/artigos.html` (define a paginação automaticamente). |
| `sortBy` | Campo de ordenação (`"date"` ou `"title"`). |
| `sortOrder` | Direção da ordenação (`"desc"` mais recentes primeiro, ou `"asc"`). |
| `showDrafts` | Quando `false`, ignora artigos com `"published": false`. |
| `wordsPerMinute` | Base usada para calcular automaticamente o tempo de leitura ao carregar o arquivo `.md`. |

A cada carregamento, `js/articles.js`:
1. Lê `articles/articles.json`, filtra os artigos publicados e aplica a ordenação configurada.
2. Analisa o total disponível, agrega categorias e tags dinamicamente e contabiliza quantos cards foram efetivamente montados na página atual.
3. Atualiza contadores globais (no painel *Visão Técnica*, na barra de status da home e na barra de estatísticas/paginação de `pages/artigos.html`).
4. Ao abrir `pages/artigo.html?slug=<slug>`, busca o arquivo `.md` correspondente, converte para HTML via `js/markdown.js`, gera o sumário lateral (TOC) a partir dos títulos `##`/`###` e cria links automáticos para o artigo anterior e próximo.

### 2. Como Publicar um Novo Artigo

1. Crie um arquivo Markdown em `articles/posts/meu-novo-artigo.md`.
2. Registre os metadados no array `articles` dentro de `articles/articles.json`:

```json
{
  "slug": "meu-novo-artigo",
  "title": "Título do Artigo",
  "subtitle": "Subtítulo exibido no cabeçalho da página de leitura.",
  "summary": "Resumo curto exibido no card da listagem.",
  "date": "2026-12-20",
  "category": "Engenharia de Software",
  "tags": ["Java", "Arquitetura", "Docker"],
  "file": "articles/posts/meu-novo-artigo.md",
  "featured": false,
  "published": true,
  "readingTime": "4 min"
}
```

Não é necessário editar nenhum HTML ou JS — a contagem total, as tags, a vitrine da home e a paginação são recalculadas automaticamente.

---

## Executando Localmente

Como o motor de artigos utiliza `fetch()` para ler `articles/articles.json` e os arquivos `.md`, execute o projeto por meio de um servidor HTTP local (abrir diretamente via `file://` pode ser bloqueado por CORS nos navegadores):

```bash
# Opção 1: Python 3
python -m http.server 8080

# Opção 2: Node.js (npx)
npx serve .
```

Depois, acesse `http://localhost:8080` no navegador.

---

## Autor & Links

**Daniel Douglas Melo Gomes Neto** — Goiânia - GO, Brasil

- **Site**: [danieldneto.com](https://danieldneto.com)
- **E-mail**: `contato@danieldneto.com`
- **RSS**: [danieldneto.com/feed.xml](https://danieldneto.com/feed.xml)
- **GitHub**: [github.com/danieldneto](https://github.com/danieldneto)
- **LinkedIn**: [linkedin.com/in/danieldneto](https://www.linkedin.com/in/danieldneto)
