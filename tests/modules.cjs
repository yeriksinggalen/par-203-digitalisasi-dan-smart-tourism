const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const javascript=fs.readFileSync('app.js','utf8');
const specs=vm.runInNewContext(javascript+'\nmodules');
assert.deepEqual(Array.from(specs,({n})=>n),[1,2,3,4,5,6,7,9,10,11,12,13,14,15]);
assert.doesNotMatch(javascript,/Uji pilihan|type="radio"|kuis|jawaban|benar\/salah/i);
for(const spec of specs){
 assert(spec.controls.length>=1,spec.title);
 const first=Array.from(spec.controls,c=>c.options?.[0]??c.initial);
 const before=JSON.stringify(spec.preview(first));
 for(let i=0;i<spec.controls.length;i++){
  const c=spec.controls[i], alternate=first.slice();
  alternate[i]=c.options?.[1]??c.min;
  const result=spec.preview(alternate);
  assert(result[0]&&result[1].length>=2,spec.title);
  assert.notEqual(JSON.stringify(result),before,spec.title+' updates when '+c.label+' changes');
 }
}
const preview=(n,values)=>Object.fromEntries(specs.find(x=>x.n===n).preview(values)[1]);
assert.equal(preview(3,[12,10])['Total setelah biaya kanal'],'Rp4.000.000');
assert.equal(preview(4,['Semua Sabtu']).Median,'31 orang');
assert.equal(preview(9,[0])['Posisi teratas'],'Destinasi A');
assert.equal(preview(9,[100])['Posisi teratas'],'Destinasi B');
assert.equal(preview(14,['Jaringan putus · tanpa cache'])['Jam buka'],'Belum tersedia');
assert.equal(preview(15,[92,'Data jadwal salah'])['Status rilis'],'Tunda peluncuran');
console.log('14 operational demos: every control changes preview; six key output checks pass.');
