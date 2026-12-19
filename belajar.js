// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "PAR 203",
  "rows": [
    [
      "01",
      "Digitalisasi",
      "Jadwal",
      "Pembaruan",
      "Informasi",
      "Apa yang diterima pengunjung jika jadwal digital tidak diperbarui?"
    ],
    [
      "02",
      "Ekosistem",
      "Status jalur",
      "Mitra",
      "Wisatawan",
      "Di titik mana informasi penutupan jalur dapat terhenti?"
    ],
    [
      "03",
      "Platform digital",
      "Harga paket",
      "Biaya kanal",
      "Penerimaan",
      "Mengapa penerimaan setelah biaya kanal belum sama dengan laba?"
    ],
    [
      "04",
      "Analitik antrean",
      "Hari festival",
      "Rata-rata",
      "Median",
      "Ukuran mana yang lebih berubah ketika catatan festival dikeluarkan?"
    ],
    [
      "05",
      "Sensor IoT",
      "Sensor",
      "Koneksi",
      "Status data",
      "Saat koneksi putus, apakah angka terakhir masih mewakili kondisi saat ini?"
    ],
    [
      "06",
      "Reservasi",
      "Stok kamar",
      "Sinkronisasi",
      "Risiko",
      "Bagaimana stok bersama mengubah risiko pemesanan berlebih?"
    ],
    [
      "07",
      "Chatbot AI",
      "Pertanyaan",
      "Verifikasi",
      "Jawaban",
      "Apa yang sebaiknya terjadi saat data pendukung belum terverifikasi?"
    ],
    [
      "09",
      "Kesiapan destinasi",
      "Bobot akses",
      "Skor",
      "Peringkat",
      "Apakah destinasi yang unggul tetap sama saat bobot aksesibilitas naik?"
    ],
    [
      "10",
      "AR dan VR",
      "Lokasi",
      "Perangkat",
      "Pengalaman",
      "Apa alternatif yang tetap berguna bagi pengunjung tanpa perangkat khusus?"
    ],
    [
      "11",
      "Privasi dan inklusi",
      "Persetujuan",
      "Data tampil",
      "Bantuan",
      "Bisakah pengguna tetap memperoleh bantuan saat membatasi data?"
    ],
    [
      "12",
      "Kebutuhan pengguna",
      "Observasi",
      "Pola",
      "Kebutuhan",
      "Apa batas kesimpulan dari satu rangkaian observasi?"
    ],
    [
      "13",
      "Prioritas fitur",
      "Fitur",
      "Beban kerja",
      "Rilis",
      "Fitur mana yang harus diprioritaskan dalam kapasitas dua minggu?"
    ],
    [
      "14",
      "Arsitektur",
      "Server",
      "Status data",
      "Antarmuka",
      "Bagaimana pengguna mengetahui data sudah usang saat server terputus?"
    ],
    [
      "15",
      "Evaluasi",
      "Uji coba",
      "Ambang",
      "Kesiapan",
      "Apa yang masih perlu diperiksa ketika hasil uji mendekati ambang rilis?"
    ]
  ],
  "target": "#module > p",
  "fallback": "09",
  "moodle": [
    72412,
    72413,
    72414,
    72415,
    72416,
    72417,
    72418,
    72420,
    72421,
    72422,
    72423,
    72424,
    72425,
    72426
  ]
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const [course,about,goals,simSelector,extra] = ["Digitalisasi dan Smart Tourism", "Pelajari bagaimana data kunjungan, sensor, dan platform digital membantu pengelola destinasi merancang layanan yang mudah diakses.", ["Jelaskan perubahan proses layanan setelah digitalisasi.", "Petakan peran pelaku dan arus data dalam layanan wisata.", "Pilih platform yang sesuai dengan kebutuhan pengguna.", "Temukan jam sibuk dan tentukan respons terhadap antrean.", "Nilai keandalan pembacaan sensor sebelum mengambil keputusan.", "Sesuaikan kuota reservasi dengan kapasitas layanan.", "Tentukan kapan pertanyaan perlu diteruskan kepada petugas.", "Bandingkan kesiapan destinasi dalam menerapkan layanan digital.", "Tentukan kapan pengalaman AR atau VR membantu pengunjung.", "Pilih layanan yang menjaga privasi dan tetap mudah diakses.", "Ubah keluhan pengguna menjadi kebutuhan layanan.", "Urutkan fitur berdasarkan manfaat dan kendala penerapan.", "Hubungkan sumber data dengan komponen layanan.", "Pilih bukti yang menunjukkan apakah solusi digital berhasil."], ".demo-grid", false];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Pembaruan jam kunjungan",
    "clock file phone",
    "Petugas mengubah jam tutup menjadi 16.00.",
    "Portal diperbarui setelah verifikasi.",
    "PDF lama masih mencantumkan 17.00.",
    "Apa yang masih perlu dilakukan?",
    [
      "Terbitkan ulang PDF dan tandai masa berlakunya",
      "Ganti latar portal",
      "Anggap PDF ikut berubah",
      "Ubah foto lokasi"
    ],
    0,
    "Salinan statis tidak ikut berubah ketika informasi pada portal diperbarui."
  ],
  "02": [
    "Jalur wisata saat hujan",
    "route network phone",
    "Petugas mencatat penutupan jalur.",
    "Aplikasi destinasi menampilkan status baru.",
    "Mitra masih membaca salinan lokal.",
    "Apa yang memperkecil selisih informasi?",
    [
      "Tambah kanal yang dikelola terpisah",
      "Perbanyak salinan lama",
      "Hilangkan waktu pembaruan",
      "Gunakan status bersama dengan waktu pembaruan"
    ],
    3,
    "Sumber bersama mengurangi penyalinan ulang. Cap waktu membantu mitra memeriksa kebaruan data."
  ],
  "03": [
    "Penerimaan platform wisata",
    "ticket money chart",
    "Satu paket dijual Rp200.000.",
    "Platform memotong komisi 15%.",
    "Biaya pelaksanaan tur belum dicatat.",
    "Apa arti Rp170.000 dalam transaksi ini?",
    [
      "Nilai komisi",
      "Biaya operasional",
      "Penerimaan setelah komisi",
      "Laba bersih"
    ],
    2,
    "Komisi Rp30.000 menyisakan Rp170.000 sebelum biaya pelaksanaan tur."
  ],
  "04": [
    "Antrean Sabtu",
    "clock chart lens",
    "Tiga Sabtu biasa mencatat 28, 30, dan 32 menit.",
    "Saat festival antrean mencapai 70 menit.",
    "Rata-rata empat Sabtu menjadi 40 menit.",
    "Berapa median keempat pengamatan?",
    [
      "49 menit",
      "30 menit",
      "40 menit",
      "31 menit"
    ],
    3,
    "Dua nilai tengah adalah 30 dan 32. Rata-ratanya 31 menit, lebih rendah dari rata-rata seluruh data."
  ],
  "05": [
    "Pemantauan pejalan kaki",
    "network alert people",
    "Sensor mengirim hitungan terakhir.",
    "Sambungan kemudian terputus.",
    "Petugas menghitung 132 orang secara manual.",
    "Bagaimana menampilkan pembaruan ini?",
    [
      "Labeli sebagai bacaan sensor langsung",
      "Hapus tanda gangguan",
      "Tampilkan nol pengunjung",
      "Cantumkan sumber manual dan waktu hitung"
    ],
    3,
    "Ketiadaan kiriman baru tidak berarti jalur kosong. Asal dan waktu hitung menjaga kejelasan informasi."
  ],
  "06": [
    "Reservasi akomodasi",
    "museum phone ticket",
    "Tersedia sepuluh kamar.",
    "Situs menerima enam permintaan.",
    "Resepsionis menerima lima permintaan untuk malam yang sama.",
    "Berapa permintaan melebihi kapasitas bila semua disetujui?",
    [
      "5 kamar",
      "6 kamar",
      "1 kamar",
      "0 kamar"
    ],
    2,
    "Total sebelas permintaan untuk sepuluh kamar. Inventaris bersama membantu mencegah konfirmasi berlebih."
  ],
  "07": [
    "Bantuan aksesibilitas jalur",
    "talk lens check",
    "Pengunjung menanyakan jalur tanpa tangga.",
    "Rekaman akses belum diverifikasi.",
    "Petugas informasi tersedia.",
    "Respons chatbot mana yang paling tepat?",
    [
      "Jamin semua jalur dapat dilalui",
      "Tebak dari foto lama",
      "Jelaskan ketidakpastian dan tawarkan sambungan ke petugas",
      "Anggap jalur pasti tertutup"
    ],
    2,
    "Ketiadaan verifikasi belum mendukung kepastian. Petugas dapat memeriksa kondisi terkini."
  ],
  "09": [
    "Kesiapan dua destinasi",
    "network chart pin",
    "A memiliki skor koneksi 93 dan akses 43.",
    "B memiliki skor koneksi 60 dan akses 80.",
    "Kedua dimensi diberi bobot sama.",
    "Destinasi mana yang unggul dan berapa selisihnya?",
    [
      "A unggul 33 poin",
      "A unggul 2 poin",
      "B unggul 37 poin",
      "B unggul 2 poin"
    ],
    3,
    "Dengan bobot 50% untuk tiap dimensi, skor A adalah 68 dan B adalah 70."
  ],
  "10": [
    "Museum virtual",
    "museum phone people",
    "Pengunjung mengakses koleksi dari rumah.",
    "Ponsel tidak mendukung tampilan imersif.",
    "Tujuan kunjungan adalah memahami fungsi objek.",
    "Alternatif mana yang tetap memenuhi tujuan?",
    [
      "Sediakan petunjuk menuju pintu masuk",
      "Foto ringan dengan deskripsi fungsi dan audio opsional",
      "Tampilkan layar unduhan saja",
      "Wajibkan perangkat VR"
    ],
    1,
    "Deskripsi tetap menyampaikan fungsi koleksi pada perangkat biasa dan tidak memerlukan kehadiran fisik."
  ],
  "11": [
    "Layanan tanpa pelacakan",
    "lock chart talk",
    "Pengunjung membatasi data perangkat.",
    "Tim membutuhkan jumlah kunjungan per jam.",
    "Sebagian pengunjung memerlukan bantuan di loket.",
    "Konfigurasi mana yang sesuai?",
    [
      "Akses bantuan khusus pemilik akun",
      "Riwayat lokasi lengkap untuk semua",
      "Jejak tiap perangkat dan aplikasi wajib",
      "Hitungan agregat dan pilihan bantuan loket"
    ],
    3,
    "Jumlah per jam menjawab kebutuhan pemantauan. Loket mempertahankan akses bagi pengguna tanpa aplikasi."
  ],
  "12": [
    "Observasi di pintu masuk",
    "lens file people",
    "Tim mengamati satu sesi pagi.",
    "Beberapa orang menanyakan perubahan jam buka.",
    "Sesi sore belum diamati.",
    "Kesimpulan mana yang paling tepat?",
    [
      "Portal terbukti menjadi satu-satunya penyebab",
      "Ada indikasi kebutuhan informasi pada sesi pagi",
      "Sesi sore pasti identik",
      "Seluruh wisatawan pasti mengalami masalah"
    ],
    1,
    "Satu sesi memberikan petunjuk untuk ditelusuri. Variasi jam dan kelompok masih perlu diperiksa."
  ],
  "13": [
    "Rilis layanan dua minggu",
    "clock file check",
    "Keluhan utama menyangkut perubahan jadwal.",
    "Tim hanya dapat menuntaskan satu fitur.",
    "Petugas loket siap memeriksa jam buka.",
    "Apa yang paling relevan untuk rilis awal?",
    [
      "Peta 3D tanpa jadwal",
      "Jadwal tervalidasi dengan penanggung jawab",
      "Peringkat koleksi foto",
      "Avatar pengguna"
    ],
    1,
    "Prioritas mengikuti masalah yang diamati dan kapasitas memelihara informasi setelah rilis."
  ],
  "14": [
    "Informasi saat server putus",
    "server alert phone",
    "Jaringan gagal menghubungi server.",
    "Perangkat menyimpan jadwal dua hari lalu.",
    "Pengunjung ingin berangkat sekarang.",
    "Apa yang harus ditampilkan?",
    [
      "Status buka berdasarkan hari sebelumnya",
      "Label langsung untuk data lama",
      "Jam pasti tanpa tanggal",
      "Usia salinan dan cara memeriksa jadwal terkini"
    ],
    3,
    "Salinan lokal tetap berguna bila usia dan keterbatasannya terlihat jelas."
  ],
  "15": [
    "Pilot layanan digital",
    "chart alert check",
    "Ambang penyelesaian ditetapkan 90%.",
    "Peserta menyelesaikan 92% percobaan.",
    "Satu jalur pembaca layar gagal.",
    "Apa keputusan yang paling beralasan?",
    [
      "Keluarkan pengguna pembaca layar dari hasil",
      "Perbaiki jalur yang gagal dan uji kembali",
      "Rilis penuh karena rata-rata tinggi",
      "Turunkan ambang menjadi 80%"
    ],
    1,
    "Hasil agregat memenuhi target tetapi masih menyembunyikan hambatan bagi sebagian pengguna."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html#p09':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();
