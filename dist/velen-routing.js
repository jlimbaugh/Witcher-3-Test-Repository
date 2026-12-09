'use strict';
(function(root){
 const valid=/^#(?:quest\/[a-z0-9-]+\/[1-9][0-9]*|hub\/[a-z0-9-]+|lead\/[a-z0-9-]+|map(?:\/[a-z0-9-]+(?:\/[1-9][0-9]*)?)?|merchants|deferred)$/;
 function sharedHash(value='#velen'){const hash=String(value);if(hash==='#velen'||hash===''||hash==='#')return '#velen';if(hash.startsWith('#velen/'))return valid.test('#'+hash.slice(7))?hash:'#velen';return valid.test(hash)?'#velen/'+hash.slice(1):'#velen';}
 function parse(hash){const value=sharedHash(hash).slice(1).split('/');return {type:value[1]||'velen',id:value[2],stage:value[3]};}
 // CP04 N02/N11: Continue accepts the legacy Velen walkthroughs (nilf/pyres/mercy) and every registered quest package
 // (asset-package assignment with a quest card), each limited to its own stage count. Malformed, unknown, inherited
 // (__proto__, constructor) and out-of-range records are rejected; legacy velen.html#quest/... routes still normalise.
 function resumeHref(href,quests,cards=root&&root.PhoenixVelenQuestCards,packages=root&&root.PhoenixVelenAssetPackages&&root.PhoenixVelenAssetPackages.assignments){
  const match=String(href||'').match(/^(?:velen(?:\.html)?#|#velen\/)quest\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([1-9][0-9]*)$/);if(!match)return null;
  const id=match[1],stage=Number(match[2]),own=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
  const legacy=['nilf','pyres','mercy'].includes(id)&&own(quests,id)&&Array.isArray(quests[id].stages)?quests[id].stages.length:0;
  const packaged=!legacy&&own(packages,id)&&own(cards,id)&&Array.isArray(cards[id].stages)?cards[id].stages.length:0;
  const max=legacy||packaged;return max&&stage<=max?'#velen/quest/'+id+'/'+stage:null;}
 function shouldFocus(mode,input){return mode!=='initial'&&mode!=='pop'&&input==='keyboard';}
 function restoreY(mode,entry={}){const n=Number(mode==='pop'?entry.pageY??entry.y:entry.velen?.restoreY);return Number.isFinite(n)&&n>=0?n:0;}
 // CP04 N03/N04: an explicit entry offset (restoreY 0 on stage change) applies once, on entry; a reload ('initial') or a
 // plain visit to a stage restores that stage's saved reading position; Back/Forward ('pop') keeps the history offset.
 function entryY(mode,entry={},hash='',reading=()=>0){if(mode!=='pop'&&String(hash).startsWith('#velen/quest/')&&(mode==='initial'||entry?.velen?.restoreY==null)){const n=Number(reading(hash));return Number.isFinite(n)&&n>=0?n:0;}return restoreY(mode,entry);}
 const model={sharedHash,parse,resumeHref,shouldFocus,restoreY,entryY};if(typeof module!=='undefined'&&module.exports)module.exports=model;else root.PhoenixVelenRouting=model;
})(typeof window==='undefined'?null:window);
