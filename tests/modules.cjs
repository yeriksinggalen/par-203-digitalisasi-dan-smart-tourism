const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const form={callbacks:{},addEventListener(event,cb){this.callbacks[event]=cb}},out={innerHTML:'',textContent:''},main={innerHTML:'',querySelector:s=>s==='form'?form:out},nav={innerHTML:'',querySelectorAll:()=>Array.from({length:14},()=>({setAttribute(){},removeAttribute(){}}))};
let choice;const loc={hash:'#p09'};const ctx={document:{querySelector:s=>s==='#nav'?nav:s==='#module'?main:{focus(){}}},location:loc,addEventListener(){},FormData:class {get(){return choice;}}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);
assert.deepEqual([...nav.innerHTML.matchAll(/href="#(p\d\d)"/g)].map(m=>m[1]),['p01','p02','p03','p04','p05','p06','p07','p09','p10','p11','p12','p13','p14','p15']);
assert.match(nav.innerHTML,/#p07.*Pertemuan 8 · UTS \(tanpa simulasi\).*#p09/);
const titles=['Pengantar Digitalisasi dan Smart Tourism','Ekosistem Smart Tourism dan Smart Destination','Platform Digital dalam Pariwisata','Big Data dan Tourism Analytics','IoT dan Infrastruktur Smart Tourism','Transformasi Digital dalam Bisnis Pariwisata','Artificial Intelligence dalam Pariwisata'];
let count=0;
for(const p of [1,2,3,4,5,6,7,9,10,11,12,13,14,15]){loc.hash='#p'+String(p).padStart(2,'0');vm.runInContext('render()',ctx);assert.match(main.innerHTML,new RegExp('PERTEMUAN '+p));if(p<=7)assert(main.innerHTML.includes('<h2>'+titles[p-1]+'</h2>'));let choices=[...main.innerHTML.matchAll(/name="choice" value="([^"]+)"/g)].map(m=>m[1]);assert(choices.length>=2);const results=[];for(choice of choices){form.callbacks.submit({preventDefault(){}});assert.match(out.innerHTML,/<strong>.+<\/strong>/);results.push(out.innerHTML);count++;}assert.equal(new Set(results).size,choices.length);form.callbacks.reset();assert.equal(out.textContent,'');}
assert.equal(count,31);
for(const hash of ['', '#p08', '#p99']){loc.hash=hash;vm.runInContext('render()',ctx);assert.match(main.innerHTML,/PERTEMUAN 9 \/ SIMULASI/);}
console.log('14 deep links, 31 decision branches, reset, and fallback pass.');
