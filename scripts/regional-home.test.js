const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {groupFor, languageFor, select, render} = require('../lib/regional-page');
const {records} = require('../lib/market-availability');
const catalog = require('../lib/regional-catalog.json');
const home = require('../api/home');
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));

test('Europe uses one group, with separate US and Brazil markets', () => {
  for (const c of ['GB','IE','DE','FR','ES','PT','CH','NO','PL']) assert.equal(groupFor(c), 'europe');
  assert.equal(groupFor('US'), 'us');
  assert.equal(groupFor('BR'), 'br');
  assert.equal(groupFor(''), 'international');
  assert.ok(config.rewrites.some(r => r.source === '/' && r.destination === '/api/home'));
  for (const slug of ['uk','de','fr']) assert.ok(config.redirects.some(r => r.source === '/regions/' + slug && r.destination === '/regions/europe'));
});

test('cross-market offers use documented destinations only', () => {
  const us = select(catalog, 'us', 'US');
  const gb = select(catalog, 'europe', 'GB');
  const de = select(catalog, 'europe', 'DE');
  const has = (list, slug) => list.some(x => x.href.endsWith('/' + slug));
  assert.ok(has(us, 'advanced-joint-support') && has(gb, 'advanced-joint-support'));
  assert.ok(!has(de, 'advanced-joint-support'));
  assert.ok(has(de, 'herosana-caliber') && !has(us, 'herosana-caliber'));
  assert.ok(has(us, 'selfplus-age-plus') && !has(gb, 'selfplus-age-plus'));
  assert.ok(has(us, 'nervogen-pro-v2') && has(gb, 'nervogen-pro-v2'));
  for (const item of catalog.filter(x => !x.countries.includes('BR'))) {
    const slug = item.href.split('/').pop();
    assert.ok(records[slug] && item.source.startsWith('https://'), slug);
  }
});

test('language preferences and missing coverage are handled', () => {
  assert.equal(languageFor('fr-FR,fr;q=0.9,en;q=0.8', 'BE'), 'fr');
  assert.equal(languageFor('de-DE,de;q=0.9,en;q=0.8', 'DE'), 'de');
  assert.equal(languageFor('fr-FR', 'US'), 'en');
  assert.deepEqual(select(catalog, 'international', ''), []);
  assert.equal(fs.readFileSync('regions/europe.html','utf8'), render(catalog, 'europe'));
});

test('home responses are country-specific and never cached', () => {
  function request(country, lang) {
    const headers = {};
    let body;
    home({method:'GET',headers:{'x-vercel-ip-country':country,'accept-language':lang}}, {
      setHeader:(k,v) => {headers[k] = v;}, end:v => {body = v;}
    });
    return {headers, body};
  }
  const us = request('US','en');
  const de = request('DE','de');
  assert.equal(us.headers['Cache-Control'], 'private, no-store');
  assert.match(us.body, /selfplus-age-plus/);
  assert.doesNotMatch(de.body, /selfplus-age-plus/);
  assert.match(de.body, /Kaufratgeber für Europa/);
});
