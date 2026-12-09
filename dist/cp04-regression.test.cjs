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
