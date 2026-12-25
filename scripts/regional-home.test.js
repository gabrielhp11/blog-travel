const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {regions, selectGuides, page} = require('./regional-home');

const articles = vm.runInNewContext(fs.readFileSync('assets/js/articles.js', 'utf8') + '\nblogArticles');
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));

test('home redirects are temporary, country-specific, and leave other paths alone', () => {
  for (const region of regions) {
    const rule = config.redirects.find(r => r.source === '/' && r.has?.some(h => h.type === 'header' && h.key === 'x-vercel-ip-country' && h.value === region.code));
    assert.ok(rule, region.code);
    assert.equal(rule.destination, '/regions/' + region.slug);
    assert.equal(rule.permanent, false);
  }
  assert.ok(config.rewrites.some(r => r.source === '/' && r.destination === '/regions/international'));
});

test('regional pages contain only matching market and language guides', () => {
  for (const region of regions) {
    const selected = selectGuides(articles, region);
    assert.ok(selected.length, region.code + ' needs guides');
    const html = page(region, articles);
    assert.equal(fs.readFileSync('regions/' + region.slug + '.html', 'utf8'), html, 'Regenerate ' + region.slug);
    assert.ok(html.includes('<html lang="' + region.lang + '">'));
    for (const article of selected) {
      assert.ok(region.match.test(article.market));
      assert.ok(article.locale === region.lang || (article.locale === 'en' && region.lang.startsWith('en-')));
      assert.ok(fs.existsSync(article.reviewUrl), article.reviewUrl);
      const image = html.includes('src="/' + article.imageUrl + '"');
      if (image) assert.ok(fs.existsSync(article.imageUrl), article.imageUrl);
    }
  }
});

test('unknown markets never receive a product selection', () => {
  const html = page(null, articles);
  assert.ok(!html.includes('class="feature-guide"'));
  assert.equal(fs.readFileSync('regions/international.html', 'utf8'), html);
  const unknown = [{locale:'en-US', market:'Brazil rejected; United States buying context', reviewUrl:'topics/wellness/test.html'}];
  assert.equal(selectGuides(unknown, regions[0]).length, 0);
});
