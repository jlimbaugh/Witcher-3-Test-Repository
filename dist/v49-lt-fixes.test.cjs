'use strict';
// LT fixes for the v49 QA findings (PR #25). Author-supplied tests (LT).
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
test('Region Tools routes to the selected region and retains global destinations',()=>{
 const source=read('velen-r18.js');
 const start=source.indexOf('function regionalToolHref(');
 const end=source.indexOf('function regionTools(',start);
 const route=require('node:vm').runInNewContext(source.slice(start,end)+';regionalToolHref');
 const keys=['quests','maps','merchants','home','reference'];
 const hrefs=['#whiteorchard-tree','#map','#merchants','#home','#field-reference'];
 const routes=region=>keys.map((key,i)=>route(key,region,hrefs[i]));
 assert.deepEqual(routes('velen'),['#velen','#velen/map','#velen/merchants','#home','#field-reference']);
 assert.deepEqual(routes('whiteorchard'),['#whiteorchard-tree','#whiteorchard-map','#economy-merchants','#home','#field-reference']);
 assert.deepEqual(routes('unbuilt'),[null,null,null,'#home','#field-reference']);
 const tools=source.slice(end,source.indexOf('function consoleView()'));
 assert.match(tools,/if\(item.key==='map'\)continue;/);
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
 assert.match(src,/carousel\('tools',key,\{catalogue,select,host\}\)/);
 assert.match(src,/if\(!tools\)\{const jump=window.createPhoenixDeckJump/);
 assert.match(src,/tools.append\(host,search\)/);
 const art=[...read('navigation-art.js').matchAll(/src:'([^']+)'/g)].map(m=>m[1]);
 for(const file of [...art,'visual-art/region-tools/route-maps.svg','gwent-r15/gabor.webp'])assert.ok(fs.existsSync(file),file);
});
