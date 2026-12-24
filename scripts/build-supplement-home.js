const fs = require('node:fs');
const cheerio = require('cheerio');
const {guides, cleanPath, escapeHtml: esc} = require('./site-data');

const featured = [
  {id: 10021, name: 'Elixolve Sleep Strips', topic: 'Sleep & rest', note: 'Explore the strip format, ingredients and US pack costs.'},
  {id: 10993, name: 'Villora', topic: 'Digestion', note: 'Review the blend, label details and bundle terms.'},
  {id: 13, name: 'Advanced Collagen Plus', topic: 'Collagen', note: 'Compare the listed sources, allergen checks and purchase terms.'},
  {id: 78, name: 'EZNaturals Moringa', topic: 'Nutrition', note: 'Compare powder and extract information before choosing.'}
];

const cards = featured.map((entry, index) => {
  const guide = guides.find(g => String(g.id) === String(entry.id));
  if (!guide || guide.topic !== 'wellness' || !guide.imageUrl || (guide.imageType && guide.imageType !== 'official')) throw Error('Invalid featured supplement ' + entry.id);
  const page = cheerio.load(fs.readFileSync(guide.reviewUrl, 'utf8'));
  const image = '/' + guide.imageUrl.replace(/^\//, '');
  const source = page('img').filter((i, el) => page(el).attr('src') === image || page(el).attr('src') === guide.imageUrl).first();
  const width = Number(source.attr('width')) || 800;
  const height = Number(source.attr('height')) || 800;
  return `<article class="feature-guide" lang="en">
    <a class="feature-image" href="${cleanPath(guide.reviewUrl)}" tabindex="-1" aria-hidden="true"><img src="${esc(image)}" alt="" width="${width}" height="${height}" loading="lazy" decoding="async"></a>
    <div class="feature-body"><p class="feature-topic">${esc(entry.topic)}</p><h3><a href="${cleanPath(guide.reviewUrl)}">${esc(entry.name)}</a></h3><p>${esc(entry.note)}</p>
    <a class="feature-link" href="${cleanPath(guide.reviewUrl)}">Read buying guide <span aria-hidden="true">→</span><span class="visually-hidden"> for ${esc(entry.name)}</span></a></div></article>`;
}).join('\n');

const topics = [
  ['Sleep', 'sleep', 'moon'], ['Digestion', 'gut-health', 'leaf'],
  ['Brain', 'brain-health', 'brain'], ['Nutrition', 'nutrition', 'sun'],
  ['Joint care', 'joint-health', 'joint'], ['Collagen', 'collagen', 'spark']
];
const icons = {
  moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z"/>',
  leaf: '<path d="M20 4C11 4 5 7 5 14a5 5 0 0 0 5 5c7 0 10-6 10-15ZM4 21l11-11"/>',
  brain: '<path d="M12 5c-3-4-7-1-7 2-3 1-3 5-1 7-1 4 3 7 6 5l2-2V5Zm0 0c3-4 7-1 7 2 3 1 3 5 1 7 1 4-3 7-6 5l-2-2M7 8l2 2m8-2-2 2M6 15l3-1m9 1-3-1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  joint: '<path d="m8 14 7-7a3 3 0 1 1 4 4l-7 7a3 3 0 1 1-4-4Zm-3-6 3-3m9 14 3-3"/>',
  spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>'
};
const links = topics.map(([name, id, icon]) => `<a class="topic-tile" href="/guides/wellness#${id}"><span class="topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg></span><strong>${name}</strong><span class="topic-arrow" aria-hidden="true">↗</span></a>`).join('\n');

function buildSupplementHome(html) {
  const block = `<section class="supplement-hero"><div class="container supplement-hero-grid">
    <div class="supplement-hero-copy"><p class="supplement-kicker"><span></span> POKISKY SUPPLEMENT EDIT</p>
    <h1>Find your <em>supplement guide.</em></h1>
    <p class="supplement-lead">Explore ingredients, formats and buying terms in clear, source-based guides. Find the details that matter before you choose.</p>
    <div class="supplement-actions"><a class="btn btn-primary" href="#supplement-guides">Explore supplement guides <span aria-hidden="true">→</span></a><a class="supplement-secondary" href="/guides/supplement-comparisons">Compare labels <span aria-hidden="true">↗</span></a></div>
    <p class="supplement-trust"><span aria-hidden="true">✓</span> Seller details clearly attributed · Affiliate links disclosed</p></div>
    <figure class="supplement-hero-visual"><img src="/assets/images/editorial/supplement-library-hero.png" alt="Editorial still life with a blank label sheet, notebook and measuring scoop" width="1248" height="832" loading="eager" fetchpriority="high" decoding="async"><figcaption>Editorial illustration <span aria-hidden="true">/</span> PokiSky</figcaption></figure>
    </div></section>
    <section class="supplement-topics-home container" aria-labelledby="browse-topics"><div class="home-section-heading"><div><p class="supplement-kicker">Browse by interest</p><h2 id="browse-topics">Find your topic</h2></div><a class="supplement-secondary" href="/guides/wellness">All supplement topics ↗</a></div><nav class="topic-tiles" aria-label="Supplement topics">${links}</nav></section>
    <section class="featured-supplements" id="supplement-guides"><div class="container"><div class="home-section-heading"><div><p class="supplement-kicker">Selected reading</p><h2>Explore supplement guides</h2><p>Start with a product’s label and purchase details.</p></div><a class="supplement-secondary" href="/guides/supplement-library">Visit the library ↗</a></div><div class="featured-grid">${cards}</div></div></section>`;
  const start = '<!-- supplement-home:start -->';
  const end = '<!-- supplement-home:end -->';
  if (!html.includes(start) || !html.includes(end)) throw Error('Missing supplement home markers');
  return html.slice(0, html.indexOf(start) + start.length) + '\n' + block + '\n' + html.slice(html.indexOf(end));
}
module.exports = {buildSupplementHome};
