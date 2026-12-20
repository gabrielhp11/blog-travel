const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => {
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, value);
};
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const site = 'https://blog-travel-eight.vercel.app';
const batch = read('content/digistore-supplements-20261105.json');
const editorial = read('content/supplement-v2-editorial.json');
const assets = read('docs/digistore-2026-11-05/downloaded-assets.json');
const catalogFile = 'assets/js/articles.js';
let catalog = fs.readFileSync(catalogFile, 'utf8').replace(/[\r\n]*\/\/ supplement-v2:start[\s\S]*?\/\/ supplement-v2:end[\r\n]*/g, '\n');
const existing = vm.runInNewContext(catalog + '\nblogArticles');
const redirects = read('vercel.json');
const openings = read('content/product-openings.json');
const entries = [];
const date = '2026-12-20';
const publicPath = file => '/' + file.replace(/\.html$/, '');
const svgFrame = (title, subtitle, body, accent) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 360" width="800" height="360" role="img" aria-label="${esc(title)}">
<rect width="800" height="360" rx="24" fill="#f3f7f5"/><rect x="26" y="26" width="6" height="308" rx="3" fill="${accent}"/>
<g font-family="system-ui, sans-serif" fill="#19352e"><text x="54" y="66" font-size="23" font-weight="700">${esc(title)}</text>
<text x="54" y="96" font-size="15" fill="#456158">${esc(subtitle)}</text>${body}</g></svg>\n`;
const entriesBySlug = Object.fromEntries(batch.products.map(p => [p.slug, p]));
for (const [slug, e] of Object.entries(editorial)) {
  const p = entriesBySlug[slug];
  if (!p) throw Error('Unknown product ' + slug);
  const original = `topics/wellness/${p.subtopic}/${slug}.html`;
  const old = existing.find(a => a.reviewUrl === original);
  if (!old) throw Error('Missing original ' + original);
  const file = original.replace(/\.html$/, '-v2.html');
  openings[file] = {description:p.intro + ' This guide examines the recorded supplier information and highlights what to confirm before ordering.', modified:date};
  const url = publicPath(file);
  const hero = assets.find(a => a.slug === p.assetKey && a.position === 1);
  if (!hero || !fs.existsSync(hero.path.slice(1))) throw Error('Missing hero ' + slug);
  const accent = p.palette[0];
  const art = `/assets/images/supplement-v2/${slug}`;
  const rowCount = Math.min(p.labelRows.length, 5);
  const diagram = p.labelRows.slice(0, rowCount).map(([label, detail], i) => {
    const y = 126 + i * 40;
    const short = label.length > 45 ? label.slice(0, 42) + '…' : label;
    const status = /not verified/i.test(detail) ? 'Named only' : /blend/i.test(label) ? 'Combined' : /named|organisms|components/i.test(label) ? 'Listed group' : 'Listed';
    return `<rect x="54" y="${y}" width="688" height="34" rx="7" fill="white"/><text x="66" y="${y+23}" font-size="16">${esc(short)}</text><text x="718" y="${y+23}" text-anchor="end" font-size="14" fill="${accent}">${status}</text>`;
  }).join('');
  write(art.slice(1) + '-label.svg', svgFrame(p.name + ' · label reading', 'Selected entries from the recorded supplier material', diagram, accent));
  const packs = p.packs;
  const packRows = packs.map(([name, price], i) => {
    const y = 126 + i * 65;
    const amounts = price.match(/\$[\d,]+/g);
    const value = amounts ? amounts.join(' / ') : 'Quote required';
    return `<rect x="54" y="${y}" width="688" height="52" rx="9" fill="white"/><rect x="66" y="${y+12}" width="${22+i*17}" height="28" rx="5" fill="${accent}"/><text x="134" y="${y+33}" font-size="17" font-weight="600">${esc(name)}</text><text x="718" y="${y+33}" text-anchor="end" font-size="16">${esc(value)}</text>`;
  }).join('');
  write(art.slice(1) + '-packs.svg', svgFrame(p.name + ' · order sizes', 'Recorded seller cards · product prices only, where available', packRows, accent));
  const title = `${p.name}: Label, Costs and Buying Questions | V2`;
  const description = `${p.name} V2 examines ${e.focus.toLowerCase()}. Compare the recorded label, purchase terms and questions to ask before ordering.`;
  const figure = (src, alt, caption, heroImage = false) => `<figure class="${heroImage?'hero-art product-card':'detail-art'}"><img src="${esc(src)}" alt="${esc(alt)}" ${heroImage?`width="${hero.width}" height="${hero.height}" loading="eager" fetchpriority="high"`:'width="800" height="360" loading="lazy"'}><figcaption>${esc(caption)}</figcaption></figure>`;
  const table = (rows, headings) => `<div class="table-wrap"><table><thead><tr>${headings.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const offer = esc(p.offer);
  write(file, `<!doctype html>
<html lang="en-US"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | PokiSky</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow"><meta name="dateModified" content="${date}">
<link rel="canonical" href="${site+url}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${site+url}"><meta property="og:image" content="${site+hero.path}"><meta property="og:image:alt" content="${esc(p.name)} supplier artwork">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/css/supplement-v2.css">
</head>
<body style="--accent:${accent}"><a class="skip" href="#main">Skip to article</a>
<header><div class="shell nav"><a class="brand" href="/">PokiSky</a><nav aria-label="Main navigation"><a href="/guides/wellness">Wellness</a><a href="${publicPath(original)}">Original guide</a></nav></div></header>
<main id="main"><div class="shell"><nav class="breadcrumb crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides/wellness">Wellness</a> / ${esc(p.name)} V2</nav>
<section class="hero hero-grid"><div class="hero-copy"><p class="eyebrow">PokiSky · Buyer guide V2</p><h1>${esc(p.name)}: label, costs and buying questions</h1><p class="lead">${esc(openings[file].description)}</p>
<div class="actions"><a class="button" href="${offer}" target="_blank" rel="sponsored nofollow noopener noreferrer">View supplier offer ↗</a><a href="${publicPath(original)}">Read the original guide</a></div>
<p class="disclosure">PokiSky may earn a commission from the offer link. We have not tested this product. <a href="/affiliate-disclosure">Editorial disclosure</a>.</p></div>
${figure(hero.path,p.name + ' supplier product artwork','Supplier product artwork. PokiSky has not tested the product.',true)}</section>
<nav class="toc" aria-label="On this page"><a href="#label">Label</a><a href="#costs">Costs</a><a href="#suitability">Suitability</a><a href="#sources">Sources</a></nav>
<article class="reading"><section id="label"><p class="eyebrow">01 · Label</p><h2>Read the formula</h2><p>${esc(e.analysis)}</p>
${figure(art+'-label.svg',p.name + ' selected label entries and their disclosure type','Editorial illustration of selected recorded entries. See the table for details.')}
${table(p.labelRows,['Recorded entry','Supplier detail'])}<p>${esc(p.labelNote)}</p></section>
<section id="costs"><p class="eyebrow">02 · Purchase</p><h2>Compare the full order</h2><p>${esc(e.cost)}</p>
${figure(art+'-packs.svg',p.name + ' recorded bundle sizes and displayed prices','Editorial illustration of recorded bundle cards. Checkout terms may differ.')}
${table(p.packs,['Package','Recorded price','Additional detail'])}<p>${esc(p.costNote)}</p>
<h3>Delivery and returns</h3><p>${esc(p.delivery)}</p><p>${esc(p.returns)}</p></section>
<section id="suitability"><p class="eyebrow">03 · Decision</p><h2>Questions to resolve first</h2><p>${esc(e.decision)}</p>
<div class="callout"><h3>Limits of this guide</h3><p>${esc(p.limitText)}</p></div>
${p.questions.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>
<section id="sources"><p class="eyebrow">04 · References</p><h2>Sources and editorial method</h2><p>The supplier material was recorded on 5 November 2026. Prices, packaging and terms may have changed. This V2 reorganises those records and does not establish independent clinical effectiveness.</p>
<ul>${p.sources.map(([label,href])=>`<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`).join('')}<li><a href="https://ods.od.nih.gov/HealthInformation/ODS_Frequently_Asked_Questions/" target="_blank" rel="noopener noreferrer">NIH Office of Dietary Supplements: consumer FAQ</a></li></ul>
<p>Written by PokiSky. V2 published 20 December 2026. <a href="${publicPath(original)}">Original article</a>.</p></section></article>
<div class="end"><h2>Check the current offer</h2><p>Confirm the label, total price and return terms with the supplier.</p><a class="button" href="${offer}" target="_blank" rel="sponsored nofollow noopener noreferrer">View supplier offer ↗</a></div></div></main>
<footer><div class="shell">PokiSky · Source-based buying guides · <a href="/affiliate-disclosure">Disclosure</a></div></footer></body></html>\n`);
  entries.push({...old, id: old.id + '-v2', title, summary:description, reviewUrl:file, bookingUrl:p.offer, publishedAt:date, featured:false});
  for (const alias of ['/' + slug + '-v2', '/' + slug + '-v2.html']) {
    if (!redirects.redirects.some(r=>r.source===alias)) redirects.redirects.push({source:alias,destination:url,permanent:true});
  }
}
const block = '\n// supplement-v2:start\n' + entries.map(e=>JSON.stringify(e,null,2)+',').join('\n') + '\n// supplement-v2:end\n';
catalog = catalog.replace(/const blogArticles = \[\s*/, 'const blogArticles = [' + block);
write(catalogFile, catalog);
write('content/product-openings.json', JSON.stringify(openings,null,2)+'\n');
write('vercel.json', JSON.stringify(redirects,null,2)+'\n');
console.log('Generated ' + entries.length + ' supplement V2 guides.');
