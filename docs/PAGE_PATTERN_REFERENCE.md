# Referência de padrão de páginas PokiSky

## English offer guides

Use the HeroSana Caliber guide as a reference for English product pages. Keep the opening focused on the product, the intended audience and the seller’s stated purpose. Show the product image, a clear affiliate disclosure and a descriptive link to the current offer.

Include a source-based overview, readable label information, distinct supporting images, suitability considerations, bundle totals, renewal and return terms, and answers to practical buying questions. Date historical prices and distinguish supplier claims from evidence. Use the current label for directions and flag conflicting instructions. Avoid invented testimonials, urgency, clinical results and unsupported promises.

Check the layout at narrow and wide screen widths. Preserve keyboard navigation, visible focus, descriptive image alternatives and readable content without JavaScript. Interactive tools should supplement the information already visible on the page.

Este arquivo define o padrão mínimo para todas as páginas de review/landing do projeto e serve como guia de manutenção para novos itens e alterações futuras.

## 1. Padrão de URL e estrutura de arquivos

### Estrutura de pastas

- Home: `/index.html`
- Páginas de categoria: `/topics/{category}/{subcategory}/{slug}.html`
- Redirecionamentos curtos: definidos em `vercel.json`

### Convenção de nomes

- Usar slug em minúsculas
- Sem espaços, acentos ou caracteres especiais
- Usar hífen para separar palavras
- Nome do arquivo sempre no formato: `{slug}.html`

### Exemplos válidos

- `/topics/wellness/gut-health/ketosana.html`
- `/topics/wellness/brain-health/advanced-memory-formula.html`
- `/topics/business/ai-training/ki-training.html`

### Redirecionamentos

Toda página nova deve ter um redirect curto configurado em `vercel.json` quando fizer sentido para URL limpa.

Exemplo:

```json
{
  "source": "/ketosana",
  "destination": "/topics/wellness/gut-health/ketosana",
  "permanent": true
}
```

Regra:
- manter `cleanUrls: true`
- manter `trailingSlash: false`
- incluir redirect para a versão com e sem `.html` quando aplicável
- arquivos e `reviewUrl` do catálogo mantêm `.html`; URLs públicas, canonical, `og:url`, links internos e sitemap usam caminhos sem extensão, conforme a hospedagem
- executar `npm run seo:build` e `npm run seo:check` ao alterar páginas ou catálogo; a home e os diretórios de assunto devem conter os guias no HTML, sem depender de JavaScript

---

## 2. Padrão visual e estrutural da página

Todas as páginas de review seguem o mesmo padrão editorial, independente da categoria.

### Estrutura obrigatória

1. `<!DOCTYPE html>` e `<html lang="en">`
2. `<head>` com:
   - `meta charset="UTF-8"`
   - `meta name="viewport"`
   - `<title>` exclusivo da página
   - `<meta name="description">`
   - `<link rel="canonical">`
   - meta tags Open Graph (`og:type`, `og:title`, `og:description`, `og:url`, `og:image`)
   - fontes WOFF2 locais via `/assets/css/fonts.css`, com `font-display: optional` e preload apenas da fonte de corpo; manter licenças e arquivos com hash
   - `link rel="stylesheet"` para `../../../assets/css/review.css`
   - `link rel="stylesheet"` para a CSS específica da página, quando existir
3. `<body>` com classe temática específica, quando houver:
   - `class="page-ket"`
   - `class="page-amf"`
   - `class="page-ki"`
4. Header (`.topbar`) com logo e navegação
5. `<main>` com seção hero
6. Seções de conteúdo em blocos (`section`)
7. Footer com assinatura editorial

### Estrutura mínima da hero

A página deve conter, no mínimo:

- breadcrumb
- eyebrow label
- headline principal
- lead curto, no idioma do guia, explicando diretamente o que é o produto e a finalidade descrita pelo fornecedor, sem prometer resultados
- imagem principal visível junto à abertura, inclusive no celular; botões e blocos longos de condições vêm depois da introdução e da imagem
- CTA principal e CTA secundário
- trust badges
- product card com imagem, nome, descrição e meta facts
- pelo menos três imagens relevantes e distintas por página; identificar ilustrações editoriais, incluir `alt`, dimensões e `loading="lazy"` nas imagens de apoio
- manter uma imagem principal com `loading="eager"` e `fetchpriority="high"`, mais duas imagens de apoio no corpo do artigo; contar arquivos de imagem distintos, não apenas URLs
- servir imagens pelo próprio site, com fonte original e checksum registrados no manifesto; validar o carregamento e a primeira tela em 320×568, 360×640 e 1366×768
- cadastros sem identidade confirmada e páginas de redirecionamento não são ofertas: manter seus avisos e bloqueios, sem inventar produto ou embalagem

### Estrutura recomendada de conteúdo

Cada página costuma seguir este fluxo:

1. Hero / introdução / proposta de valor
2. Benefícios principais (`#benefits` ou `#science`)
3. Ingredientes / pontos de valor (`#ingredients`)
4. Prova social / citação / autoridade
5. Pricing / oferta / comparativo, se aplicável
6. Garantia / risco reduzido
7. CTA final

### Blocos visuais comuns

- cards com `class="card"` ou `class="feature-grid"`
- `quote-box` para depoimentos/autoridade
- `guarantee-box` para política de devolução/segurança
- `cta-block` para conversão final
- `meta-list` para informações do produto

---

## 3. Padrão de copy e conteúdo editorial

### Tom da marca

- direto
- premium, mas sem excesso de hype
- focado em benefícios reais
- copy orientada para conversão sem perder clareza

### Regras de redação

- usar título principal com benefício ou promessa clara
- manter a mensagem do produto fácil de entender em 5 segundos
- explicar o que é, para quem é e por que importa
- incluir CTA visível e com ação específica
- priorizar leitura em mobile

### Metadados obrigatórios

Cada página deve ter:

- `title`
- `meta description`
- canonical URL
- Open Graph title / description / url / image

A imagem principal deve seguir a convenção:

`/assets/images/products/{slug}.jpg`

ou equivalente correto conforme arquivo real.

---

## 4. Padrão de navegação e links

### Navegação principal

A topbar da maioria das páginas usa:

```html
<nav class="nav-links" aria-label="Main navigation">
  <a href="/">Home</a>
  <a href="/#wellness">Wellness</a>
  <a href="/#travel">Travel</a>
  <a href="#benefits">Benefits</a>
  <a href="#ingredients">Ingredients</a>
  <a href="#routine">How it works</a>
</nav>
```

### CTA de afiliado

Todos os CTAs externos devem incluir:

```html
<a
  class="btn btn-primary"
  href="https://link-da-oferta#aff=gabrielhenriquep123f97e"
  target="_blank"
  rel="noopener sponsored nofollow"
>
  Nome do Botão →
</a>
```

Regras:
- sempre usar `target="_blank"`
- sempre usar `rel="noopener sponsored nofollow"`
- manter o `#aff=` nos links de afiliado

---

## 5. Padrão de organização da categoria

### Diretrizes por categoria

- `topics/business/` → produtos de renda, cursos, IA, educação digital
- `topics/wellness/` → saúde, longevidade, nutrição, energia, foco
- `topics/travel/` → passagens, hotéis, destinos, deals

### Exemplo de árvore

```text
topics/
  business/
    ai-training/
      ki-training.html
  wellness/
    gut-health/
      ketosana.html
    brain-health/
      advanced-memory-formula.html
  travel/
    flights/
      nova-pagina.html
```

---

## 6. Checklist para nova página

Antes de publicar uma nova página, revisar todos os itens abaixo:

- [ ] criar arquivo em pasta correta (`topics/.../.../{slug}.html`)
- [ ] definir slug em minúsculas e sem espaços
- [ ] criar SEO title e meta description
- [ ] inserir canonical e Open Graph
- [ ] incluir imagem do produto no caminho correto
- [ ] incluir CSS base e CSS específica, se houver
- [ ] manter estrutura de hero + benefícios + CTA
- [ ] criar botão de CTA com link de afiliado correto
- [ ] adicionar redirecionamento curto em `vercel.json`
- [ ] atualizar `URLS.md` e/ou lista relevante do conteúdo se necessário
- [ ] validar links internos e externos
- [ ] confirmar que a página funciona sem extensão `.html` pela regra `cleanUrls`

---

## 7. Template base de página

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Title | PokiSky</title>
    <meta name="description" content="Descriptive text for the page." />
    <link rel="canonical" href="https://blog-travel-eight.vercel.app/topics/categoria/subcategoria/slug" />

    <meta property="og:type" content="article" />
    <meta property="og:title" content="Page Title" />
    <meta property="og:description" content="Descriptive text for the page." />
    <meta property="og:url" content="https://blog-travel-eight.vercel.app/topics/categoria/subcategoria/slug" />
    <meta property="og:image" content="https://blog-travel-eight.vercel.app/assets/images/products/slug.jpg" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../../../assets/css/review.css" />
    <link rel="stylesheet" href="../../../assets/css/slug.css" />
  </head>
  <body class="page-slug">
    <header class="topbar">
      <div class="container nav">
        <a href="/" class="brand">
          <span class="brand-mark" aria-hidden="true">P</span>
          <span>PokiSky</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/#wellness">Wellness</a>
          <a href="#benefits">Benefits</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#routine">How it works</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="/">Home</a>
            <span class="breadcrumb-sep">/</span>
            <span>Category</span>
          </div>
          <div class="hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">Label</p>
              <h1>Headline principal</h1>
              <p class="lead">Lead copy com benefício claro.</p>
              <div class="cta-row">
                <a class="btn btn-primary" href="https://oferta.com#aff=gabrielhenriquep123f97e" target="_blank" rel="noopener sponsored nofollow">Call to action</a>
                <a class="btn btn-secondary" href="#ingredients">See details</a>
              </div>
              <div class="trust-badge-row">
                <span>Trust point 1</span>
                <span>Trust point 2</span>
                <span>Trust point 3</span>
              </div>
            </div>
            <div class="product-card">
              <img src="../../../assets/images/products/slug.jpg" alt="Product name" />
            </div>
          </div>
        </div>
      </section>

      <section id="benefits">
        <div class="container">
          <div class="feature-grid">
            <div class="card">...</div>
            <div class="card">...</div>
            <div class="card">...</div>
          </div>
        </div>
      </section>

      <section id="ingredients">
        <div class="container">
          <div class="ingredients-grid">...</div>
        </div>
      </section>

      <section id="routine">
        <div class="container">
          <div class="feature-grid">...</div>
        </div>
      </section>

      <section>
        <div class="container cta-block">
          <div>
            <p class="eyebrow">Ready?</p>
            <h2>Final conversion headline</h2>
            <p>Short explanation of the offer and why it matters.</p>
          </div>
          <a class="btn btn-primary" href="https://oferta.com#aff=gabrielhenriquep123f97e" target="_blank" rel="noopener sponsored nofollow">Get it now</a>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <span>PokiSky Editorial Desk</span>
        <span>Curated recommendations for smarter decisions.</span>
      </div>
    </footer>
  </body>
</html>
```

---

## 8. Registro de alterações

Toda alteração nova deve ser documentada nesta seção. Ao criar ou editar qualquer página, adicionar uma linha no topo da tabela abaixo.

| Data | Alteração | Arquivo(s) afetado(s) | Observação |
| --- | --- | --- | --- |
| 2026-11-01 | Ícone PokiSky nas abas de todas as páginas | Favicons SVG, ICO e PNG, ícone Apple, gerador e HTML | Marca P verde; 152 páginas com referências absolutas, preservadas em novas gerações |
| 2026-11-01 | Navegação contextual revisada para páginas descobertas pelo Google | Seletor e testes de guias relacionados, páginas geradas, auditoria de descoberta | Mesmo idioma, comparação e produtos conectados; 65 exemplos históricos conferidos, sem promessa de indexação |
| 2026-11-01 | Dez novos guias de suplementos encontrados na Digistore24 | Conteúdo, gerador, dez páginas, 30 imagens oficiais, catálogo, aliases e sitemap | Fontes de 31/10, oito textos EN e dois DE; links oficiais sem rastreamento e limitações de rótulos preservadas |
| 2026-10-18 | GearUP e Creality com parcerias ativas e análise de três redes | Dois guias, seis imagens oficiais, catálogo, hub gaming, redirects e relatório | Links rastreados conferidos; novas candidaturas sem confirmação; bloqueios Impact/PartnerStack documentados |
| 2026-10-18 | 17 guias Kiwify e reconciliação da conta | `content/kiwify-guides.json`, gerador, catálogo, páginas, 51 SVGs e auditoria | 11 guias no catálogo; 6 páginas documentais noindex; afiliação desativada e GPBOX fora do catálogo |
| 2026-10-17 | Abertura direta com imagem visível no celular e imagens locais verificadas | `topics/`, `content/product-openings.json`, novo preparador/validador, CSS e imagens | 71 guias preparados; 68 públicos conferidos em três telas; três imagens distintas por guia; fontes e afiliação preservadas |
| 2026-10-17 | Revisão de copy por público em 70 guias e limpeza de páginas órfãs | `topics/`, catálogo, home, diretórios, sitemap e relatório editorial | Base atual do GitHub; estrutura, imagens, links e datas das fontes preservados; retenções de indexação mantidas; ver `COPY_REVIEW_2026-10-17.md` |
| 2026-10-11 | Artigo de requisitos do curso de piano e três pautas diárias para itens existentes na Europa/EUA | `content/`, `scripts/`, artigo de piano, catálogo, sitemap, CSS e documentação | Três imagens por artigo; rascunhos fora da publicação; liberação de uma pauta por dia; sinais reais de busca ainda limitados |
| 2026-10-08 | Comparativo editorial de eSIMs para Europa em inglês e alemão, navegação entre traduções e sitemap determinístico | `guides/europe-esim.html`, `guides/europa-esim.html`, `scripts/`, `assets/css/`, home e diretórios | Fontes oficiais; roaming existente, restrição de residência Holafly e hotspot explícitos; hreflang só entre páginas equivalentes; lastmod apenas com revisão real |
| 2026-10-08 | Hubs europeus para cliques orgânicos: diretórios DE e UK/IE, FAQs visíveis, FAQPage, lastmod no sitemap e títulos da home | `guides/`, `scripts/`, `index.html`, `sitemap.xml`, `assets/css/main.css` | Sem hreflang entre produtos diferentes; sem avaliações; público editorial não é garantia de entrega |
| 2026-10-07 | Sequência em inglês: SUPP UP. e ExpertSlides | Duas páginas, CSS, seis SVGs, catálogo, diretório, redirects e sitemap | Taxas de 55% e 50% e parcerias aprovadas; pagamento único e plano anual separados; condições conflitantes e estimativas documentadas |
| 2026-10-07 | Sequência em inglês: Empowered Parenting e NEXTMETHOD Chargeback Prevention | Duas páginas, CSS, seis SVGs, catálogo, diretório, redirects e sitemap | Parcerias e taxa de 50% confirmadas; NEXTMETHOD usa exclusivamente o novo link informado pelo usuário; reembolsos e estimativas condicionais documentados |
| 2026-10-07 | Sequência em inglês: Traffic Genius, Remixable e rascunho SAP EWM Complete Pack | HTML, CSS, nove SVGs, catálogo, redirects e documentação | Duas ofertas com parceria aprovada e taxa de 50%; checkout atribuído; SAP oculto e noindex por comissão pendente |
| 2026-10-07 | Sequência de três guias físicos em inglês: Curcumitol-Q, Integrative Digestive Formula e GLP-1 Plus | Páginas, CSSs, catálogo, redirects, diretório wellness e sitemap | Nove imagens oficiais com dimensões; três checkouts exibiram o afiliado; preço por pacote e limites de entrega; comissão condicional, procura específica não medida |
| 2026-10-07 | Sequência de três guias físicos em inglês: BrainAMP, Advanced Vision Formula e Pep Tonic | Páginas, CSSs, catálogo, redirects, diretório wellness e sitemap | Nove imagens oficiais com dimensões; três checkouts exibiram o afiliado; preço por pacote e limites de entrega; comissão condicional, procura específica não medida |
| 2026-10-06 | Coachy Premium em inglês com três ilustrações originais | `topics/business/digital-skills/coachy-premium.html`, CSS, SVGs, catálogo, redirects e sitemap | Software com interface e ajuda em inglês; indicação preservada até cadastro; anual €420 sem IVA; comissão estimada €95,63 condicionada à compra anual; checkout pago não inspecionado |
| 2026-10-06 | Rascunho ChartSensor em inglês com três ilustrações originais | `topics/business/finance-ai/chartsensor.html`, CSS, SVGs, catálogo oculto e redirects | ID 690761; aprovação manual obrigatória; atribuição divergente; CTAs de compra pausados, noindex e fora do sitemap |
| 2026-10-06 | Formação de Ayurveda em alemão com três ilustrações originais | `topics/education/holistic-learning/ayurveda-komplett-ausbildung.html`, catálogo, diretório, assets, redirects e sitemap | ID 369670; atribuição conferida; percentual anunciado conflitante 20–30%, pendente na conta; estimativa acima de €70 na Vorauszahlung; contrato e acesso gradual explicitados |
| 2026-10-06 | Curso DOG-InForm sobre herdenschutzhunde em alemão e três ilustrações | `topics/education/pet-learning/herdenschutzhund-kurs.html`, `assets/`, catálogo, diretório de cursos, sitemap e redirects | ID 276887; preço alemão e afiliado reconhecido no checkout; 30% anunciados, percentual da conta não verificado; estimativa acima de €70 no pagamento único |
| 2026-10-06 | FunnelCockpit Standard em alemão com 3 ilustrações e custos após teste | `topics/business/marketing-tools/funnelcockpit-standard.html`, `assets/`, catálogo, diretório de cursos, `scripts/site-data.js`, sitemap e redirects | ID 98201; afiliado reconhecido; 25% anunciados, pendente na conta; estimativa acima de €70 apenas por cobrança anual após teste |
| 2026-10-06 | SEO técnico e navegação editorial: catálogo HTML, três diretórios por assunto, URLs sem extensão, títulos, autoria, links relacionados e dados estruturados | `index.html`, `guides/`, `topics/`, `assets/`, `scripts/`, `sitemap.xml`, `vercel.json`, documentação e CI | 43 guias; três imagens por oferta; idiomas e afiliação preservados; medição de tráfego depende do Search Console |
| 2026-10-06 | ET-Akademie Dozenten-Paket em alemão e três ilustrações originais | `topics/education/technical-training/et-akademie-dozenten-paket.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | ID 192091; preço alemão e atribuição conferidos; 50% anunciados pelo produtor, pendente na conta |
| 2026-10-06 | Curso de piano Endlich Klavier Spielen, guia em alemão e três ilustrações originais | `topics/education/music-learning/endlich-klavier-spielen.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | ID 530008; checkout e atribuição conferidos; comissão de 40–50% anunciada pelo produtor, pendente na conta |
| 2026-10-06 | Advanced Mitochondrial Formula físico, guia em inglês e três imagens oficiais | `topics/wellness/longevity/advanced-mitochondrial-formula.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | Reino Unido e Irlanda; três frascos ID 576635; atribuição e checkout britânico conferidos; comissão estimada condicionada à conta e câmbio |
| 2026-10-06 | CircO2 físico, guia em inglês e três fotos oficiais | `topics/wellness/longevity/circo2.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | Reino Unido e Irlanda; seis caixas ID 538695; atribuição conferida; estimativa de comissão condicionada à conta e câmbio |
| 2026-10-06 | Advanced Amino Formula físico, guia em inglês e três imagens oficiais | `topics/wellness/longevity/advanced-amino-formula.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | Reino Unido e Irlanda; ID 472943 para seis frascos; atribuição verificada; comissão estimada condicionada ao pacote, câmbio e conta |
| 2026-10-06 | Social Media Masterclass em alemão, três imagens e link de afiliado | `topics/business/creative-learning/social-media-masterclass.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | ID 646880; atribuição no checkout verificada; comissão de 50% anunciada em diretório, pendente de confirmação na conta |
| 2026-10-06 | Inclusão de duas imagens de apoio em cada uma das 21 páginas recentes | `topics/`, `assets/images/products/*-support-*.svg`, `assets/css/catalog-offers.css` | Mínimo de três imagens por página; ilustrações editoriais identificadas, carregamento lazy e grade responsiva |
| 2026-10-06 | Página de venda Excel-Paket em alemão, catálogo e URL curta | `topics/business/productivity/excel-paket.html`, `assets/`, `vercel.json`, `PRODUCTS.md`, `sitemap.xml` | ID 175711; redirecionamento e ID no checkout verificados; comissão anunciada pelo fornecedor, sem confirmação na conta |
| 2026-10-06 | Mais 10 ofertas Digistore24, com guias em inglês, idiomas dos produtos explícitos, ilustrações, FAQs e checkouts oficiais | `topics/`, `assets/`, `vercel.json`, `sitemap.xml`, `PRODUCTS.md` | Sem afiliação ou comissão confirmada; assinatura e compatibilidade destacadas |
| 2026-10-06 | Adição de 10 guias em inglês para o mercado europeu, com ilustrações editoriais locais, FAQs, CTAs, links oficiais e URLs curtas | `topics/`, `assets/`, `vercel.json`, `sitemap.xml`, `PRODUCTS.md` | Links oficiais sem rastreamento de afiliado; imagens identificadas como ilustrações |
| 2026-10-04 | Criação do guia de padrão de páginas e documentação das convenções do projeto | `PAGE_PATTERN_REFERENCE.md`, `README.md` | Definição inicial do padrão para novos itens |

---

## 9. Regra final

Qualquer item novo no projeto deve seguir este guia antes de ser publicado. O objetivo é manter consistência visual, URL, SEO e conversão em todas as páginas do blog.

Se uma página não seguir esses padrões, ela deve ser ajustada antes de entrar em produção.









































































































































































































































































































### 7 October 2026 — English automation and video subscriptions

- Added Agent X and Ultimate Viddeos AI, six distinct labelled editorial SVG illustrations and product-specific palettes.
- Verified 50% marketplace rates/account partnership acceptance and correct affiliate checkout attribution. Clear source-based limits, total costs, annual renewal/optional extra and refund discrepancies. No earnings or demand promises.
- Added clean aliases, catalog entries, generated related links/hubs/sitemap; documented primary sources, conditional €70 scenarios and broad EU AI adoption context in `docs/PRODUCTS.md`.

### 7 October 2026 — English landing-page and SEO software

- Added SalesForge Pro and FastSEOHub Elite, each with three distinct labelled original SVGs and its own palette.
- Confirmed accepted marketplace partnerships, current order prices and affiliate attribution. Documented the SalesForge commission-rate discrepancy, FastSEOHub discounted price/$0 upgrade line and conditional single-charge €70 estimates in the product register.
- English offer guides include licence/access/refund limits and no guaranteed sales, rankings or search-demand claims. Added aliases, catalogue entries, generated home/directory links, metadata and sitemap.

### 8 October 2026 — Joint and muscle supplement guides

- Added two English guides, three official images each, approved partnerships and verified three-bottle affiliate checkouts.
- UK delivery charges, tablet-count discrepancy and high vitamin D caution shown explicitly; catalogue buttons open the guide first. No medical outcomes or guaranteed commissions. Updated wellness taxonomy, aliases, catalogues, metadata and sitemap.

### 8 October 2026 — Advanced Prostate Formula

- Added an English supplier-label and six-bottle buying guide with three official images, explicit serving/formulation differences, evidence limitations and unverified destination-cost disclosure. Catalog, related links, short aliases and sitemap generated together. Liposomal Hair Renewal excluded because its programme disallows the site's SEO/review format.

### 10 October 2026 — US supplement expansion and online integrity checks

- Added the English EZNaturals Moringa US buyer guide with three official artworks, supplier-generated affiliate URL, label amounts, conditional returns and explicit delivery limitations. User authorised US market expansion. Catalog, aliases, related links and sitemap updated.
- Verified pre-change availability of 76 public pages and 251 referenced resources. Fixed related-guide insertion into nested price cards and corrected the Europe-filter validator's first-card assumption; US offers remain outside European audience filters.

### 12 October 2026 — Guide discovery and buying explanations

- Revised home hierarchy, guide-first cards, combined local search, topic/region/language filters, visible mobile navigation and shared responsive reading styles.
- Added source-based summaries, static section navigation and explicit disclosure across the 68 public guides. Added specific decision scenarios to four Google crawled-but-not-indexed guides; existing supplier claims, source dates and offer destinations retained.
- Audited 286 public/source/registered URLs with explicit HTTP, rendering and browser-verification limits. Recorded current Search Console baseline and held registrations in `docs/PROJECT_REVIEW_2026-10-12.md` and `docs/audits/`.
- Search and buying-experience checks are part of `seo:check`; daily publication tests are included in the GitHub validation workflow. No conversion, commission, indexation or organic growth guarantee.


### 26 October 2026 — Five supplement guides

- Added FloraVitaSana in French and four English US guides, with accepted affiliations, three distinct local images each and product-specific palettes.
- Kept subscription, formula, shipping and conditional-refund discrepancies visible; original Gemini editorial art is labelled and differs by product.
- Catalogue, aliases, buying scenarios, openings and source manifest updated together.

### 27 October 2026 — Source-based supplement comparisons

- Comparison data lives in `content/supplement-comparisons.json`; the build renders ten pages and their directory. Each uses three distinct local images, explicit AI provenance, ingredient/serving/cost tables and internal calls to both registered guides.
- Preserve original price dates and unresolved market/formula questions; do not infer efficacy rankings, personal results or combined dosing.
- The comparison validator checks product references, sources, disclosures, unique artwork, tables and discoverability.
