'use strict';
// LT fixes for the v49 QA findings (PR #25). Author-supplied tests (LT).
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
test('Region Tools routes to the selected region and retains global destinations',()=>{
 const source=read('velen-r18.js');
 const start=source.indexOf('function regionalToolHref(');
 const end=source.indexOf('function regionTools(',start);
 const route=require('node:vm').runInNewContext(source.slice(start,end)+';regionalToolHref');
 const routes=region=>['maps','merchants'].map(key=>route(key,region));
 assert.deepEqual(routes('velen'),['#velen/map','#velen/merchants']);
 assert.deepEqual(routes('whiteorchard'),['#whiteorchard-map','#economy-merchants']);
 assert.deepEqual(routes('unbuilt'),[null,null]);
 const tools=source.slice(end,source.indexOf('function consoleView()'));
 assert.match(tools,/name:'Area Map',art:'navigation-art-v26\/area-atlas-portrait.webp'/);
 assert.match(tools,/name:'Merchants & Services'/);
 assert.match(tools,/savedTool==='map'\?'maps':savedTool/);
 assert.match(tools,/go\(href,\{mapFromVelen:true\}\)/);
});
test('NILF-01 / NILF-02 / BTN-01: hub type keeps the v48 scale, hub rails sit on the border, forged plates are full size',()=>{
 const css=read('nilf-forged.css');
 assert.ok(!/quest-hub-briefing h1\s*\{/.test(css),'no Nilf override of the hub title size (v48: 32px at 390)');
 assert.ok(!/quest-hub-description/.test(css),'no Nilf override of the hub briefing size (v48: 17.6px at 390)');
 assert.match(css,/\[data-velen-nilf="hub"\] > \.quest-hub-paper::before,\s*#velen-screen \[data-velen-nilf="hub"\] > \.quest-hub-paper::after \{\s*left: -15px;\s*right: -15px;/);
 const vs=read('visual-system.css');assert.match(vs,/\.phoenix-action\[data-button-purpose\]:not\(\[data-button-purpose=plain\]\):before\{[^}]*width:27px;height:24px/,'the icon rule this fix neutralises still exists');
 assert.match(css,/\.phoenix-action\[data-button-purpose\]:not\(\[data-button-purpose=plain\][^)]*\)::before \{\s*width: auto;\s*height: auto;/);
});
test('Region Tools reuses the quest deck and approved destination art, with search below the cards',()=>{
 const src=read('velen-r18.js');
 assert.match(src,/carousel\('tools',key,\{catalogue,select,host,portrait\}\)/);
 assert.match(src,/if\(category==='quests'&&ids\.length>1\)\{const jump=window.createPhoenixDeckJump/);
 assert.match(src,/tools.append\(host,search\)/);
 const deckCSS=read('velen-activity-decks.css');
 assert.match(deckCSS,/\.velen-view \.velen-tools-menu \.deck > \.quest-card\.selected\s*\{[^}]*position:\s*absolute/);
 const forgedCSS=read('nilf-forged.css');
 for(const selector of forgedCSS.matchAll(/button:not\(\.sw-wolf,[^)]+\)/g))assert.match(selector[0],/\.quest-card/);

 const art=[...read('navigation-art.js').matchAll(/src:'([^']+)'/g)].map(m=>m[1]);
 for(const file of [...art,'navigation-art-v26/area-atlas-portrait.webp','gwent-r15/gabor.webp'])assert.ok(fs.existsSync(file),file);
});
