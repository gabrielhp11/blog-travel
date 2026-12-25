const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {groupFor, languageFor, select, render} = require('../lib/regional-page');
const {records} = require('../lib/market-availability');
const catalog = require('../lib/regional-catalog.json');
const home = require('../api/home');
const {topicFor, topicLabel} = require('../lib/regional-topics');
const {matchesQuery} = require('../assets/js/regional-home');
const cheerio = require('cheerio');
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

test('topics follow Wellness assignments and regional pages have searchable sections', () => {
  assert.equal(topicFor('/topics/wellness/nutrition/curcumitol-q'), 'joint-health');
  assert.equal(topicFor('/topics/wellness/nutrition/elixolve-sleep-strips'), 'sleep');
  assert.equal(topicLabel('gut-health', 'pt'), 'Digestão');
  for (const group of ['br','us','europe']) {
    const $ = cheerio.load(render(catalog, group, {lang:'pt'}));
    const links = $('[data-topic-link]');
    assert.ok(links.length > 0);
    links.each((i, link) => assert.equal($($(link).attr('href')).length, 1));
    assert.equal($('[data-search]').length, select(catalog, group).length);
    assert.equal($('.regional-search input[type="search"]').length, 1);
  }
});

test('search matches all words without case or accent sensitivity', () => {
  assert.ok(matchesQuery('Saúde feminina · Nutrição', 'saude nutricao'));
  assert.ok(matchesQuery('Advanced Joint Support', 'joint advanced'));
  assert.ok(!matchesQuery('Advanced Joint Support', 'joint sleep'));
  assert.ok(matchesQuery('Any guide', '  '));
});

test('browser search hides empty groups and restores them on clear', () => {
  const vm = require('node:vm');
  const element = (dataset = {}) => ({
    dataset, hidden:false, listeners:{},
    addEventListener(type, fn) { this.listeners[type] = fn; },
    focus() { this.focused = true; }
  });
  const sleep = element({search:'Sleep strips'});
  const nutrition = element({search:'Nutrition formula'});
  const group = (key, cards) => Object.assign(element({topic:key}), {querySelectorAll:() => cards});
  const groups = [group('sleep',[sleep]), group('nutrition',[nutrition])];
  const links = [element({topicLink:'sleep'}), element({topicLink:'nutrition'})];
  const input = Object.assign(element(), {value:''});
  const clear = element();
  const form = Object.assign(element(), {hidden:true, querySelector:() => clear});
  const count = element({countLabel:'guides',countSingular:'guide'});
  const empty = element();
  const document = {
    readyState:'complete',
    querySelectorAll:selector => selector.includes('data-regional-groups') ? groups : links,
    querySelector:selector => ({'.regional-search':form,'[data-guide-count]':count,'[data-search-empty]':empty})[selector],
    getElementById:() => input
  };
  vm.runInNewContext(fs.readFileSync('assets/js/regional-home.js','utf8'), {document});
  assert.equal(form.hidden, false);
  input.value = 'sleep';
  input.listeners.input();
  assert.equal(groups[1].hidden, true);
  assert.equal(links[1].hidden, true);
  assert.equal(count.textContent, '1 guide');
  input.value = 'absent';
  input.listeners.input();
  assert.equal(empty.hidden, false);
  clear.listeners.click();
  assert.equal(groups[1].hidden, false);
  assert.equal(empty.hidden, true);
  assert.equal(input.focused, true);
});
