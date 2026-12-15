const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const javascript=fs.readFileSync('app.js','utf8');
const {specs,guides}=vm.runInNewContext(javascript+'\n({specs:modules,guides:readingGuide})');
assert.deepEqual(Array.from(specs,({n})=>n),[1,2,3,4,5,6,7,9,10,11,12,13,14,15]);
assert.doesNotMatch(javascript,/Uji pilihan|type="radio"|kuis|jawaban|benar\/salah/i);
for(const spec of specs){
 assert(spec.controls.length>=1,spec.title);
 assert.equal(guides[spec.n].length,2,spec.title+' explanation');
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
const row=(n,values,label)=>specs.find(x=>x.n===n).preview(values)[1].find(([name])=>name===label);
assert.equal(row(9,[50],'Destinasi A · koneksi 93, aksesibilitas 43')[2].bar,68);
assert.equal(row(14,['Server tersedia'],'Sinkronisasi')[2].status,'ok');
assert.equal(row(14,['Jaringan putus · cache dua hari'],'Sinkronisasi')[2].status,'warning');
assert.equal(row(14,['Jaringan putus · tanpa cache'],'Sinkronisasi')[2].status,'stop');
console.log('14 operational demos: every control changes preview; six key output checks pass.');
