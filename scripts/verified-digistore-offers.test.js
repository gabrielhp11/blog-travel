const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const cheerio = require('cheerio');
const offers = require('../content/verified-digistore-offers.json');

const catalog = vm.runInNewContext(fs.readFileSync('assets/js/articles.js', 'utf8') + '\nblogArticles');
for (const [slug, offer] of Object.entries(offers)) {
  test(`${slug} uses the promotional link copied from Digistore24`, () => {
    const url = new URL(offer.url);
    assert.equal(url.hash, '#aff=gabrielhenriquep123f97e');
    const file = `topics/wellness/nutrition/${slug}.html`;
    const article = catalog.find(item => item.reviewUrl === file);
    assert.ok(article);
    assert.equal(article.bookingUrl, offer.url);
    assert.equal(article.network, 'Digistore24');
    const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
    const links = $('a[rel~="sponsored"]').toArray().map(link => $(link).attr('href'));
    assert.ok(links.length >= 2);
    assert.ok(links.every(href => href === offer.url));
  });
}
