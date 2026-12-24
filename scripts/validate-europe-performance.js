const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const vm = require('node:vm');
const cheerio = require('cheerio');
const {guides, hubs, guidesFor, isEuropeanGuide, isUkIrelandGuide, localeOf, planningPages} = require('./site-data');
const manifest = JSON.parse(fs.readFileSync('assets/fonts/manifest.json'));
for (const face of manifest) {
  const data = fs.readFileSync('assets/fonts/' + face.file);
  assert.equal(data.subarray(0, 4).toString(), 'wOF2');
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'), face.sha256);
}
for (const file of ['index.html', 'affiliate-disclosure.html', ...hubs.map(h=>h.file), ...planningPages.map(page=>page.file), ...guides.map(g=>g.reviewUrl)]) {
  const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
  assert.equal($('link[href*="fonts.googleapis.com"],link[href*="fonts.gstatic.com"]').length, 0, file);
  assert.equal($('link[href^="/assets/css/fonts.css"]').length, 1, file);
  const preload = $('link[as="font"]');
  assert.equal(preload.length, 1, file);
  assert.ok(fs.existsSync(preload.attr('href').slice(1)), file);
  assert.ok(preload.is('[crossorigin]'), file);
}
// Exercise the actual filter script against generated cards, including markets
// such as "English-speaking European audience" that the previous exact check missed.
const home = cheerio.load(fs.readFileSync('index.html','utf8'));
const cards = home('#blog-grid .blog-post').toArray().map(element => ({dataset: {...home(element).data()}, hidden: false, textContent: home(element).text()}));
// Browser dataset values are strings; cheerio converts booleans automatically.
cards.forEach(card => Object.keys(card.dataset).forEach(key => card.dataset[key] = String(card.dataset[key])));
const handlers = {};
const buttons = ['all','sleep','gut-health','brain-health','nutrition','joint-health','collagen'].map(filter=>({dataset:{filter},classList:{toggle(){}},setAttribute(){},addEventListener(name, callback){handlers[filter]=callback;}}));
const count = {textContent:''};
const searchHandlers={}, languageHandlers={}, resetHandlers={};
const search={value:'',addEventListener(n,fn){searchHandlers[n]=fn;},focus(){}};
const language={value:'all',addEventListener(n,fn){languageHandlers[n]=fn;}};
const reset={addEventListener(n,fn){resetHandlers[n]=fn;}};
const empty={hidden:true};
vm.runInNewContext(fs.readFileSync('assets/js/main.js','utf8'), {document:{
  addEventListener(name, callback){callback();},
  getElementById(id){return id === 'blog-grid' ? {querySelectorAll(){return cards;}} : id === 'guide-count' ? count : id === 'guide-search' ? search : id === 'guide-language' ? language : id === 'catalog-reset' ? reset : id === 'catalog-empty' ? empty : null;},
  querySelectorAll(){return buttons;},querySelector(){return {hidden:true};}
}});

const wellness = guides.filter(g => g.topic === 'wellness');
assert.equal(cards.length, wellness.length);
assert.ok(cards.every(card => card.dataset.topic === 'wellness' && card.dataset.wellnessTopic));
const topics = ['sleep','gut-health','brain-health','nutrition','joint-health','collagen'];
for (const topic of topics) {
  handlers[topic]();
  assert.ok(cards.some(card => !card.hidden), topic);
  assert.ok(cards.every(card => card.hidden || card.dataset.wellnessTopic === topic), topic);
}
handlers.all();
assert.equal(cards.filter(card=>!card.hidden).length, wellness.length);
language.value='fr'; languageHandlers.change();
assert.equal(cards.filter(card=>!card.hidden).length, wellness.filter(g=>localeOf(g).startsWith('fr')).length);
resetHandlers.click();
search.value='moringa'; searchHandlers.input();
assert.ok(cards.some(card=>!card.hidden));
assert.ok(cards.filter(card=>!card.hidden).every(card=>/moringa/i.test(card.textContent)));
resetHandlers.click();
console.log('Supplement home filters, topic membership, language and search verified.');
