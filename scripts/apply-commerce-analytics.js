const fs=require('node:fs');
const {guides,hubs,planningPages}=require('./site-data');
const marker='<!-- pokisky-commerce-analytics -->';
const snippet=marker+'\n<script defer src="/assets/js/commerce-analytics.js"></script>\n<script defer src="/_vercel/insights/script.js"></script>\n';
const files=['index.html','affiliate-disclosure.html',...hubs.map(h=>h.file),...planningPages.map(p=>p.file),...guides.map(g=>g.reviewUrl)];
for(const file of new Set(files)){
 let html=fs.readFileSync(file,'utf8').replace(/<!-- pokisky-commerce-analytics -->\s*<script\b[^>]*src="\/assets\/js\/commerce-analytics\.js"[^>]*><\/script>\s*<script\b[^>]*src="\/_vercel\/insights\/script\.js"[^>]*><\/script>\s*/g,'');
 if(!html.includes('<!-- pokisky-affiliate-tracking:start -->'))throw Error('Missing tracking block: '+file);
 html=html.replace('<!-- pokisky-affiliate-tracking:start -->',snippet+'<!-- pokisky-affiliate-tracking:start -->');
 fs.writeFileSync(file,html);
}
console.log('Applied commerce analytics to '+new Set(files).size+' public pages.');
