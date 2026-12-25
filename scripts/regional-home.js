const fs = require('node:fs');
const vm = require('node:vm');
const {records} = require('../lib/market-availability');
const {render} = require('../lib/regional-page');

const regions = ['br','us','europe'].map(slug => ({slug}));

function buildCatalog(articles) {
  const seen = new Set();
  const catalog = [];
  for (const a of articles) {
    if (a.hidden || !/^topics\/[a-z0-9/-]+\.html$/.test(a.reviewUrl || '')) continue;
    const slug = a.reviewUrl.split('/').pop().replace(/\.html$/, '');
    const record = records[slug];
    const brazil = a.locale === 'pt-BR' && /\bBrasil\b/i.test(a.market || '') && !/-vs-/.test(slug);
    if (!record && !brazil) continue;
    if (seen.has(slug)) throw new Error('Duplicate regional guide ' + slug);
    seen.add(slug);
    const image = a.imageUrl && /^assets\/images\/[a-zA-Z0-9/_.-]+$/.test(a.imageUrl) && fs.existsSync(a.imageUrl) ? '/' + a.imageUrl : '';
    catalog.push({
      href:'/' + a.reviewUrl.replace(/\.html$/, ''), title:a.title, summary:a.summary,
      lang:a.locale || 'en', image, countries:record?.countries || ['BR'],
      source:record?.source || '', scope:record?.scope || 'Mercado editorial brasileiro'
    });
  }
  for (const slug of Object.keys(records)) if (!seen.has(slug)) throw new Error('Missing published guide for ' + slug);
  return catalog;
}

function build() {
  const articles = vm.runInNewContext(fs.readFileSync('assets/js/articles.js', 'utf8') + '\nblogArticles');
  const catalog = buildCatalog(articles);
  fs.mkdirSync('regions', {recursive:true});
  fs.writeFileSync('lib/regional-catalog.json', JSON.stringify(catalog, null, 2) + '\n');
  for (const {slug} of regions) fs.writeFileSync('regions/' + slug + '.html', render(catalog, slug, {lang:slug === 'br' ? 'pt' : 'en'}));
  fs.writeFileSync('regions/international.html', render(catalog, 'international'));
}

if (require.main === module) build();
module.exports = {regions, buildCatalog, build};
