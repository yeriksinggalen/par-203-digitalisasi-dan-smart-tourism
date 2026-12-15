'use strict';

const select=(label,options)=>({label,options});
const range=(label,min,max,initial,unit='')=>({label,min,max,initial,unit});
const rupiah=n=>'Rp'+n.toLocaleString('id-ID');
const demo=(n,title,description,controls,preview)=>({n,title,description,controls,preview});
const modules=[
 demo(1,'Pengantar Digitalisasi dan Smart Tourism','Kelola jadwal destinasi dan lihat informasi yang diterima pengunjung.',[
  select('Kanal publikasi',['PDF statis','Portal destinasi']),
  select('Status verifikasi',['Terverifikasi petugas','Menunggu verifikasi'])
 ],([channel,verified])=>['Pratinjau informasi pengunjung',[
  ['Kanal aktif',channel],['Jam yang ditampilkan',verified==='Terverifikasi petugas'?'08.00–16.00':'Jam terbaru belum tersedia'],
  ['Catatan layanan',verified==='Terverifikasi petugas'?(channel==='PDF statis'?'Verifikasi pukul 08.00 · PDF harus diterbitkan ulang setelah perubahan':'Verifikasi pukul 08.00 · diperbarui oleh petugas'):'Konfirmasi ke loket sebelum berangkat']
 ]]),
 demo(2,'Ekosistem Smart Tourism dan Smart Destination','Perbarui status jalur dan lihat bagaimana informasi diteruskan ke mitra destinasi.',[
  select('Status jalur',['Terbuka','Ditutup karena hujan']),
  select('Distribusi status',['Sumber bersama','Hanya aplikasi destinasi'])
 ],([status,distribution])=>['Status lintas kanal',[
  ['Aplikasi destinasi',status],['Operator angkutan',distribution==='Sumber bersama'?status:'Belum tersinkron'],
  ['Pemandu',distribution==='Sumber bersama'?status:'Belum tersinkron'],['Papan informasi',distribution==='Sumber bersama'?status:'Memerlukan pembaruan manual']
 ]]),
 demo(3,'Platform Digital dalam Pariwisata','Bandingkan penerimaan pada harga paket Rp200.000. Angka setelah biaya kanal bukan laba.',[
  range('Pesanan dari platform',0,30,12),range('Pesanan langsung',0,30,10)
 ],([platform,direct])=>['Perbandingan penerimaan',[
  ['Platform · komisi 15%',rupiah(platform*170000),{bar:platform*170000/Math.max(1,platform*170000,direct*196000)*100}],['Langsung · biaya 2%',rupiah(direct*196000),{bar:direct*196000/Math.max(1,platform*170000,direct*196000)*100}],
  ['Total setelah biaya kanal',rupiah(platform*170000+direct*196000)]
 ]]),
 demo(4,'Big Data dan Tourism Analytics','Pantau antrean Sabtu dari empat catatan sintetis. Filter hari festival untuk membandingkan statistik.',[
  select('Cakupan hari',['Semua Sabtu','Sabtu tanpa festival','Hari festival'])
 ],([filter])=>{const data=filter==='Semua Sabtu'?[28,30,32,70]:filter==='Sabtu tanpa festival'?[28,30,32]:[70];const i=Math.floor(data.length/2);const median=data.length%2?data[i]:(data[i-1]+data[i])/2;return ['Ringkasan antrean',[
  ['Observasi',data.join(', ')+' orang'],['Rata-rata',(data.reduce((a,b)=>a+b,0)/data.length).toLocaleString('id-ID')+' orang'],['Median',median+' orang']
 ]];}),
 demo(5,'IoT dan Infrastruktur Smart Tourism','Pantau sensor pejalan kaki saat jaringan tersedia atau terputus.',[
  select('Koneksi sensor',['Terhubung','Terputus']),range('Hitungan manual cadangan',0,200,132,' orang')
 ],([signal,manual])=>['Dasbor kepadatan jalur',[
  ['Status jaringan',signal,{status:signal==='Terhubung'?'ok':'warning'}],['Tampilan kepadatan',signal==='Terhubung'?'120 orang · sensor pukul 11.00':manual+' orang · hitungan manual'],
  ['Hitungan manual cadangan',manual+' orang'],['Pembacaan sensor',signal==='Terhubung'?'Aktif':'Pembacaan terakhir: 120 orang · pukul 09.00']
 ]]),
 demo(6,'Transformasi Digital dalam Bisnis Pariwisata','Atur proses reservasi akomodasi dengan 10 kamar. Bandingkan risiko saat kanal memakai inventaris yang sama atau terpisah.',[
  select('Model inventaris',['Tersinkron','Terpisah']),range('Permintaan reservasi situs',0,10,6),range('Permintaan resepsionis',0,10,6)
 ],([inventory,website,desk])=>{const total=website+desk,excess=Math.max(0,total-10);return ['Dasbor reservasi',[
  ['Total permintaan',total+' reservasi'],['Terkonfirmasi',String(inventory==='Tersinkron'?Math.min(10,total):total)],['Kamar tersedia',String(Math.max(0,10-total))],
  [inventory==='Tersinkron'?'Masuk daftar tunggu':'Potensi pemesanan ganda',String(excess)]
 ]];}),
 demo(7,'Artificial Intelligence dalam Pariwisata','Lihat pratinjau layanan chatbot yang memakai data destinasi yang sudah diverifikasi.',[
  select('Topik layanan',['Aksesibilitas jalur','Jam buka','Reservasi']),select('Kanal layanan',['Chat situs','Meja informasi'])
 ],([topic,channel])=>['Pratinjau layanan',[
  ['Kanal',channel],['Topik',topic],['Pesan',({
   'Aksesibilitas jalur':'Jalur A tanpa tangga. Kondisi Jalur B belum diverifikasi; hubungi petugas.',
   'Jam buka':'Loket buka 08.00–16.00 berdasarkan jadwal yang diperbarui hari ini.',
   'Reservasi':'Periksa slot di portal reservasi. Petugas dapat membantu bila tidak mengakses portal.'
  })[topic]],
  ['Tindak lanjut',channel==='Chat situs'?'Tampilkan opsi alih ke petugas':'Petugas membantu konfirmasi langsung']
 ]]),
 demo(9,'Benchmark destinasi','Bandingkan kesiapan dua destinasi sintetis dengan mengubah bobot aksesibilitas. Bobot koneksi menyesuaikan otomatis.',[
  range('Bobot aksesibilitas',0,100,50,'%')
 ],([access])=>{const connection=100-access;const scoreA=(93*connection+43*access)/100;const scoreB=(60*connection+80*access)/100;return ['Peringkat destinasi',[
  ['Bobot koneksi',connection+'%'],['Destinasi A · koneksi 93, aksesibilitas 43',scoreA.toLocaleString('id-ID')+' / 100',{bar:scoreA}],
  ['Destinasi B · koneksi 60, aksesibilitas 80',scoreB.toLocaleString('id-ID')+' / 100',{bar:scoreB}],['Posisi teratas',scoreA===scoreB?'Skor sama':scoreA>scoreB?'Destinasi A':'Destinasi B']
 ]];}),
 demo(10,'Pengalaman AR dan VR','Pratinjau layanan museum untuk pengunjung di lokasi atau jarak jauh, dengan alternatif ketika perangkat terbatas.',[
  select('Kanal kunjungan',['Di lokasi','Jarak jauh']),select('Perangkat',['Mendukung pengalaman imersif','Perangkat atau koneksi terbatas'])
 ],([visit,device])=>['Pratinjau pengalaman museum',[
  ['Mode kunjungan',visit],['Media yang dikirim',device==='Perangkat atau koneksi terbatas'?'Foto dengan keterangan teks':visit==='Di lokasi'?'AR berbasis penanda':'Tur virtual 360°'],
  ['Aksi pengunjung',device==='Perangkat atau koneksi terbatas'?'Baca konteks artefak':'Jelajahi artefak dan buka konteks sejarah']
 ]]),
 demo(11,'Privasi dan inklusivitas','Lihat data yang tampil pada dasbor dan jalur bantuan ketika pengaturan pengunjung berubah.',[
  select('Detail data',['Agregat per jam','Jejak perangkat · mode audit simulasi']),
  select('Akses layanan',['Ponsel dan loket','Ponsel saja'])
 ],([detail,access])=>['Pratinjau dasbor dan akses',[
  ['Data yang tampil',detail==='Agregat per jam'?'09.00–10.00: 42 kunjungan':'Contoh jejak sintetis: perangkat A → zona 1 → zona 2'],
  ['Paparan data',detail==='Agregat per jam'?'Tanpa identitas atau jejak individu':'Lintasan individual terlihat; tidak diperlukan untuk menjadwalkan kunjungan'],
  ['Bantuan pengunjung',access==='Ponsel dan loket'?'Informasi di ponsel dan bantuan petugas':'Layanan lewat kanal digital saja']
 ]]),
 demo(12,'Identifikasi masalah dan kebutuhan','Filter catatan satu observasi untuk menelusuri kebutuhan pengguna. Hitungan bukan prevalensi populasi.',[
  select('Hambatan yang ditinjau',['Perubahan jam buka','Jalur tanpa tangga','Peta gagal dimuat'])
 ],([issue])=>['Catatan observasi',({
  'Perubahan jam buka':[['Kejadian tercatat','18'],['Kebutuhan','Informasi jam mutakhir sebelum berangkat'],['Bukti lanjutan','Catatan perubahan jadwal dan wawancara pengelola']],
  'Jalur tanpa tangga':[['Kejadian tercatat','11'],['Kebutuhan','Petunjuk jalur tanpa tangga'],['Bukti lanjutan','Observasi lintasan bersama pengguna mobilitas terbatas']],
  'Peta gagal dimuat':[['Kejadian tercatat','9'],['Kebutuhan','Petunjuk yang tetap tersedia saat sinyal lemah'],['Bukti lanjutan','Uji peta ringan dan papan arah']]
 })[issue]]),
 demo(13,'Perancangan solusi','Rancang pratinjau rilis layanan dengan kapasitas tim dua minggu.',[
  select('Paket fitur',['Jadwal tervalidasi','Peta 3D dan akun anggota']),
  select('Penanggung jawab jadwal',['Ada petugas','Belum ditetapkan'])
 ],([feature,owner])=>['Pratinjau ruang lingkup rilis',[
  ['Fitur utama',feature],['Alur pengunjung',feature==='Jadwal tervalidasi'?'Buka jadwal dan lihat perubahan terbaru':'Lihat peta 3D atau buka akun'],
  ['Alur operasional',owner==='Ada petugas'?'Petugas memverifikasi dan memperbarui jam':'Perubahan jadwal belum punya penanggung jawab'],
  ['Pengujian awal',feature==='Jadwal tervalidasi'?'Uji kesesuaian jam yang ditampilkan dengan catatan loket':'Uji navigasi peta dan akses masuk']
 ]]),
 demo(14,'Prototipe dan arsitektur','Ubah kondisi server untuk melihat informasi yang diterima pengunjung ketika sumber data tidak tersedia.',[
  select('Kondisi jaringan',['Server tersedia','Jaringan putus · cache dua hari','Jaringan putus · tanpa cache'])
 ],([network])=>['Pratinjau informasi pengunjung',({
  'Server tersedia':[['Jam buka','08.00–16.00'],['Sinkronisasi','Diperbarui hari ini',{status:'ok'}],['Sumber','Petugas → sumber jadwal → antarmuka']],
  'Jaringan putus · cache dua hari':[['Jam yang terakhir tersimpan','08.00–16.00'],['Sinkronisasi','Tersimpan dua hari lalu',{status:'warning'}],['Pesan','Jam mungkin berubah. Konfirmasi ke loket.']],
  'Jaringan putus · tanpa cache':[['Jam buka','Belum tersedia'],['Sinkronisasi','Tidak ada data lokal',{status:'stop'}],['Pesan','Hubungi loket atau buka kembali setelah koneksi pulih.']]
 })[network]]),
 demo(15,'Evaluasi dan implementasi','Atur hasil pilot dan lihat status kesiapan rilis. Ambang 90% merupakan contoh, bukan standar resmi.',[
  range('Penyelesaian tugas',0,100,92,'%'),select('Temuan berisiko',['Tidak ada kendala mayor','Jalur pembaca layar gagal','Data jadwal salah'])
 ],([score,issue])=>['Panel kesiapan rilis',[
  ['Penyelesaian',score+'%'],['Temuan',issue],['Status rilis',issue==='Data jadwal salah'?'Tunda peluncuran':issue!=='Tidak ada kendala mayor'||score<90?'Perbaiki dan uji ulang':'Perluas bertahap',{status:issue==='Data jadwal salah'?'stop':issue!=='Tidak ada kendala mayor'||score<90?'warning':'ok'}]
 ]])
];

const readingGuide={
 1:['Ubah kanal publikasi untuk membandingkan PDF statis dan portal. Keduanya menampilkan jam yang terverifikasi, tetapi PDF perlu diterbitkan ulang setelah jadwal berubah.','Ubah status verifikasi untuk melihat kapan jam tampil atau diganti pesan konfirmasi. Ini mencegah jadwal yang belum diperiksa dianggap berlaku.'],
 2:['Status jalur mengubah informasi yang diterima pengunjung. Distribusi sumber bersama meneruskan status yang sama ke operator, pemandu, dan papan informasi.','Jika hanya aplikasi yang diperbarui, penanda belum tersinkron menunjukkan kanal lain belum memperoleh perubahan.'],
 3:['Geser volume pesanan. Penerimaan dihitung dari jumlah pesanan × Rp200.000, dikurangi komisi atau biaya pembayaran.','Batang menunjukkan perbandingan relatif terhadap kanal dengan penerimaan tertinggi pada pengaturan saat ini. Angka ini bukan laba karena biaya lain belum dihitung.'],
 4:['Filter hari mengubah daftar observasi yang digunakan untuk menghitung rata-rata dan median. Pilih semua Sabtu untuk melihat pengaruh angka festival.','Median berasal dari nilai tengah; rata-rata lebih peka terhadap angka ekstrem. Catatan ini tidak mewakili semua hari wisata.'],
 5:['Koneksi menentukan sumber angka pada dasbor. Saat sensor terhubung, angka berasal dari sensor; saat terputus, tampilan memakai hitungan manual cadangan.','Ikon centang menunjukkan sensor terhubung; ikon seru menandai koneksi terputus. Waktu pembacaan terakhir membedakan data lama dari hitungan manual.'],
 6:['Geser jumlah permintaan di tiap kanal. Pada inventaris tersinkron, sistem membatasi konfirmasi sesuai kapasitas 10 kamar dan mencatat sisanya dalam daftar tunggu.','Pada inventaris terpisah, tiap kanal dapat mengonfirmasi sendiri. Angka potensi pemesanan ganda menunjukkan berapa reservasi yang melebihi kapasitas.'],
 7:['Topik mengubah isi pratinjau, sedangkan kanal mengubah jalur tindak lanjut. Informasi dari chat situs dapat dialihkan ke petugas; meja informasi menyediakan bantuan langsung.','Keterangan seperti “belum diverifikasi” menunjukkan batas sumber, bukan hasil penilaian.'],
 9:['Geser bobot aksesibilitas. Bobot koneksi menjadi 100% dikurangi bobot tersebut. Nilai tiap destinasi adalah skor koneksi dan aksesibilitas yang dikalikan bobotnya.','Batang memakai skala tetap 0–100. Destinasi teratas bisa berganti ketika prioritas berubah; angka ini bukan peringkat destinasi nyata.'],
 10:['Kanal kunjungan mengubah pengalaman utama: AR di lokasi atau tur virtual 360° dari jarak jauh.','Jika perangkat atau koneksi terbatas, pratinjau beralih ke foto dengan keterangan teks. Perubahan aksi pengunjung menunjukkan alternatifnya.'],
 11:['Ubah detail data untuk melihat perbedaan antara agregat per jam dan contoh jejak perangkat sintetis. Agregat tidak menampilkan lintasan individu.','Ubah kanal akses untuk melihat apakah bantuan loket tetap tersedia bagi pengunjung yang tidak memakai ponsel.'],
 12:['Filter hambatan mengubah jumlah kejadian, rumusan kebutuhan, dan bukti lanjutan yang relevan. Angka berasal dari satu observasi sintetis.','Jumlah kejadian menunjukkan apa yang tercatat, bukan prevalensi di populasi atau otomatis menjadi prioritas tertinggi.'],
 13:['Paket fitur mengubah alur pengunjung dan fokus uji awal. Penanggung jawab jadwal mengubah kesiapan proses operasional di balik layanan.','Lihat apakah fitur dan proses bersama-sama menyelesaikan masalah utama, bukan sekadar menambah tampilan baru.'],
 14:['Server tersedia menampilkan jam 08.00–16.00 dengan status diperbarui hari ini. Jika jaringan putus tetapi cache dua hari masih ada, jam lama tetap terlihat dan diberi peringatan bahwa belum terkonfirmasi.','Jika tidak ada cache, jam disembunyikan dan panel memberi arahan menghubungi loket. Ikon centang, seru, dan silang membedakan data mutakhir, data lama, dan data tidak tersedia.'],
 15:['Geser persentase penyelesaian dan ubah temuan berisiko. Status bergerak antara perluasan bertahap, perbaikan dan uji ulang, atau penundaan.','Ambang 90% adalah contoh. Kendala aksesibilitas atau data jadwal salah tetap menghambat rilis meski persentasenya tinggi.']
};

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=n=>'p'+String(n).padStart(2,'0');
function renderControl(c,i){
 const id='control-'+i;
 if(c.options)return `<label for="${id}">${esc(c.label)}</label><select id="${id}">${c.options.map(option=>`<option>${esc(option)}</option>`).join('')}</select>`;
 return `<label for="${id}">${esc(c.label)} <output for="${id}" id="${id}-value">${c.initial}${esc(c.unit)}</output></label><input type="range" id="${id}" min="${c.min}" max="${c.max}" value="${c.initial}">`;
}
function boot(){
 const nav=document.querySelector('#nav'),main=document.querySelector('#module');
 nav.innerHTML=modules.map(({n})=>`<a href="#${key(n)}">Pertemuan ${n}</a>`).join('');
 function render(){
  const m=modules.find(({n})=>location.hash==='#'+key(n))??modules.find(({n})=>n===9);
  [...nav.querySelectorAll('a')].forEach(a=>a.getAttribute('href')==='#'+key(m.n)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  main.innerHTML=`<div class="tag">PERTEMUAN ${m.n} / SIMULASI</div><h2>${esc(m.title)}</h2><p>${esc(m.description)}</p><div class="demo-grid"><form aria-label="Pengaturan simulasi"><div class="control-stack">${m.controls.map((c,i)=>`<div class="control">${renderControl(c,i)}</div>`).join('')}</div><button type="reset">Atur ulang</button></form><div id="result" role="status" aria-live="polite" aria-atomic="true"></div></div><details class="reading-guide"><summary>Cara membaca tampilan</summary><div>${readingGuide[m.n].map(t=>`<p>${esc(t)}</p>`).join('')}</div></details>`;
  const form=main.querySelector('form'),result=main.querySelector('#result');
  let lastRows=new Map(), lastSignature;
  function update(){
   const values=m.controls.map((c,i)=>{
    const input=form.querySelector('#control-'+i);
    if(c.options)return input.value;
    form.querySelector('#control-'+i+'-value').textContent=input.value+c.unit;
    return Number(input.value);
   });
   const [heading,rows]=m.preview(values);
   const signature=JSON.stringify([heading,rows]);
   if(signature===lastSignature)return;
   const icon={ok:'✓',warning:'!',stop:'×'};
   result.innerHTML=`<h3>${esc(heading)}</h3><dl>${rows.map(([label,value,meta={}])=>{
    const prior=lastRows.get(label);
    const changed=lastSignature!==undefined&&(prior?.value!==value||prior?.bar!==meta.bar);
    const status=icon[meta.status]?`<span class="status status-${meta.status}" aria-hidden="true">${icon[meta.status]}</span>`:'';
    const bar=Number.isFinite(meta.bar)?`<span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--bar-from:${Math.max(0,Math.min(100,prior?.bar??meta.bar))/100};--bar-to:${Math.max(0,Math.min(100,meta.bar))/100}"></span></span>`:'';
    return `<div${changed?' class="changed"':''}><dt>${esc(label)}</dt><dd>${status}${esc(value)}${bar}</dd></div>`;
   }).join('')}</dl>`;
   lastRows=new Map(rows.map(([label,value,meta={}])=>[label,{value,bar:meta.bar}]));
   lastSignature=signature;
  }
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('input',update);
  form.addEventListener('change',update);
  form.addEventListener('reset',()=>requestAnimationFrame(update));
  update();
 }
 addEventListener('hashchange',()=>{if(/^#p\d\d$/.test(location.hash)){render();document.querySelector('#panel').focus({preventScroll:true});}});
 render();
}
if(typeof document!=='undefined')boot();
