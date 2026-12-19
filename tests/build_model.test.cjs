const assert=require('node:assert/strict');const fs=require('fs'),vm=require('vm');const scope={window:{}};vm.createContext(scope);vm.runInContext(fs.readFileSync('assets/build-model.js','utf8'),scope);const M=scope.window.P2FBuildModel;
const ninja=JSON.parse(fs.readFileSync('../../ninja构筑文件/Infernalist - Level 94 - MOZZYI - poe.ninja.build'));
const a=M.fromNinja(ninja),c=M.fromPassive({ascendancy:'Witch1',passives:['fire12'],ascendancy_passives:['AscendancyWitch1Small4']});
assert.equal(a.schemaVersion,1);assert.equal(a.passives.length,143);assert.equal(a.skills.length,11);assert.equal(a.languages.canonical,'en');assert.equal(c.passives.length,2);console.log('PASS unified BuildDocument v1: ninja/passive inputs and English canonical IDs');
