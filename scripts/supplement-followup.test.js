const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const cheerio=require('cheerio');

test('seller clicks record public guide and placement without checkout URLs',()=>{
 let listener;const events=[];
 const window={va:(type,data)=>events.push({type,data})};
 vm.runInNewContext(fs.readFileSync('assets/js/commerce-analytics.js','utf8'),{window,location:{pathname:'/topics/wellness/longevity/collagen'},document:{addEventListener:(type,fn)=>{assert.equal(type,'click');listener=fn;}}});
 const link={getAttribute:name=>name==='href'?'https://seller.example/order?private=1':'sponsored',matches:()=>true,closest:selector=>selector==='.hero'?{}:null};
 listener({target:{closest:()=>link}});
 assert.equal(events.length,1);
 assert.equal(events[0].type,'event');
 assert.equal(events[0].data.name,'Seller click');
 assert.equal(events[0].data.data.placement,'hero');
 assert.equal(events[0].data.data.type,'affiliate');
 assert.equal(JSON.stringify(events).includes('seller.example'),false);
});

test('comparison directory groups each published comparison once',()=>{
 const $=cheerio.load(fs.readFileSync('guides/supplement-comparisons.html','utf8'));
 const posts=require('../content/supplement-comparisons.json').filter(p=>p.publishedAt);
 for(const p of posts) assert.equal($('.guide-group a[href="/'+p.file.replace(/\.html$/,'')+'"]').filter((i,e)=>$(e).closest('h3').length>0).length,1,p.slug);
 assert.equal($('.comparison-market-nav a').length,4);
});

test('collagen guide has the buying checklist and a single analytics loader',()=>{
 const $=cheerio.load(fs.readFileSync('topics/wellness/longevity/collagen.html','utf8'));
 assert.equal($('#collagen-label-checks').length,1);
 assert.equal($('script[src="/assets/js/commerce-analytics.js"]').length,1);
 assert.equal($('script[src="/_vercel/insights/script.js"]').length,1);
});
