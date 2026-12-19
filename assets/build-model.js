/* Canonical BuildDocument v1. English/game IDs are authoritative; labels are views. */
(() => {
  'use strict';
  const key='p2f_active_build_v1';
  const text=n=>String(n?.textContent||'').trim();
  const attr=(n,k)=>n?.getAttribute(k)||'';
  function fromNinja(model, source='ninja-build') {
    const ascendancy=model.ascendancy||'';
    return {schemaVersion:1,source,metadata:{name:model.name||'',author:model.author||'',sourceVersion:'poe.ninja .build'},character:{classId:ascendancy.replace(/\d+$/,''),ascendancyId:ascendancy,level:null},passives:(model.passives||[]).map(x=>({id:x.id,source:'ninja',quest:x.id.startsWith('QuestFlagRewardPassive')})),skills:(model.skills||[]).map((s,i)=>({group:i+1,id:s.id,supports:(s.support_skills||[]).map(x=>x.id)})),equipment:[],statsSnapshot:{},config:{},languages:{canonical:'en',available:['en','zh-CN','zh-TW']}};
  }
  function fromPob(doc, source='pob2') {
    const build=doc.querySelector('Build'),spec=doc.querySelector('Tree > Spec'),stats={};
    doc.querySelectorAll('Build > PlayerStat').forEach(n=>{stats[attr(n,'stat')]=Number(attr(n,'value'))||attr(n,'value')});
    const slots=[...doc.querySelectorAll('Items > ItemSet > Slot')].map(n=>({slot:attr(n,'name'),itemId:attr(n,'itemId')}));
    const items=[...doc.querySelectorAll('Items > Item')].map(n=>({id:attr(n,'id'),raw:text(n)}));
    const groups=[...doc.querySelectorAll('Skills > SkillSet > Skill')].map((s,i)=>({group:i+1,slot:attr(s,'slot'),source:attr(s,'source'),gems:[...s.querySelectorAll(':scope > Gem')].map(g=>({id:attr(g,'gemId'),name:attr(g,'nameSpec'),level:Number(attr(g,'level'))||null,quality:Number(attr(g,'quality'))||0,enabled:attr(g,'enabled')!=='false'}))}));
    return {schemaVersion:1,source,metadata:{name:'',author:'',sourceVersion:'PathOfBuilding2'},character:{classId:attr(build,'className'),ascendancyId:attr(build,'ascendClassName'),level:Number(attr(build,'level'))||null},passives:(attr(spec,'nodes')||'').split(',').filter(Boolean).map(id=>({id,source:'pob2'})),skills:groups,equipment:{items,slots},statsSnapshot:stats,config:{inputs:[...doc.querySelectorAll('Config Input')].map(n=>({name:attr(n,'name'),value:attr(n,'boolean')||attr(n,'number')||attr(n,'string')}))},languages:{canonical:'en',available:['en','zh-CN','zh-TW']}};
  }
  function fromPassive(data, source='passive-build') { return {schemaVersion:1,source,metadata:{name:'',author:'',sourceVersion:'poe2-foundry passive-build'},character:{classId:'',ascendancyId:data.ascendancy||'',level:null},passives:[...(data.passives||[]),...(data.ascendancy_passives||[])].map(id=>({id,source:'passive-build'})),skills:[],equipment:[],statsSnapshot:{},config:{},languages:{canonical:'en',available:['en','zh-CN','zh-TW']}}; }
  function save(doc){localStorage.setItem(key,JSON.stringify(doc));return doc}
  function load(){try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
  window.P2FBuildModel=Object.freeze({fromNinja,fromPob,fromPassive,save,load,key});
})();
