/* Canonical BuildDocument v1. English/game IDs are authoritative; labels are views. */
(() => {
  'use strict';
  const key='p2f_active_build_v1';
  const listKey='p2f_build_documents_v1';
  const activeKey='p2f_active_build_id_v1';
  const makeId=()=>`build_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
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
  function normalize(doc){
    const now=new Date().toISOString();
    return {...doc,id:doc.id||makeId(),metadata:{...doc.metadata,updatedAt:now},languages:doc.languages||{canonical:'en',available:['en','zh-CN','zh-TW']}};
  }
  function list(){try{const raw=JSON.parse(localStorage.getItem(listKey)||'[]');return Array.isArray(raw)?raw:[]}catch{return []}}
  function save(doc){const value=normalize(doc);const all=list().filter(x=>x.id!==value.id);all.unshift(value);localStorage.setItem(listKey,JSON.stringify(all.slice(0,30)));localStorage.setItem(activeKey,value.id);localStorage.setItem(key,JSON.stringify(value));return value}
  function load(){try{const all=list(),id=localStorage.getItem(activeKey),value=all.find(x=>x.id===id)||all[0]||JSON.parse(localStorage.getItem(key)||'null');return value?normalize(value):null}catch{return null}}
  function remove(id){const all=list().filter(x=>x.id!==id);localStorage.setItem(listKey,JSON.stringify(all));if(localStorage.getItem(activeKey)===id)localStorage.removeItem(activeKey);return all}
  function activate(id){const value=list().find(x=>x.id===id);if(!value)return null;localStorage.setItem(activeKey,id);localStorage.setItem(key,JSON.stringify(value));return value}
  window.P2FBuildModel=Object.freeze({fromNinja,fromPob,fromPassive,save,load,list,remove,activate,key,listKey,activeKey});
})();
