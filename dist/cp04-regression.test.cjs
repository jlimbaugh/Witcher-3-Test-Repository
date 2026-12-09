'use strict';
// Issue #76 Corrective Pass 04 (order 7561305669): focused regression coverage for the pure decisions behind each correction.
// Browser behaviour is covered by the isolated Chrome touch harness reported on #76.
const {test}=require('node:test'),assert=require('node:assert/strict');
const walk=require('./shared-walkthrough.js');
test('CP04 N08/N12: objective rail locks the axis at 8px and changes stage only for a deliberate horizontal-dominant swipe',()=>{
 assert.equal(walk.railAxis(5,-5),null);
 assert.equal(walk.railAxis(-10,-10),'vertical');// equal diagonal never takes the horizontal axis
 assert.equal(walk.railAxis(-11,-9),'vertical');// near tie (ratio < 1.3)
 assert.equal(walk.railAxis(-6,-20),'vertical');
 assert.equal(walk.railAxis(-14,-10),'horizontal');
 for(const [dx,dy] of [[-100,-100],[100,-100],[-110,-90],[-60,-150],[0,-200],[-30,0],[25,-5],[-40,0]])assert.equal(walk.railStep(walk.railAxis(Math.sign(dx)*Math.min(Math.abs(dx),10),Math.sign(dy)*Math.min(Math.abs(dy),10))||'vertical',dx,dy),0,dx+','+dy);
 assert.equal(walk.railStep('horizontal',-140,0),1);assert.equal(walk.railStep('horizontal',140,0),-1);assert.equal(walk.railStep('horizontal',-130,-60),1);
 assert.equal(walk.railStep('horizontal',-100,-100),0);// started horizontal, ended as a tie: no stage change
 assert.equal(walk.railStep('vertical',-140,0),0);
});
const routing=require('./velen-routing.js');
test('CP04 N03/N04: stage entry starts at the top once; reload restores that stage; Back keeps the history offset',()=>{
 const st={pageY:420,velen:{restoreY:0}},read=h=>h==='#velen/quest/nilf/2'?600:0;
 assert.equal(routing.entryY('push',st,'#velen/quest/nilf/2',read),0);// new stage via stage change: top
 assert.equal(routing.entryY('initial',st,'#velen/quest/nilf/2',read),600);// reload of that stage: saved reading position
 assert.equal(routing.entryY('pop',st,'#velen/quest/nilf/2',read),420);// Back/Forward: history offset
 assert.equal(routing.entryY('push',{},'#velen/quest/nilf/2',read),600);// Resume / plain visit
 assert.equal(routing.entryY('push',{velen:{restoreY:98}},'#velen/hub/nilf',read),98);// hub return keeps its explicit offset
 assert.equal(routing.entryY('initial',{velen:{restoreY:98}},'#velen/hub/nilf',read),98);
 assert.equal(routing.entryY('initial',{},'#velen/quest/nilf/2',()=>-5),0);assert.equal(routing.entryY('initial',{},'#velen/quest/nilf/2',()=>NaN),0);
});
test('CP04 N02/N11: Continue resolves every registered Velen quest package and stage, and rejects everything else',()=>{
 const data=require('./velen-data-r18.js'),cards=(()=>{const w={};const vm=require('node:vm'),fs=require('node:fs');const c={window:w,localStorage:{getItem:()=>null,setItem(){}}};c.window.localStorage=c.localStorage;vm.createContext(c);vm.runInContext(fs.readFileSync('velen-quest-cards.js','utf8'),c);return c.window.PhoenixVelenQuestCards;})(),packages=require('./velen-asset-packages.js').assignments;
 const r=(h)=>routing.resumeHref(h,data.quests,cards,packages);
 for(const id of Object.keys(packages)){const n=cards[id].stages.length;assert.equal(r('#velen/quest/'+id+'/'+n),'#velen/quest/'+id+'/'+n,id);assert.equal(r('#velen/quest/'+id+'/'+(n+1)),null,id+' out of range');}
 assert.equal(r('#velen/quest/baron/2'),'#velen/quest/baron/2');
 assert.equal(r('velen.html#quest/nilf/4'),'#velen/quest/nilf/4');assert.equal(r('#velen/quest/pyres/2'),'#velen/quest/pyres/2');
 for(const h of ['#velen/quest/baron/0','#velen/quest/unknown/1','#velen/quest/__proto__/1','#velen/quest/constructor/1','#velen/quest/shrieker/1','javascript:alert(1)','https://example.com/#velen/quest/baron/1','#velen/quest/baron/1/x',null,undefined,42,{}])assert.equal(r(h),null,String(h));
 assert.equal(routing.resumeHref('#velen/quest/baron/1',data.quests),null);// without the package registry only legacy quests resolve
});
