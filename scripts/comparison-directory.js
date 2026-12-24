const fs = require('node:fs');
const posts = require('../content/supplement-comparisons.json');

function renderComparisonDirectory(articles, renderCard, esc) {
  const buckets = [
    ['us','United States context','The recorded offers concern the US. Confirm the current address, shipping and total.'],
    ['uk','UK & Ireland context','Check the country notes for each product. UK and Ireland terms can differ.'],
    ['de','Europe · Deutsch','Deutschsprachige Vergleiche. Lieferland und aktuelle Bedingungen beim Anbieter prüfen.'],
    ['mixed','Different markets','These products have different recorded markets. A shared delivery option is not established.']
  ];
  function bucket(article) {
    const post = posts.find(p => p.file === article.reviewUrl);
    if (!post) throw Error('Missing comparison record: ' + article.reviewUrl);
    const market = post.market;
    if (post.locale === 'de-DE') return 'de';
    if (/United States and United Kingdom|US only|US offer/i.test(market)) return 'mixed';
    if (/^United States/i.test(market)) return 'us';
    if (/^United Kingdom/i.test(market)) return 'uk';
    return 'mixed';
  }
  const grouped = new Map(buckets.map(([id]) => [id, []]));
  articles.forEach(a => grouped.get(bucket(a)).push(a));
  const navigation = '<nav class="comparison-market-nav" aria-label="Comparison markets">' + buckets.filter(([id]) => grouped.get(id).length).map(([id,label]) => '<a href="#market-' + id + '">' + esc(label) + ' ↓</a>').join('') + '</nav>';
  const sections = buckets.filter(([id]) => grouped.get(id).length).map(([id,label,intro]) => {
    const group = grouped.get(id);
    return '<section class="guide-group" id="market-' + id + '"' + (id === 'de' ? ' lang="de"' : '') + '><h2>' + esc(label) + '</h2><p class="section-intro">' + esc(intro) + '</p><div class="blog-grid">' + group.map(renderCard).join('\n') + '</div></section>';
  }).join('\n');
  return navigation + '\n' + sections;
}
module.exports = {renderComparisonDirectory};
