const {europe} = require('./market-availability');
const {topics, topicFor, topicLabel, topicIcon} = require('./regional-topics');
const origin = 'https://blog-travel-eight.vercel.app';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy = {
  en: {us:'Buying guides for the United States', europe:'Buying guides for Europe', br:'Buying guides for Brazil', international:'PokiSky buying guides', note:'Check the seller’s current terms for your address. Digital access and physical delivery can differ.', read:'Read guide', source:'Seller information', skip:'Skip to content', empty:'No guides with documented coverage for this location are available yet.', disclosure:'Editorial standards and affiliate disclosure', digital:'Digital access'},
  de: {us:'Kaufratgeber für die USA', europe:'Kaufratgeber für Europa', br:'Kaufratgeber für Brasilien', international:'PokiSky Kaufratgeber', note:'Prüfen Sie die aktuellen Bedingungen für Ihre Adresse. Digitaler Zugang und Warenversand können sich unterscheiden.', read:'Ratgeber lesen', source:'Anbieterinformationen', skip:'Zum Inhalt springen', empty:'Für diesen Standort liegen noch keine Ratgeber mit dokumentierter Verfügbarkeit vor.', disclosure:'Redaktionsstandards und Affiliate-Hinweis', digital:'Digitaler Zugang'},
  fr: {us:'Guides d’achat pour les États-Unis', europe:'Guides d’achat pour l’Europe', br:'Guides d’achat pour le Brésil', international:'Guides d’achat PokiSky', note:'Vérifiez les conditions actuelles pour votre adresse. L’accès numérique et la livraison peuvent varier.', read:'Lire le guide', source:'Informations du vendeur', skip:'Aller au contenu', empty:'Aucun guide avec une disponibilité documentée pour ce lieu pour le moment.', disclosure:'Charte éditoriale et affiliation', digital:'Accès numérique'},
  pt: {us:'Guias de compra para os EUA', europe:'Guias de compra para a Europa', br:'Guias de compra para o Brasil', international:'Guias de compra PokiSky', note:'Confira as condições atuais para seu endereço com o fornecedor.', read:'Ler guia', source:'Informações do fornecedor', skip:'Ir para o conteúdo', empty:'Ainda não há guias com cobertura documentada para esta localização.', disclosure:'Padrões editoriais e divulgação de afiliados', digital:'Acesso digital'}
};
const controls = {
  en:{search:'Search guides', placeholder:'Search by product or topic', clear:'Clear search', topics:'Browse by topic', all:'All topics', none:'No guides match your search.', guides:'guides', guide:'guide'},
  pt:{search:'Pesquisar guias', placeholder:'Busque por produto ou tema', clear:'Limpar busca', topics:'Explorar por tema', all:'Todos os temas', none:'Nenhum guia corresponde à busca.', guides:'guias', guide:'guia'},
  de:{search:'Ratgeber suchen', placeholder:'Produkt oder Thema suchen', clear:'Suche löschen', topics:'Nach Thema stöbern', all:'Alle Themen', none:'Keine passenden Ratgeber gefunden.', guides:'Ratgeber', guide:'Ratgeber'},
  fr:{search:'Rechercher des guides', placeholder:'Rechercher un produit ou un thème', clear:'Effacer la recherche', topics:'Explorer par thème', all:'Tous les thèmes', none:'Aucun guide ne correspond à la recherche.', guides:'guides', guide:'guide'}
};
function groupFor(country) {
  if (country === 'US') return 'us';
  if (country === 'BR') return 'br';
  if (europe.includes(country)) return 'europe';
  return 'international';
}
function languageFor(header, country) {
  if (country === 'BR') return 'pt';
  if (country === 'US') return 'en';
  const choices = String(header || '').split(',').map(part => {
    const [tag, q] = part.trim().split(';q=');
    return {lang:tag.toLowerCase().split('-')[0], q:q === undefined ? 1 : Number(q)};
  }).filter(x => x.q > 0 && ['en','de','fr','pt'].includes(x.lang)).sort((a,b) => b.q-a.q);
  return choices[0]?.lang || (['DE','AT'].includes(country) ? 'de' : country === 'FR' ? 'fr' : 'en');
}
function select(catalog, group, country) {
  if (group === 'international') return [];
  return catalog.filter(item => group === 'br' ? item.countries.includes('BR') :
    country ? item.countries.includes(country) :
      group === 'us' ? item.countries.includes('US') : item.countries.some(c => europe.includes(c)));
}
function render(catalog, group, {country, lang = 'en'} = {}) {
  const t = copy[lang] || copy.en;
  const items = select(catalog, group, country).sort((a,b) => Number(b.lang.startsWith(lang))-Number(a.lang.startsWith(lang)));
  const url = group === 'international' ? origin + '/' : origin + '/regions/' + group;
  const c = controls[lang] || controls.en;
  const groups = new Map();
  for (const item of items) {
    const key = topicFor(item.href);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  const keys = Object.keys(topics).filter(key => groups.has(key));
  const cards = item => {
    const key = topicFor(item.href);
    const searchable = [item.title, item.summary, item.href, item.lang, ...topics[key]].join(' ');
    const image = item.image ? `<div class="feature-image"><img src="${escape(item.image)}" alt="" loading="lazy" decoding="async"></div>` : '';
    const scope = item.scope || '';
    const source = item.source ? ` · <a href="${escape(item.source)}" rel="noreferrer">${escape(t.source)}</a>` : '';
    return `<article class="feature-guide" data-search="${escape(searchable)}" lang="${escape(item.lang)}">${image}<div class="feature-body"><p class="feature-topic">${escape(scope)} · ${escape(item.lang)}</p><h3><a href="${escape(item.href)}">${escape(item.title)}</a></h3><p>${escape(item.summary)}</p><p>${escape(t.note)}${source}</p><a class="feature-link" href="${escape(item.href)}">${escape(t.read)} →</a></div></article>`;
  };
  const nav = keys.map(key => `<a href="#topic-${key}" data-topic-link="${key}"><span class="supplement-topic-icon">${topicIcon(key)}</span><span>${escape(topicLabel(key, lang))}</span></a>`).join('\n');
  const sections = keys.map(key => `<section class="regional-group" data-topic="${key}" aria-labelledby="topic-${key}">
<div class="supplement-topic-heading"><h2 id="topic-${key}">${escape(topicLabel(key, lang))}</h2><a class="text-link" href="#regional-topics">${escape(c.all)} ↑</a></div>
<div class="featured-grid">${groups.get(key).map(cards).join('\n')}</div></section>`).join('\n');
  return `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(t[group])} | PokiSky</title><meta name="description" content="${escape(t[group] + '. ' + t.note)}">
<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(t[group])} | PokiSky"><meta property="og:description" content="${escape(t.note)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/assets/images/editorial/supplement-library-hero.png">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:t[group],url,inLanguage:lang}).replace(/</g,'\\u003c')}</script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/css/main.css"><link rel="stylesheet" href="/assets/css/supplement-home.css"><link rel="stylesheet" href="/assets/css/regional-home.css">
</head><body><a class="skip-link" href="#main">${escape(t.skip)}</a>
<header class="topbar"><div class="container nav"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">P</span><span>PokiSky</span></a></div></header>
<main id="main" class="container" style="padding-block:32px"><p class="supplement-kicker">PokiSky</p><h1>${escape(t[group])}</h1><p class="section-intro">${escape(t.note)}</p>
${items.length ? `<div class="regional-tools">
<form class="regional-search" role="search" hidden><label for="regional-query">${escape(c.search)}</label><div class="regional-search-row"><input id="regional-query" type="search" placeholder="${escape(c.placeholder)}" autocomplete="off"><button type="button" data-clear-search>${escape(c.clear)}</button></div></form>
<p class="regional-count" role="status" aria-live="polite" data-guide-count data-count-label="${escape(c.guides)}" data-count-singular="${escape(c.guide)}">${items.length} ${escape(items.length === 1 ? c.guide : c.guides)}</p></div>
<nav class="supplement-topics regional-topics" id="regional-topics" aria-label="${escape(c.topics)}"><h2>${escape(c.topics)}</h2><div class="supplement-topic-links">${nav}</div></nav>
<div data-regional-groups>${sections}</div><p data-search-empty hidden>${escape(c.none)}</p>` : `<p>${escape(t.empty)}</p>`}</main>
<footer class="footer"><div class="container footer-inner"><span>PokiSky</span><a href="/affiliate-disclosure">${escape(t.disclosure)}</a></div></footer>
<script defer src="/assets/js/regional-home.js"></script><script defer src="/assets/js/commerce-analytics.js"></script><script defer src="/_vercel/insights/script.js"></script></body></html>\n`;
}
module.exports = {groupFor, languageFor, select, render};
