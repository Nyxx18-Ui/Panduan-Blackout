// v7 (14 Des 2026): mengikuti "Hasil Revisi Doc Terakhir.pdf" (run sheet tim acara + coretan review) + jawaban konfirmasi.
//   Meja makan jadi tempat tidur (disimpan di wing kanan), meja ruang keluarga = meja kantor, meja pohon Natal dipakai lagi,
//   set yang cuma di satu sisi dipindah ke tengah (Tr.2.2, 2.5, 2.8, 3.1), 2.3 meja bentuk V, 3.1 = 3 kursi + cover ulos.
//   PIC boleh per barang (id) atau per jenis; po = PIC khusus saat barang KELUAR; from/to = sisi wing masuk/keluar khusus adegan itu.
// v6 (30 Nov 2026): optimasi blackout: kursi yang keluar lalu masuk lagi lewat wing yang sama sekarang tetap di panggung dan digeser (BO 2, 9, 10).
// ===== DATA =====
// Kiri/kanan = dilihat dari AUDIENS. Panggung 900 x 380: Kiri 0-300, Tengah 300-600, Kanan 600-900. y kecil = belakang.
// y 380-455 = depan panggung (apron). Wing kiri = Pintu A, wing kanan = Pintu B.
// Tiap barang punya "rumah" di wing kiri (L) atau kanan (R): ia masuk dari dan keluar ke wing itu (kecuali from/to di adegan).
const HOME = {MM:'R', MAKAN:'R', TIRAI:'L', POHON:'R', MPN:'R', RK:'L', TPK:'L', LAMPU:'L', PART:'R', KASUR:'R', MC2:'R', FRAME:'R',
  PLANG:'R', MK1:'L', MK2:'R', L21:'R', MCF:'L', C21:'L', PB:'L', KT1:'L', KT2:'R', C23:'L', C23B:'R', BANGKU:'L', ATM:'R', BC:'R', MIMBAR:'R'};
// 16 kursi: K1-K6, K13, K14 di wing kiri; K7-K12, K15, K16 di wing kanan
for (let i = 1; i <= 16; i++) HOME['K' + i] = i <= 6 || i === 13 || i === 14 ? 'L' : 'R';
const pk = (ids, name) => Object.fromEntries(ids.map(id => [id, name]));

// items: id -> [x, y, rotasi, tinggi-dari-lantai, label]. Kursi rotasi 0 = menghadap audiens.
// keep: barang yang TIDAK keluar saat pergantian ke adegan berikutnya (default: semua keluar).
// bo: false = pergantian ke adegan berikutnya tanpa blackout. brk = sesudah adegan ada toilet break. marks: [x, y, nomor urut]. arrows: [x1, y1, x2, y2].
const RUMAH = {MM:[420,215], MAKAN:[420,215]};
const KELUARGA = {LAMPU:[90,240], MK1:[215,260,0,0,'MEJA KELUARGA'], K1:[185,198], K2:[245,198]};
const KAMAR = {MM:[680,210,0,0,'TEMPAT TIDUR'], KASUR:[680,210], K7:[778,255,-90], MC2:[830,255], FRAME:[830,255]};
const KANTOR = {MK1:[300,220], MK2:[620,220], K1:[255,165], K2:[300,165], K3:[345,165], K7:[575,165], K8:[620,165], K9:[665,165], KT1:[300,220], KT2:[620,220]};
const TAMAN_TENGAH = {LAMPU:[345,220], BANGKU:[490,215]};
const S = [
 {code:'1.1', name:'Rumah: ruang makan (opening)', loc:{C:'Ruang makan', R:'Pohon Natal'},
  items:{...RUMAH, K1:[385,160], K2:[455,160], K3:[330,215,-90], K7:[510,215,90], MPN:[600,215], POHON:[600,215,0,45], TIRAI:[450,374]},
  keep:['MM','K1','K2','K3','K7','MAKAN'],
  notes:['Preset sebelum opening (ensemble "Somewhere in My Memory"). Lampu OFF, proyektor ON untuk siluet.',
    'Kain putih ±3,7 m di tepi depan panggung, ditahan 2 tiang + pemberat di bawah.','Pohon Natal kecil di atas meja kecil, di kanan meja makan.',
    'Meja makan + set makan disimpan di wing kanan, karena sesudah 1.2 meja makan jadi tempat tidur di kamar (kanan).'],
  hand:'HP adik, HP Revita, jam tangan bapak (lanjut ke 1.2)'},
 {code:'1.2', name:'Makan bersama', loc:{C:'Ruang makan'}, items:{...RUMAH, K1:[385,160], K2:[455,160], K3:[330,215,-90], K7:[510,215,90]},
  keep:['MM','K1','K2','K7'],
  notes:['Layout sama dengan 1.1, tanpa kain putih, tiang, pohon Natal, dan mejanya.',
    'Blackout 2: meja makan TIDAK keluar, digeser ke kanan jadi tempat tidur (ditambah sprei + bantal guling). 2 kursi digeser ke ruang keluarga, 1 kursi ke kamar, hanya 1 kursi yang keluar.']},
 {code:'1.3', name:'Monang pergi', loc:{L:'Ruang keluarga', C:'Sekat kain', R:'Kamar Monang'},
  items:{...KELUARGA, RK:[215,260], PART:[445,230], ...KAMAR}, bo:false, keep:['LAMPU','MK1','RK','K1','K2','PART'],
  notes:['Tempat tidur = meja makan + sprei + bantal guling. Meja ruang keluarga = meja kantor; taplaknya dipegang orang lain.',
    'Ke 1.3b TANPA blackout: Monang pindah dari kamar (kanan) ke ruang keluarga (kiri) → properti kamar keluar ke kanan dan plang masuk dari kanan. Ruang keluarga + sekat tetap.'],
  hand:'duffle bag, 2–3 pakaian (kamar) · amplop (ruang keluarga)'},
 {code:'1.3b', name:'Monang pergi (lanjutan): ke bandara', loc:{L:'Ruang keluarga', C:'Sekat kain', R:'Plang bandara'},
  items:{...KELUARGA, RK:[215,260], PART:[445,230], PLANG:[690,350]}, bo:false, keep:['PLANG'],
  notes:['Monang dan keluarga ngobrol di ruang keluarga, plang sudah berdiri di kanan.',
    'Ke 1.4 TANPA blackout: Monang ke bandara (kanan) → properti ruang keluarga keluar ke kiri, sekat keluar ke kanan. Plang tetap.']},
 {code:'1.4', name:'Berangkat: bandara', loc:{R:'Plang bandara'}, items:{PLANG:[690,350]}, keep:['PLANG'],
  notes:['Plang dibuat kecil (±1 m) supaya tidak terlihat besar sendiri. Depan: Bandara Kualanamu (Medan), belakang: JAKARTA.',
    'Saat blackout, plang tidak keluar: cukup dibalik dari sisi Medan ke sisi JAKARTA untuk 2.1.'],
  seq:[{label:'Plang dibalik dari Medan ke JAKARTA (tidak keluar)', wait:2}]},
 {code:'2.1', name:'Jakarta (run & gun, dengan ensemble)', run:true, end:['PLANG'],
  inner:[{label:'① Bivi & Melvin bernyanyi: kantor masuk dari kanan', in:['MK2','L21','K7']},
         {label:'Semua properti kantor keluar ke kanan', out:['MK2','L21','K7']},
         {label:'② Cafe masuk dari kiri: 1 meja + 2 kursi, disusun di tengah', in:['MCF','C21','K5','K6']},
         {label:'③ Cafe keluar ke kanan', out:['MCF','C21','K5','K6']},
         {label:'④ Photobooth masuk dari kiri', in:['PB']},
         {label:'Photobooth keluar ke kiri. Tinggal plang JAKARTA', out:['PB']}], loc:{L:'Photobooth', C:'Cafe', R:'Kantor'},
  from:{MCF:'L', C21:'L', K5:'L', K6:'L'}, to:{MCF:'R', C21:'R', K5:'R', K6:'R'},
  items:{PB:[150,250], MCF:[450,250], C21:[450,252], K6:[420,195], K5:[480,195], MK2:[790,250], L21:[790,252], K7:[790,195], PLANG:[690,350]},
  marks:[[870,150,1],[450,120,2],[560,330,3],[240,185,4]],
  flow:'Alur di dalam adegan, tanpa blackout: ① kantor masuk dari kanan saat Bivi & Melvin bernyanyi, lalu SEMUA properti kantor (meja, laptop, kursi) keluar lagi ke kanan. ② cafe masuk dari KIRI: 1 meja + 2 kursi, disusun di tengah. ③ cafe keluar ke KANAN. ④ photobooth masuk dari kiri, lalu keluar lagi ke kiri.',
  notes:['Blackout 4: tinggal plang Jakarta yang keluar. Videotron: jalanan SCBD.','Tidak ada plang kantor dan plang cafe. Penanda "kantor" sudah ditempel di meja kantor jauh hari, tidak perlu disiapkan.',],
  hand:'celemek pelayan + kertas pesanan · kamera + tongsis, memotret dari belakang/atas photobooth'},
 {code:'2.2', name:'Harus keliatan berhasil: kantor', loc:{C:'Kantor (2 meja berjarak)'}, items:{...KANTOR},
  notes:['2 meja kantor diberi jarak di tengah.','Suasana menuju sore, lanjut ke transisi taman.','Masuk setelah blackout, keluar semua (tidak ada yang tinggal).'],
  hand:'tas kerja Monang (laptop, HP, berkas) · iPad senior'},
 {code:'Tr.2.2', name:'Transisi 2.2: taman (sore hari)', loc:{C:'Taman'}, items:{...TAMAN_TENGAH},
  notes:['Layout sama dengan 2.8: hanya lampu + kursi panjang, di tengah.','Lampu ini sama dengan lampu ruang keluarga.'],
  hand:'tas kerja Monang, tas kerja Bona'},
 {code:'2.3', name:'Coba dulu: cafe', loc:{C:'Cafe (2 meja bentuk V)', R:'Photobooth'},
  items:{MK1:[395,255,-70], MK2:[505,255,70], K1:[362,200,-70], K2:[348,238,-70], K3:[334,276,-70],
         K7:[538,200,70], K8:[552,238,70], K9:[566,276,70], K4:[450,160], C23:[395,255], C23B:[505,255], PB:[735,150]},
  notes:['2 meja kantor dipakai jadi meja cafe, disusun membentuk huruf V (ujung belakang lebih dekat).','7 kursi: 3 kiri, 3 kanan, 1 di belakang (cast manajer investasi).',
    'Photobooth di kanan belakang, dipakai aktor (improvisasi).'],
  hand:'tas manajer investasi'},
 {code:'2.4', name:'Mulai terjebak: taman + ATM', loc:{L:'Taman', R:'Bilik ATM'}, items:{LAMPU:[150,220], BANGKU:[300,215], ATM:[800,330]},
  notes:['Lampu + kursi panjang + bilik ATM. ATM di kanan depan, di dalam panggung.','Posisi kursi panjang menyesuaikan latihan.'],
  hand:'HP Monang, HP Melvin'},
 {code:'2.5', name:'Telefon terakhir: kamar Jakarta', loc:{C:'Kamar Monang'},
  items:{MM:[420,210,0,0,'TEMPAT TIDUR'], KASUR:[420,210], K7:[517,255,-90], MC2:[568,255], FRAME:[568,255]},
  notes:['Sama dengan kamar di 1.3, tapi di tengah.','Bapak menelepon sambil berdiri di samping panggung.','Blackout 9: hanya tempat tidur (+ bingkai foto) yang keluar. Meja kecil + kursi tetap, digeser untuk 2.6.'],
  keep:['MC2','K7'], hand:'HP Monang, HP Bapak'},
 {code:'2.6', name:'All in (lampu sorot)', loc:{C:'Lampu sorot'}, items:{MC2:[450,240], K7:[400,240,-90], K8:[500,240,90]},
  notes:['Bukan di cafe: videotron hitam, lampu panggung OFF, hanya lampu sorot.','Meja = meja kecil kamar, di tengah. 2 kursi di kiri dan kanan meja, saling berhadapan.',
    'Blackout 10: 2 kursi TIDAK keluar, digeser ke meja kantor kanan 2.7. Hanya mejanya yang keluar.'],
  keep:['K7','K8'], hand:'HP Monang · iPad investasi (pakai iPad senior)'},
 {code:'2.7', name:'Semuanya hilang: kantor', loc:{C:'Kantor (2 meja berjarak)'}, items:{...KANTOR},
  notes:['Sama dengan 2.2. Masuk 2 meja + 4 kursi (2 kursi sudah ada dari 2.6).'], hand:'HP Bivi, HP Melvin, HP Monang'},
 {code:'2.8', name:'Wejangan dari sahabat lama: taman', loc:{C:'Taman'}, items:{...TAMAN_TENGAH},
  notes:['Kursi panjang + lampu taman, di tengah.'], hand:'tas kerja Monang, tas kerja Bona'},
 {code:'2.9', name:'Momen terendah (dengan ensemble)', loc:{C:'Panggung kosong'}, items:{}, brk:true,
  notes:['Tanpa properti. Solo Monang "It Is Well".','Sesudah 2.9 ada TOILET BREAK: set 2.10 disiapkan selama break.'], hand:'HP Monang'},
 {code:'2.10', name:'Panggilan yang terlambat', loc:{L:'Rumah kampung', C:'Sekat kain', R:'Kamar Jakarta'},
  items:{...KELUARGA, TPK:[215,260], PART:[445,230], ...KAMAR}, keep:['K1','K2'],
  notes:['Layout sama dengan 1.3. Lampu panggung OFF.','Blackout 14: semua keluar kecuali 2 kursi ruang keluarga (digeser untuk 3.1).'],
  hand:'amplop kosong, duffle bag, HP Monang, HP Mama'},
 {code:'3.1', name:'Yang tinggal (dengan ensemble)', loc:{C:'Ruang keluarga'}, items:{K1:[400,200], K2:[450,200], K3:[500,200], BC:[450,200]},
  keep:['K1','K2','K3'],
  notes:['3 kursi berjajar di tengah, ditutup cover ulos supaya terlihat seperti sofa.','Blackout 15: cover keluar, 3 kursi tetap dan digeser jadi kursi gereja.'],
  hand:'3 ulos berduka'},
 {code:'3.2', name:'Rakit kembali: gereja', loc:{C:'Gereja (ensemble di sisi kanan)'},
  items:{K1:[135,225], K2:[185,225], K3:[235,225], K4:[285,225], K5:[135,275], K6:[185,275], K13:[235,275], K14:[285,275],
         K7:[590,225], K8:[640,225], K9:[690,225], K10:[740,225], K11:[590,275], K12:[640,275], K15:[690,275], K16:[740,275], MIMBAR:[665,330]},
  keep:['K1','K2','K3','K4'],
  notes:['16 kursi biasa: 8 kiri, 8 kanan, masing-masing 2 baris × 4. 3 kursi dari 3.1 + 13 kursi masuk.','Mimbar kecil di kanan depan, di depan blok kursi kanan (bukan di samping kursi).',
    'Blackout 16: 4 kursi baris depan kiri tidak keluar, digeser ke meja makan penutup. 12 kursi keluar: 4 ke sisi pemusik (kiri, disusun), 8 ke kanan.']},
 {code:'3.3', name:'Penutup: ruang makan (dengan ensemble)', loc:{C:'Ruang makan', R:'Pohon Natal'},
  items:{MM:[420,215], K1:[385,160], K2:[455,160], K3:[330,215,-90], K4:[510,215,90], MPN:[600,215], POHON:[600,215,0,45]},
  notes:['Meja makan + 4 kursi + pohon Natal di atas meja kecil. Kursi ayah kosong.','Tidak ada set makan di meja: gelas dan alat makan kecil dibawa cast dari wing kanan.',
    'Blackout akhir: MC menutup dramus, blackman tarik keluar semua properti, siap Joyful.']},
];

const NAME = {mk:'meja kantor', k:'kursi', MM:'meja makan', MC2:'meja kecil samping kasur', MCF:'meja cafe', MPN:'meja kecil pohon Natal',
  KASUR:'sprei + bantal guling (meja makan jadi tempat tidur)', PART:'sekat kain + 2 tiang', TIRAI:'kain putih ±3,7 m + 2 tiang + pemberat', POHON:'pohon Natal kecil',
  MAKAN:'set makan 4 orang: taplak, piring, alat makan, gelas, piring lauk, tempat nasi + centong',
  LAMPU:'lampu berdiri (ruang keluarga = taman)', RK:'taplak + vas bunga', TPK:'taplak meja', FRAME:'bingkai foto',
  PLANG:'plang Kualanamu (Medan) / Jakarta (±1 m)', PB:'photobooth (diangkat 2 orang)',
  C21:'cup kopi / Aqua kecil', L21:'laptop', KT1:'laptop + berkas', KT2:'2 laptop + berkas + iPad senior',
  C23:'taplak cafe + cup kopi', C23B:'cup kopi', BANGKU:'kursi panjang', ATM:'bilik ATM', BC:'cover ulos (3 kursi jadi sofa)', MIMBAR:'mimbar kecil'};
const type = id => /^MK/.test(id) ? 'mk' : /^K\d/.test(id) ? 'k' : id;
// PIC dicari per barang dulu (pic.K7), lalu per jenis (pic.k). Barang sejenis dengan PIC berbeda ditulis terpisah.
const pk1 = (id, pic) => pic ? pic[id] ?? pic[type(id)] ?? '' : '';
const group = (ids, pic) => { const c = {}; ids.forEach(id => { const t = type(id), p = pk1(id, pic); (c[t + '|' + p] ||= {t, p, n: 0}).n++; });
  return Object.values(c).map(({t, p, n}) => (['mk','k'].includes(t) ? n + ' ' + NAME[t] : NAME[t]) + (p ? ` <b class="pic">(${p})</b>` : '')); };
// pic.geser = PIC untuk kursi yang digeser (kalau beda dengan PIC kursi yang masuk)
const gpic = pic => pic && pic.geser ? {...pic, k: pic.geser} : pic;
// PIC saat barang keluar dari adegan sc (po menimpa pic)
const opic = sc => sc && {...sc.pic, ...sc.po};
// Sisi wing: masuk ke adegan sc / keluar dari adegan sc (from/to menimpa HOME)
const sideIn = (sc, id) => sc?.from?.[id] || HOME[id], sideOut = (sc, id) => sc?.to?.[id] || HOME[id];
const list = (ids, cls, pic) => ids.length ? `<ul class="${cls}">${group(ids, pic).map(x => `<li>${x}</li>`).join('')}</ul>` : '<div class="none">Tidak ada</div>';

// Barang berbentuk kotak: [lebar, dalam, warna, label, tinggi, gaya (box|sign|panel)]
const BOX = {MPN:[44,40,'#e9d2a6','MEJA',45,'box'], MC2:[50,40,'#e9d2a6','MEJA KECIL',45,'box'], MCF:[60,50,'#e9d2a6','MEJA CAFE',55,'box'],
  BANGKU:[170,34,'#e9d2a6','KURSI PANJANG',34,'box'],
  ATM:[80,56,'#cfd8e3','ATM',150,'box'], MIMBAR:[46,34,'#c9a66b','MIMBAR',90,'box'], PB:[96,32,'#f0d7e6','PHOTOBOOTH',60,'box'],
  TIRAI:[440,8,'#ffffff','KAIN PUTIH',170,'panel'], PLANG:[110,10,'#8b5a3c','PLANG',115,'sign']};
// Barang kecil di atas meja/kursi: [jumlah kotak kecil, warna, tinggi meja]
const SET = {C21:[3,'#8a5a3c',55], L21:[1,'#555',57], KT1:[2,'#555',57], KT2:[4,'#555',57], C23:[3,'#8a5a3c',57], C23B:[3,'#8a5a3c',57],
  RK:[2,'#d46a8c',41], TPK:[1,'#d46a8c',41], FRAME:[1,'#7a5233',46], BC:[0,'',36]};

// ===== GAMBAR =====
const COL = {in:'#2f8053', mv:'#b9800d', stay:'#2b2a33', out:'#c22f36'};
function chair(x, y, r, col){
  return `<g transform="translate(${x} ${y}) rotate(${r || 0})" stroke="${col}" stroke-linecap="round" fill="none">
    <path d="M-10 -9V11M10 -9V11M-10 2H10" stroke-width="3.4"/><path d="M-12 -14H12" stroke-width="5.5"/></g>`;
}
const isBig = id => type(id) === 'mk' || id === 'MM';
function table(x, y, r, col, label){
  const w = 140, h = 60;
  return `<g transform="translate(${x} ${y}) rotate(${r || 0})">
    <rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="3" fill="#e9d2a6" stroke="${col}" stroke-width="2.6"/>
    <text y="${r ? 14 : h/2 + 13}" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">${label}</text></g>`;
}
function setMakan(x, y, col, n, lauk){
  let s = '';
  [-48,-16,16,48].slice(0, n).forEach(dx => {
    s += `<circle cx="${x+dx}" cy="${y-8}" r="8.5" fill="#fff" stroke="${col}" stroke-width="1.6"/>`;
    s += `<circle cx="${x+dx+11}" cy="${y-21}" r="3.6" fill="#cfe9f7" stroke="${col}" stroke-width="1.2"/>`;
  });
  lauk.forEach(dx => s += `<circle cx="${x+dx}" cy="${y+15}" r="${lauk.length > 1 ? 7 : 8}" fill="#f6dfae" stroke="${col}" stroke-width="1.4"/>`);
  return s;
}
function lamp(x, y, col, label){
  return `<g transform="translate(${x} ${y})"><circle cy="-34" r="22" fill="#ffe28a" opacity=".45"/>
    <rect x="-3" y="-26" width="6" height="56" fill="${col}"/><rect x="-14" y="30" width="28" height="6" rx="2" fill="${col}"/>
    <circle cy="-34" r="10" fill="#ffd54a" stroke="${col}" stroke-width="2.4"/>
    <text y="52" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">${label}</text></g>`;
}
function tree(x, y, col, label){
  return `<g transform="translate(${x} ${y})"><rect x="-5" y="24" width="10" height="12" fill="#7a5233"/>
    <path d="M0 -38L-30 26H30Z" fill="#2f8053" stroke="${col}" stroke-width="2.4"/>
    <circle cx="-8" cy="0" r="3" fill="#c22f36"/><circle cx="9" cy="12" r="3" fill="#e6b422"/><circle cx="2" cy="-16" r="3" fill="#c22f36"/>
    <path d="M0 -50l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="#e6b422"/>
    <text y="50" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">${label}</text></g>`;
}
function draw(id, p, col){
  const [x, y, r] = p, t = type(id);
  if (t === 'k') return chair(x, y, r, col);
  if (isBig(id)) return table(x, y, r, col, p[4] || (id === 'MM' ? 'MEJA MAKAN' : 'MEJA KANTOR'));
  if (id === 'KASUR') return `<rect x="${x-62}" y="${y-24}" width="124" height="48" rx="6" fill="#f3eefa" stroke="${col}" stroke-width="2"/><rect x="${x+30}" y="${y-18}" width="22" height="36" rx="5" fill="#fff" stroke="${col}" stroke-width="1.6"/>`;
  if (BOX[t]) { const [w, h, fill, label] = BOX[t], inside = h >= 30 && !/^MC/.test(t);
    const posts = id === 'TIRAI' ? [-w/2, w/2].map(dx => `<circle cx="${dx}" r="7" fill="#fff" stroke="${col}" stroke-width="2.4"/>`).join('') : '';
    return `<g transform="translate(${x} ${y}) rotate(${r || 0})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${col}" stroke-width="2.4"/>${posts}
      <text y="${inside ? 4 : h/2 + 13}" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">${/^PL/.test(id) ? 'PLANG ' + (id === 'PLANG' ? '' : label) : label}</text></g>`; }
  if (id === 'BC') return `<rect x="${x-92}" y="${y-24}" width="184" height="48" rx="8" fill="#b7a4dc" opacity=".55" stroke="${col}" stroke-width="2"/>
    <text x="${x}" y="${y+38}" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">COVER ULOS</text>`;
  if (SET[id]) { const [n, c] = SET[id];
    return Array.from({length: n}, (_, i) => `<rect x="${x + (i - (n-1)/2) * 13 - 4.5}" y="${y-8}" width="9" height="9" rx="1.5" fill="${c}" stroke="${col}" stroke-width="1.2"/>`).join(''); }
  if (id === 'PART') return `<rect x="${x-4}" y="${y-110}" width="8" height="220" rx="2" fill="#d9cdea" stroke="${col}" stroke-width="2.2"/>
    <circle cx="${x}" cy="${y-110}" r="7" fill="#fff" stroke="${col}" stroke-width="2.4"/><circle cx="${x}" cy="${y+110}" r="7" fill="#fff" stroke="${col}" stroke-width="2.4"/>
    <text transform="translate(${x+18} ${y}) rotate(90)" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">SEKAT KAIN</text>`;
  if (id === 'MAKAN') return setMakan(x, y, col, 4, [-14, 14]);
  if (id === 'LAMPU') return lamp(x, y, col, 'LAMPU');
  if (id === 'POHON') return tree(x, y, col, '');
  return '';
}
// Tanda "keluar setelah adegan": garis merah putus-putus mengelilingi barang
function halo(id, [x, y, r]){
  const t = type(id), st = `fill="none" stroke="${COL.out}" stroke-width="2" stroke-dasharray="5 4"`;
  if (t === 'k') return `<circle cx="${x}" cy="${y}" r="21" ${st}/>`;
  if (isBig(id)) return `<rect x="${x-78}" y="${y-38}" width="156" height="76" rx="6" ${st} transform="rotate(${r||0} ${x} ${y})"/>`;
  if (BOX[t]) { const [w, h] = BOX[t]; return `<rect x="${x-w/2-9}" y="${y-h/2-9}" width="${w+18}" height="${h+18}" rx="6" ${st} transform="rotate(${r||0} ${x} ${y})"/>`; }
  if (id === 'BC') return `<rect x="${x-100}" y="${y-32}" width="200" height="64" rx="10" ${st}/>`;
  if (SET[id]) return `<rect x="${x - SET[id][0]*6.5 - 6}" y="${y-13}" width="${SET[id][0]*13 + 12}" height="19" rx="6" ${st}/>`;
  if (id === 'PART') return `<rect x="${x-14}" y="${y-122}" width="44" height="244" rx="6" ${st}/>`;
  if (id === 'LAMPU') return `<rect x="${x-46}" y="${y-62}" width="92" height="124" rx="10" ${st}/>`;
  if (id === 'POHON') return `<circle cx="${x}" cy="${y-6}" r="48" ${st}/>`;
  return `<rect x="${x-62}" y="${y-30}" width="124" height="58" rx="8" ${st}/>`;
}
// Satu panah besar per wing per arah
function wingArrow(side, dir, n){
  if (!n) return '';
  const col = dir === 'in' ? COL.in : COL.out, y = dir === 'in' ? 200 : 290;
  const outer = side === 'L' ? -118 : 1018, inner = side === 'L' ? -4 : 904;
  const [x1, x2] = dir === 'in' ? [outer, inner] : [inner, outer];
  const cx = side === 'L' ? -72 : 972;
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="9" marker-end="url(#${dir === 'in' ? 'ai' : 'ao'})"/>
    <text x="${cx}" y="${y-16}" text-anchor="middle" font-size="14" font-weight="800" fill="${col}">${dir === 'in' ? 'MASUK' : 'KELUAR'}</text>
    <text x="${cx}" y="${y+28}" text-anchor="middle" font-size="12" font-weight="600" fill="${col}">${n} barang</text>`;
}
const snow = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="2" stroke-linecap="round" fill="none"><path d="M0 -10V10M-8.7 -5L8.7 5M-8.7 5L8.7 -5M-3 -10L0 -7L3 -10M-3 10L0 7L3 10"/></g>`;
const order = id => id === 'BC' ? 3 : isBig(id) || BOX[type(id)] ? 0 : type(id) === 'k' ? 2 : 1;

// prev = barang adegan sebelumnya yang tetap tinggal (keep); selain itu semua keluar saat blackout.
function stageSVG(sc, prev, next){
  const it = sc.items, ids = Object.keys(it), keep = sc.keep || [];
  const inn = ids.filter(id => !prev[id]), out = next ? ids.filter(id => !(keep.includes(id) && next[id])) : [];
  const moved = ids.filter(id => prev[id] && (prev[id][0] !== it[id][0] || prev[id][1] !== it[id][1] || (prev[id][2]||0) !== (it[id][2]||0)));
  let g = `<defs>${[['ai',COL.in],['ao',COL.out],['am',COL.mv]].map(([n,c]) => `<marker id="${n}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>`;
  // dinding belakang + videotron
  g += `<rect x="-135" y="-45" width="1170" height="40" rx="6" fill="#1d5c3a"/>`;
  g += `<rect x="150" y="-40" width="600" height="30" rx="3" fill="#8d8d94"/><text x="450" y="-20" text-anchor="middle" font-size="13" letter-spacing="4" font-weight="700" fill="#fff">VIDEOTRON</text>`;
  g += snow(-100, -25, .9, '#f6edd5') + snow(1000, -25, .9, '#f6edd5');
  g += `<rect x="-135" y="0" width="125" height="380" fill="#f6edd5"/><rect x="910" y="0" width="125" height="380" fill="#f6edd5"/>`;
  [[-72,'WING KIRI','lewat Pintu A'],[972,'WING KANAN','lewat Pintu B']].forEach(([x, a, b]) =>
    g += `<text x="${x}" y="352" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="1.5" fill="#1d5c3a">${a}</text><text x="${x}" y="369" text-anchor="middle" font-size="12" font-weight="600" fill="#1d5c3a">${b}</text>`);
  [['L',0,'KIRI'],['C',300,'TENGAH'],['R',600,'KANAN']].forEach(([k,x,n]) => {
    g += `<rect x="${x}" y="0" width="300" height="380" fill="${k === 'C' ? '#fffaf0' : '#fffdf8'}"/>`;
    g += `<text x="${k === 'L' ? 255 : x+150}" y="22" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="2" fill="#c99a2e">${n}</text>`;
    if (sc.loc[k]) g += `<text x="${k === 'L' ? 255 : x+150}" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="#9e1b24">${sc.loc[k]}</text>`;
  });
  g += `<rect x="0" y="0" width="900" height="380" fill="none" stroke="#9e1b24" stroke-width="3"/>`;
  g += `<line x1="300" y1="0" x2="300" y2="380" stroke="#c99a2e" stroke-width="1.5" stroke-dasharray="8 6"/><line x1="600" y1="0" x2="600" y2="380" stroke="#c99a2e" stroke-width="1.5" stroke-dasharray="8 6"/>`;
  // elemen tetap venue: area musik (pojok kiri belakang), pohon Natal besar (pojok kanan belakang)
  g += `<rect x="0" y="0" width="210" height="150" fill="#5b5b63"/><text x="105" y="82" text-anchor="middle" font-size="18" font-weight="800" letter-spacing="2" fill="#fff">MUSIK</text>`;
  g += `<g opacity=".45">${tree(845, 62, '#55555c', '')}</g><text x="845" y="118" text-anchor="middle" font-size="9" font-weight="700" fill="#77777e">POHON NATAL TETAP</text>`;
  // depan panggung
  g += `<rect x="-135" y="384" width="1170" height="56" fill="#ece7dd"/>`;
  g += `<text x="-72" y="416" text-anchor="middle" font-size="12" font-weight="700" fill="#8a8579">PADUS</text><text x="972" y="416" text-anchor="middle" font-size="12" font-weight="700" fill="#8a8579">PADUS</text>`;
  g += `<text x="150" y="434" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="#8a8579">DEPAN PANGGUNG</text>`;
  g += `<rect x="-135" y="446" width="1170" height="40" rx="6" fill="#9e1b24"/><text x="450" y="472" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="8" fill="#fff">AUDIENS</text>`;
  g += snow(80, 466, .8, '#ffe7a6') + snow(820, 466, .8, '#ffe7a6');
  [...ids].sort((a, b) => order(a) - order(b)).forEach(id => g += draw(id, it[id], inn.includes(id) ? COL.in : moved.includes(id) ? COL.mv : COL.stay));
  out.forEach(id => g += halo(id, it[id]));
  (sc.arrows || []).forEach(([x1, y1, x2, y2]) => g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL.mv}" stroke-width="4" stroke-dasharray="10 6" marker-end="url(#am)"/>`);
  (sc.marks || []).forEach(([x, y, n]) => g += `<circle cx="${x}" cy="${y}" r="15" fill="#1d5c3a"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${n}</text>`);
  if (!ids.length) g += `<text x="450" y="200" text-anchor="middle" font-size="22" font-weight="700" fill="#b9b2a2">PANGGUNG KOSONG</text>`;
  ['L','R'].forEach(s => { g += wingArrow(s, 'in', inn.filter(id => sideIn(sc, id) === s).length) + wingArrow(s, 'out', out.filter(id => sideOut(sc, id) === s).length); });
  return {svg: `<svg class="stage" viewBox="-140 -50 1180 540" font-family="Segoe UI, Arial, sans-serif">${g}</svg>`, inn, out, moved};
}

// ===== TAMPAK DARI AUDIENS =====
// Proyeksi sederhana: x sama dengan denah (sejajar), belakang lebih kecil & lebih tinggi.
const P = (x, y, h = 0) => { const k = .78 + .22 * y / 380, sc = .72 + .28 * y / 380; return [450 + (x - 450) * k, 110 + y * 190 / 380 - h * sc * 1.3]; };
const rot = (x, y, dx, dy, r) => { const a = (r || 0) * Math.PI / 180; return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; };
const poly = (pts, fill, col, w = 1.6) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
const seg = (a, b, col, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const txt = (p, s, col, size = 11) => `<text x="${p[0]}" y="${p[1] + size/3}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${col}">${s}</text>`;
function boxFront(t, x, y, r, col, fillOver, labelCol){
  const [W, D, fill0, label, H, style] = BOX[t], fill = fillOver || fill0, w = W/2, d = D/2;
  const p = (dx, dy, h) => { const [a, b] = rot(x, y, dx, dy, r); return P(a, b, h); };
  if (style === 'sign') {
    const legs = W > 100 ? [-w * .8, w * .8] : [0];
    return legs.map(dx => seg(p(dx, 0, 0), p(dx, 0, H - 40), col, 2.4)).join('') +
      poly([p(-w,0,H-40), p(w,0,H-40), p(w,0,H), p(-w,0,H)], fill, col, 1.8) + txt(p(0, 0, H - 20), label, labelCol || '#fff', W > 100 ? 13 : 9);
  }
  if (style === 'panel') return (t === 'TIRAI' ? [-w, w].map(dx => seg(p(dx,0,0), p(dx,0,H+10), col, 4)).join('') : '') + `<g opacity="${t === 'TIRAI' ? .45 : 1}">` + poly([p(-w,0,0), p(w,0,0), p(w,0,H), p(-w,0,H)], fill, col, 2) + '</g>' + txt(p(0, 0, H - 18), label, labelCol || col);
  const front = Math.abs(r || 0) === 90 ? [p(-w,-d,0), p(-w,d,0), p(-w,d,H), p(-w,-d,H)] : [p(-w,d,0), p(w,d,0), p(w,d,H), p(-w,d,H)];
  return poly([p(-w,-d,H), p(w,-d,H), p(w,d,H), p(-w,d,H)], fill, col) + poly(front, fill, col) +
    (H >= 30 && !/^MC/.test(t) ? txt(p(0, d, H / 2), label, labelCol || col) : '');
}
function front(id, [x, y, r, z], col){
  const t = type(id), F = 1.2, c = (dx, dy, h) => { const [a, b] = rot(x, y, dx * F, dy * F, r); return P(a, b, h); };
  const sq = (w, d) => [[-w,-d],[w,-d],[w,d],[-w,d]];
  if (t === 'k') {
    const legs = sq(10, 10).map(([dx, dy]) => seg(c(dx, dy, 0), c(dx, dy, 30), col, 2.2)).join('');
    const seat = poly(sq(12, 12).map(([dx, dy]) => c(dx, dy, 30)), '#f3e3c3', col);
    const back = poly([c(-12,-12,30), c(12,-12,30), c(12,-12,66), c(-12,-12,66)], '#e3cb9c', col);
    return legs + (rot(x, y, 0, -12, r)[1] > y ? seat + back : back + seat);
  }
  if (isBig(id)) return sq(65, 25).map(([dx, dy]) => seg(c(dx, dy, 0), c(dx, dy, 50), col, 2.6)).join('') +
      poly(sq(70, 30).map(([dx, dy]) => c(dx, dy, 50)), '#c9a66b', col) + poly(sq(70, 30).map(([dx, dy]) => c(dx, dy, 56)), '#e9d2a6', col);
  if (BOX[t]) return boxFront(t, x, y, r, col, null, /^PL/.test(id) && id !== 'PLANG' ? '#5a3b1c' : null);
  if (id === 'KASUR') return poly(sq(62, 24).map(([dx, dy]) => P(x + dx, y + dy, 58)), '#f3eefa', col) + poly([[30,-18],[52,-18],[52,18],[30,18]].map(([dx, dy]) => P(x + dx, y + dy, 64)), '#fff', col, 1.2);
  if (id === 'BC') return poly(sq(92, 21).map(([dx, dy]) => P(x + dx, y + dy, 37)), '#b7a4dc', col);
  if (SET[id]) { const [n, cc, h] = SET[id];
    return Array.from({length: n}, (_, i) => { const p = P(x + (i - (n-1)/2) * 13, y, h + 1); return `<rect x="${p[0]-3.5}" y="${p[1]-9}" width="7" height="9" rx="1.5" fill="${cc}" stroke="${col}" stroke-width="1"/>`; }).join(''); }
  if (id === 'MAKAN') {
    let g = ''; const n = 4;
    [-48,-16,16,48].slice(0, n).forEach(dx => { const p = c(dx, -10, 57); g += `<ellipse cx="${p[0]}" cy="${p[1]}" rx="8" ry="3" fill="#fff" stroke="${col}" stroke-width="1.3"/>`;
      const q = c(dx + 11, -18, 57); g += `<rect x="${q[0]-3}" y="${q[1]-9}" width="6" height="9" fill="#cfe9f7" stroke="${col}" stroke-width="1"/>`; });
    [-14, 14].forEach(dx => { const p = c(dx, 12, 57); g += `<ellipse cx="${p[0]}" cy="${p[1]-2}" rx="7" ry="4" fill="#f6dfae" stroke="${col}" stroke-width="1.2"/>`; });
    return g;
  }
  if (id === 'PART') { const p = (dy, h) => P(x, y + dy, h);
    return seg(p(-110, 0), p(-110, 130), col, 3) + seg(p(110, 0), p(110, 130), col, 3) +
      `<g opacity=".85">${poly([p(-110,10), p(110,10), p(110,120), p(-110,120)], '#d9cdea', col, 2)}</g>` + txt(p(0, 138), 'SEKAT KAIN', col, 12); }
  const [X, Y] = P(x, y, z || 0), sc = (.72 + .28 * y / 380) * 1.3;
  if (id === 'POHON') return `<g transform="translate(${X} ${Y}) scale(${sc * .75})"><rect x="-6" y="-18" width="12" height="18" fill="#7a5233"/>
      <path d="M0 -118L-32 -14H32Z" fill="#2f8053" stroke="${col}" stroke-width="2.4"/><circle cx="-10" cy="-40" r="4" fill="#c22f36"/><circle cx="11" cy="-28" r="4" fill="#e6b422"/><circle cx="3" cy="-70" r="4" fill="#c22f36"/>
      <path d="M0 -132l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z" fill="#e6b422"/></g>`;
  if (id === 'LAMPU') return `<g transform="translate(${X} ${Y}) scale(${sc})"><circle cy="-140" r="24" fill="#ffe28a" opacity=".5"/><rect x="-3" y="-130" width="6" height="128" fill="${col}"/>
      <rect x="-14" y="-6" width="28" height="6" rx="2" fill="${col}"/><circle cy="-140" r="11" fill="#ffd54a" stroke="${col}" stroke-width="2.4"/></g>`;
  return '';
}
function frontSVG(sc, r){
  const it = sc.items, ids = Object.keys(it);
  let g = `<rect x="-140" y="0" width="1180" height="350" fill="#fffdf8"/>`;
  g += `<rect x="${P(0,0)[0]}" y="18" width="${P(900,0)[0] - P(0,0)[0]}" height="92" fill="#efe6d2"/>`;
  g += `<rect x="${P(150,0)[0]}" y="34" width="${P(750,0)[0] - P(150,0)[0]}" height="56" rx="3" fill="#8d8d94"/><text x="450" y="67" text-anchor="middle" font-size="13" letter-spacing="4" font-weight="700" fill="#fff">VIDEOTRON</text>`;
  g += `<polygon points="0,18 ${P(0,0)[0]},18 ${P(0,0).join(',')} ${P(0,380).join(',')}" fill="#f6edd5"/><polygon points="900,18 ${P(900,0)[0]},18 ${P(900,0).join(',')} ${P(900,380).join(',')}" fill="#f6edd5"/>`;
  g += `<polygon points="${[P(0,0),P(900,0),P(900,380),P(0,380)].map(p => p.join(',')).join(' ')}" fill="#fffaf0" stroke="#9e1b24" stroke-width="2.5"/>`;
  [300,600].forEach(x => g += `<line x1="${P(x,0)[0]}" y1="${P(x,0)[1]}" x2="${P(x,380)[0]}" y2="${P(x,380)[1]}" stroke="#c99a2e" stroke-width="1.5" stroke-dasharray="8 6"/>`);
  g += `<g opacity=".45">${front('POHON', [850,62,0,0], '#55555c')}</g>`;
  g += `<rect x="-140" y="312" width="1180" height="36" fill="#ece7dd"/><rect x="0" y="300" width="900" height="12" fill="#c9a66b" stroke="#9e1b24" stroke-width="1.5"/>`;
  [[150,'KIRI'],[450,'TENGAH'],[750,'KANAN']].forEach(([x, n]) => g += `<text x="${x}" y="336" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="2" fill="#c99a2e">${n}</text>`);
  g += `<rect x="-140" y="0" width="1180" height="18" fill="#1d5c3a"/><text x="450" y="13.5" text-anchor="middle" font-size="11" letter-spacing="4" font-weight="700" fill="#f6edd5">BELAKANG PANGGUNG</text>`;
  [[-140,'WING KIRI'],[900,'WING KANAN']].forEach(([x, n]) => g += `<path d="M${x} 18h140v294h-140z" fill="#9e1b24"/>` +
    [20,50,80,110].map(d => `<path d="M${x+d} 18v294" stroke="#7d141c" stroke-width="3"/>`).join('') +
    `<text x="${x+70}" y="215" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="1.5" fill="#ffe7a6">${n}</text>`);
  // area musik di pojok kiri belakang (menutupi sebagian wing kiri)
  g += poly([P(0,0,70), P(210,0,70), P(210,150,70), P(0,150,70)], '#6c6c74', '#3d3d44') + poly([P(0,150,0), P(210,150,0), P(210,150,70), P(0,150,70)], '#5b5b63', '#3d3d44') +
    txt(P(105,150,35), 'MUSIK', '#fff', 15);
  const top = id => ['MAKAN','KASUR','BC'].includes(id) || !!SET[id] || (it[id][3] || 0) > 0;
  [...ids].sort((a, b) => it[a][1] - it[b][1] || top(a) - top(b)).forEach(id =>
    g += front(id, it[id], r.inn.includes(id) ? COL.in : r.moved.includes(id) ? COL.mv : COL.stay));
  return `<svg class="stage" viewBox="-140 0 1180 350" font-family="Segoe UI, Arial, sans-serif">${g}</svg>`;
}

// Rangkaian lampu Natal di kaki halaman
const lights = (() => { const c = ['#c22f36','#e6b422','#2f8053','#3a6fb0']; let s = '<path d="M0 4 ' ;
  for (let i = 0; i <= 56; i++) s += `Q${i*20+10} ${i%2?2:8} ${i*20+20} 4 `;
  s += '" stroke="#1d5c3a" stroke-width="1.2" fill="none"/>';
  for (let i = 0; i < 56; i++) s += `<ellipse cx="${i*20+10}" cy="${i%2?8:10}" rx="3.2" ry="4.4" fill="${c[i%4]}"/>`;
  return `<svg class="lights" viewBox="0 0 1130 16" preserveAspectRatio="none">${s}</svg>`; })();
const holly = `<svg width="46" height="34" viewBox="0 0 46 34"><path d="M22 18C14 6 4 8 2 4c4 10 2 14 6 20 4-4 9-2 14-6z" fill="#2f8053" stroke="#f6edd5" stroke-width="1"/><path d="M24 18c8-12 18-10 20-14-4 10-2 14-6 20-4-4-9-2-14-6z" fill="#2f8053" stroke="#f6edd5" stroke-width="1"/><circle cx="20" cy="22" r="4" fill="#e23b3b"/><circle cx="27" cy="22" r="4" fill="#e23b3b"/><circle cx="23.5" cy="16" r="4" fill="#e23b3b"/></svg>`;
