const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const origin = 'https://blog-travel-eight.vercel.app';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Market notes describe editorial scope. Checkout eligibility remains with the seller.
// Require an explicit country in the note; language alone never establishes availability.
const regions = [
  {code:'US', slug:'us', lang:'en-US', match:/\bUnited States\b|\bUS\b/i, exclude:/Brazil rejected|US only;.*(?:UK|Ireland)|\b(?:versus|vs\.)/i,
    name:'United States', heading:'Buying guides for the United States', intro:'Explore guides with a United States buying context. Confirm the current offer and delivery for your address with the seller.', read:'Read guide', skip:'Skip to content', note:'Market context only. Prices, shipping and eligibility must be confirmed with the seller.', home:'Home', disclosure:'Editorial standards and affiliate disclosure'},
  {code:'GB', slug:'uk', lang:'en-GB', match:/\bUnited Kingdom\b|\bUK\b/i, exclude:/\b(?:US|United States)\b|\bvs\./i,
    name:'United Kingdom', heading:'Buying guides for the United Kingdom', intro:'Explore guides written for a UK buying context. Check current prices and delivery with the seller.', read:'Read guide', skip:'Skip to content', note:'Market context only. Confirm the final terms for your address with the seller.', home:'Home', disclosure:'Editorial standards and affiliate disclosure'},
  {code:'DE', slug:'de', lang:'de-DE', match:/\bGermany\b|\bDeutschland\b|German-speaking Europe/i, exclude:/\bvs\./i,
    name:'Deutschland', heading:'Kaufratgeber für Deutschland', intro:'Entdecken Sie deutschsprachige Ratgeber mit Bezug zum deutschen Markt. Prüfen Sie Preise und Lieferbedingungen beim Anbieter.', read:'Ratgeber lesen', skip:'Zum Inhalt springen', note:'Die Marktzuordnung ist keine Lieferzusage. Bitte prüfen Sie die Bedingungen beim Anbieter.', home:'Startseite', disclosure:'Redaktionsstandards und Affiliate-Hinweis'},
  {code:'BR', slug:'br', lang:'pt-BR', match:/\bBrasil\b/i, exclude:/\bvs\./i,
    name:'Brasil', heading:'Guias de compra para o Brasil', intro:'Explore guias voltados ao mercado brasileiro. Confira as condições atuais de acesso, pagamento ou entrega com o fornecedor.', read:'Ler guia', skip:'Ir para o conteúdo', note:'O contexto de mercado não garante disponibilidade. Confirme as condições com o fornecedor.', home:'Início', disclosure:'Padrões editoriais e divulgação de afiliados'},
  {code:'FR', slug:'fr', lang:'fr-FR', match:/\bFrance\b/i, exclude:/\bvs\./i,
    name:'France', heading:'Guides d’achat pour la France', intro:'Découvrez les guides destinés au marché français. Vérifiez les prix et les conditions de livraison auprès du vendeur.', read:'Lire le guide', skip:'Aller au contenu', note:'Le contexte du marché ne garantit pas la disponibilité. Vérifiez les conditions auprès du vendeur.', home:'Accueil', disclosure:'Charte éditoriale et affiliation'}
];

function selectGuides(articles, region) {
  return articles.filter(a => !a.hidden && (a.locale === region.lang || (a.locale === 'en' && region.lang.startsWith('en-'))) &&
    typeof a.market === 'string' && region.match.test(a.market) &&
    !region.exclude.test(a.market) && !/-vs-/.test(a.reviewUrl || '') &&
    typeof a.reviewUrl === 'string' && /^topics\/[a-z0-9/-]+\.html$/.test(a.reviewUrl));
}

function page(region, articles) {
  const url = region ? origin + '/regions/' + region.slug : origin + '/';
  const title = region ? region.heading : 'PokiSky buying guides';
  const description = region ? region.intro : 'Explore PokiSky buying guides. Regional guides appear automatically when your country is supported.';
  const cards = region ? selectGuides(articles, region).map(a => {
    const href = '/' + a.reviewUrl.replace(/\.html$/, '');
    const image = a.imageUrl && /^assets\/images\/[a-zA-Z0-9/_.-]+$/.test(a.imageUrl) && fs.existsSync(a.imageUrl) ?
      `<div class="feature-image"><img src="/${escape(a.imageUrl)}" alt="" loading="lazy" decoding="async"></div>` : '';
    return `<article class="feature-guide">${image}<div class="feature-body"><h2><a href="${href}">${escape(a.title)}</a></h2><p>${escape(a.summary)}</p><a class="feature-link" href="${href}">${escape(region.read)} <span aria-hidden="true">→</span></a></div></article>`;
  }).join('\n') : '';
  return `<!doctype html>
<html lang="${region?.lang || 'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | PokiSky</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}"><meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)} | PokiSky"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/assets/images/editorial/supplement-library-hero.png">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:title,url,inLanguage:region?.lang || 'en'}).replace(/</g, '\\u003c')}</script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/css/main.css"><link rel="stylesheet" href="/assets/css/supplement-home.css">
</head><body>
<a class="skip-link" href="#main">${escape(region?.skip || 'Skip to content')}</a>
<header class="topbar"><div class="container nav"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">P</span><span>PokiSky</span></a></div></header>
<main id="main" class="container" style="padding-block:32px">
<p class="supplement-kicker">PokiSky</p><h1>${escape(title)}</h1><p class="section-intro">${escape(description)}</p>
${region ? `<p>${escape(region.note)}</p><div class="featured-grid" style="margin-top:24px">${cards || '<p>No guides are currently available for this market.</p>'}</div>` : '<p>We could not identify a supported regional collection for this visit.</p>'}
</main>
<footer class="footer"><div class="container footer-inner"><span>PokiSky</span><a href="/affiliate-disclosure">${escape(region?.disclosure || 'Editorial standards and affiliate disclosure')}</a></div></footer>
<script defer src="/assets/js/commerce-analytics.js"></script><script defer src="/_vercel/insights/script.js"></script>
</body></html>\n`;
}

function build() {
  const articles = vm.runInNewContext(fs.readFileSync('assets/js/articles.js', 'utf8') + '\nblogArticles');
  fs.mkdirSync('regions', {recursive:true});
  for (const region of regions) fs.writeFileSync(path.join('regions', region.slug + '.html'), page(region, articles));
  fs.writeFileSync('regions/international.html', page(null, articles));
}

if (require.main === module) build();
module.exports = {regions, selectGuides, page, build};
