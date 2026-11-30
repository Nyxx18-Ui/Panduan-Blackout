// v6 (30 Nov 2026): optimasi blackout: kursi yang keluar lalu masuk lagi lewat wing yang sama sekarang tetap di panggung dan digeser (BO 2, 9, 10).
//   Partisi disimpan di wing kanan, mimbar di tengah depan. seq = urutan pergantian tanpa blackout; inner/end = alur run & gun di dalam adegan.
// v5 (30 Nov 2026): musik & mimbar di dalam panggung, plang cafe digambar lagi (+ catatan), 2.4 pakai kursi panjang.
// v4 (30 Nov 2026): kotak musik lebih besar, PIC per barang, photobooth kotak kecil, 2.4 + 2 kursi, plang cafe jadi catatan.
// v3: mengikuti "RIncian Props.docx" + "doc - review props dramus.txt" (30 Nov 2026). Dipakai denah-properti-v3.html
// ===== DATA =====
// Kiri/kanan = dilihat dari AUDIENS. Panggung 900 x 380: Kiri 0-300, Tengah 300-600, Kanan 600-900. y kecil = belakang.
// y 380-455 = depan panggung (apron). Wing kiri = Pintu A, wing kanan = Pintu B.
// Tiap barang punya "rumah" di wing kiri (L) atau kanan (R): ia masuk dari dan keluar ke wing itu.
const HOME = {MM:'L', MAKAN:'L', TIRAI:'L', POHON:'R', MC1:'L', RK:'L', TPK:'L', LAMPU:'L', PART:'R', KASUR:'R', MC2:'R', FRAME:'R',
  PLANG:'R', MK1:'L', MK2:'R', L21:'R', MCF:'R', C21:'R', PLC:'R', PB:'L', KT1:'L', KT2:'R', C23:'R', C23B:'R', BANGKU:'L', ATM:'R', BC:'R', MIMBAR:'R'};
// 16 kursi: K1-K6, K13, K14 di wing kiri; K7-K12, K15, K16 di wing kanan
for (let i = 1; i <= 16; i++) HOME['K' + i] = i <= 6 || i === 13 || i === 14 ? 'L' : 'R';

// items: id -> [x, y, rotasi, tinggi-dari-lantai]. Kursi rotasi 0 = menghadap audiens.
// keep: barang yang TIDAK keluar saat pergantian ke adegan berikutnya (default: semua keluar, sesuai Rincian).
// bo: false = pergantian ke adegan berikutnya tanpa blackout. marks: [x, y, nomor urut]. arrows: [x1, y1, x2, y2].
const RUMAH = {MM:[420,215], K1:[385,160], K2:[455,160], K3:[330,215,-90], K4:[510,215,90], MAKAN:[420,215]};
const KELUARGA_KAMAR = {LAMPU:[95,235], MC1:[220,245], K1:[190,190], K2:[250,190], PART:[445,230],
  KASUR:[675,210], MC2:[815,255], FRAME:[815,255], K7:[770,255,-90]};
const KANTOR = {MK1:[300,220], MK2:[620,220], K1:[255,165], K2:[300,165], K3:[345,165], K7:[575,165], K8:[620,165], K9:[665,165], KT1:[300,220], KT2:[620,220]};
const TAMAN = {LAMPU:[150,220], BANGKU:[300,200]};
const S = [
 {code:'1.1', name:'Rumah: ruang makan (opening)', loc:{C:'Ruang makan', R:'Pohon Natal'},
  items:{...RUMAH, POHON:[600,215], TIRAI:[450,374]}, keep:['MM','K1','K2','K3','K4','MAKAN'],
  notes:['Preset sebelum opening (ensemble "Somewhere in My Memory"). Lampu OFF, proyektor ON untuk siluet.',
    'Kain putih ±3,7 m di tepi depan panggung, ditahan 2 tiang + pemberat di bawah.','Pohon Natal langsung di lantai, di kanan meja makan.','PIC kain putih + 2 tiang belum ada.'],
  hand:'HP adik, HP Revita, jam tangan bapak (lanjut ke 1.2)'},
 {code:'1.2', name:'Makan bersama', loc:{C:'Ruang makan'}, items:{...RUMAH}, keep:['K1','K2'],
  notes:['Layout sama dengan 1.1, tanpa kain putih, tiang, dan pohon Natal.','Blackout 2: 2 kursi makan TIDAK keluar, langsung digeser ke ruang keluarga 1.3. Hanya 2 kursi lain yang keluar.']},
 {code:'1.3', name:'Monang pergi', loc:{L:'Ruang keluarga', C:'Sekat kain', R:'Kamar Monang'},
  items:{...KELUARGA_KAMAR, RK:[220,245]}, bo:false,
  notes:['Tempat tidur = meja + sprei + bantal guling.',
    'Ke 1.4 TANPA blackout, berurutan: ① adegan kamar selesai, Monang menyeberang sekat → properti kamar keluar ke kanan. ② Monang dan keluarga ngobrol di ruang keluarga. ③ Keluarga menyeberang sekat ke bandara → properti ruang keluarga keluar ke kiri, sekat keluar ke kanan, plang bandara masuk dari kanan.'],
  seq:[{label:'Monang menyeberang sekat: properti kamar keluar', out:['KASUR','MC2','FRAME','K7']},
       {label:'Monang dan keluarga ngobrol di ruang keluarga', wait:2.5},
       {label:'Ke bandara: ruang keluarga + sekat keluar, plang masuk', out:['LAMPU','MC1','RK','K1','K2','PART'], in:['PLANG']}],
  hand:'duffle bag, 2–3 pakaian (kamar) · amplop (ruang keluarga)'},
 {code:'1.4', name:'Berangkat: bandara', loc:{R:'Plang bandara'}, items:{PLANG:[690,350]}, keep:['PLANG'],
  notes:['Plang dibuat kecil (±1 m) supaya tidak terlihat besar sendiri. Depan: Bandara Kualanamu, belakang: JAKARTA.',
    'Saat blackout, plang tidak keluar: cukup dibalik ke sisi JAKARTA untuk 2.1 (sesuai Rincian Props).'],
  seq:[{label:'Plang dibalik ke sisi JAKARTA (tidak keluar)', wait:2}]},
 {code:'2.1', name:'Jakarta (run & gun, dengan ensemble)', run:true, end:['PLANG'],
  inner:[{label:'① Bivi & Melvin bernyanyi: kantor masuk dari kanan', in:['MK2','L21','K7']},
         {label:'Meja kantor + laptop keluar ke kanan, kursinya digeser ke cafe', out:['MK2','L21'], mv:{K7:[515,250,90]}},
         {label:'② Cafe disusun di tengah, 3 kursi lagi masuk dari kanan', in:['MCF','C21','PLC','K8','K9','K10']},
         {label:'③ Cafe keluar ke kanan', out:['MCF','C21','PLC','K7','K8','K9','K10']},
         {label:'④ Photobooth masuk dari kiri', in:['PB']},
         {label:'Photobooth keluar ke kiri. Tinggal plang JAKARTA', out:['PB']}], loc:{L:'Photobooth', C:'Cafe', R:'Kantor'},
  items:{PB:[150,250], MCF:[450,250], C21:[450,252], PLC:[450,222], K8:[420,195], K9:[480,195], K10:[385,250,-90],
         MK2:[790,250], L21:[790,252], K7:[790,195], PLANG:[690,350]},
  marks:[[870,150,1],[450,120,2],[560,330,3],[240,185,4]], arrows:[[770,195,540,250]],
  flow:'Alur di dalam adegan, tanpa blackout: ① kantor masuk dari kanan saat Bivi & Melvin bernyanyi; meja kantor keluar lagi ke kanan, kursinya digeser ke cafe (panah). ② cafe disusun di tengah, 3 kursi lagi masuk dari kanan. ③ cafe keluar ke kanan. ④ photobooth masuk dari kiri, lalu keluar lagi ke kiri.', notes:['Blackout 4: tinggal plang Jakarta yang keluar. Videotron: jalanan SCBD.','Plang CAFE (ditempel di meja cafe) sudah digambar, tapi perlu dikonfirmasi lagi dengan tim acara.'],
  hand:'celemek pelayan + kertas pesanan · kamera + tongsis, memotret dari belakang/atas photobooth'},
 {code:'2.2', name:'Harus keliatan berhasil: kantor', loc:{C:'Kantor (2 meja berjarak)'}, items:{...KANTOR},
  notes:['2 meja kantor diberi jarak di tengah.','Suasana menuju sore, lanjut ke transisi taman.','PIC laptop + berkas belum ada (berbeda dengan 2.7).'],
  hand:'tas kerja Monang (laptop, HP, berkas) · iPad senior'},
 {code:'Tr.2.2', name:'Transisi 2.2: taman (sore hari)', loc:{L:'Taman'}, items:{...TAMAN},
  notes:['Layout sama dengan 2.8: hanya lampu + kursi panjang.','Lampu ini sama dengan lampu ruang keluarga.'],
  hand:'tas kerja Monang, tas kerja Bona'},
 {code:'2.3', name:'Coba dulu: cafe', loc:{C:'Cafe (2 meja berhadapan)'},
  items:{MK1:[390,260,90], MK2:[510,260,90], K1:[335,205,-90], K2:[335,260,-90], K3:[335,315,-90],
         K7:[565,205,90], K8:[565,260,90], K9:[565,315,90], K4:[450,165], C23:[390,260], C23B:[510,260]},
  notes:['2 meja kantor dipakai jadi meja cafe: dipisah dengan jarak di tengah, saling berhadapan.','7 kursi: 3 kiri, 3 kanan, 1 di belakang (cast manajer investasi).'],
  hand:'tas manajer investasi'},
 {code:'2.4', name:'Mulai terjebak: taman + ATM', loc:{L:'Taman', R:'Bilik ATM'}, items:{LAMPU:[150,220], BANGKU:[300,215], ATM:[800,330]},
  notes:['Lampu + kursi panjang + bilik ATM. ATM di kanan depan, di dalam panggung.','Posisi kursi panjang menyesuaikan latihan.','PIC kursi panjang belum ada.'],
  hand:'HP Monang, HP Melvin'},
 {code:'2.5', name:'Telefon terakhir: kamar Jakarta', loc:{R:'Kamar Monang'},
  items:{KASUR:[675,210], MC2:[815,255], FRAME:[815,255], K7:[770,255,-90]},
  notes:['Sama dengan kamar di 1.3.','Bapak menelepon sambil berdiri di samping panggung.','Blackout 9: kursi kamar TIDAK keluar, digeser ke titik lampu sorot 2.6.'],
  keep:['K7'], hand:'HP Monang, HP Bapak'},
 {code:'2.6', name:'All in (lampu sorot)', loc:{C:'Lampu sorot'}, items:{MCF:[450,230], K7:[425,175], K8:[475,175]},
  notes:['Bukan di cafe: videotron hitam, lampu panggung OFF, hanya lampu sorot.','Posisi meja + 2 kursi mengikuti titik lampu sorot (di gambar: tengah).','Blackout 10: 2 kursi TIDAK keluar, digeser ke meja kantor kanan 2.7. Hanya meja cafe yang keluar.'],
  keep:['K7','K8'], hand:'HP Monang · iPad investasi (pakai iPad senior)'},
 {code:'2.7', name:'Semuanya hilang: kantor', loc:{C:'Kantor (2 meja berjarak)'}, items:{...KANTOR},
  notes:['Sama dengan 2.2.'], hand:'HP Bivi, HP Melvin, HP Monang'},
 {code:'2.8', name:'Wejangan dari sahabat lama: taman', loc:{L:'Taman'}, items:{...TAMAN},
  notes:['Kursi panjang + lampu taman.'], hand:'tas kerja Monang, tas kerja Bona'},
 {code:'2.9', name:'Momen terendah (dengan ensemble)', loc:{C:'Panggung kosong'}, items:{},
  notes:['Tanpa properti. Solo Monang "It Is Well".'], hand:'HP Monang'},
 {code:'2.10', name:'Panggilan yang terlambat', loc:{L:'Rumah kampung', C:'Sekat kain', R:'Kamar Jakarta'},
  items:{...KELUARGA_KAMAR, TPK:[220,245]},
  notes:['Layout sama dengan 1.3. Lampu panggung OFF.','PIC bingkai foto belum ada.'], hand:'amplop kosong, duffle bag, HP Monang, HP Mama'},
 {code:'3.1', name:'Yang tinggal (dengan ensemble)', loc:{L:'Ruang keluarga'}, items:{BANGKU:[300,200], BC:[300,200]},
  notes:['Kursi panjang ditutup cover supaya terlihat seperti sofa.'], hand:'3 ulos berduka'},
 {code:'3.2', name:'Rakit kembali: gereja', loc:{C:'Gereja (ensemble di sisi kanan)'},
  items:{K1:[135,225], K2:[185,225], K3:[235,225], K4:[285,225], K5:[135,275], K6:[185,275], K13:[235,275], K14:[285,275],
         K7:[590,225], K8:[640,225], K9:[690,225], K10:[740,225], K11:[590,275], K12:[640,275], K15:[690,275], K16:[740,275], MIMBAR:[450,330]},
  keep:['K1','K2','K3','K4'],
  notes:['16 kursi biasa: 8 kiri, 8 kanan, masing-masing 2 baris × 4. Mimbar di tengah depan, di lorong antara 2 blok kursi.','Saat blackout, 4 kursi baris depan kiri tidak keluar: digeser ke meja makan penutup.']},
 {code:'3.3', name:'Penutup: ruang makan (dengan ensemble)', loc:{C:'Ruang makan', R:'Pohon Natal'}, items:{...RUMAH, POHON:[600,215]},
  notes:['Set makan lengkap untuk 4 orang. Tempat ayah tertata, tapi kursinya kosong.','PIC meja makan belum ada.','Blackout akhir: MC menutup dramus, blackman tarik keluar semua properti, siap Joyful.']},
];

const NAME = {mk:'meja kantor', k:'kursi', MM:'meja makan', MC1:'meja pendek ruang keluarga', MC2:'meja kecil samping kasur', MCF:'meja cafe',
  KASUR:'tempat tidur (meja + sprei + bantal guling)', PART:'sekat kain + 2 tiang', TIRAI:'kain putih ±3,7 m + 2 tiang + pemberat', POHON:'pohon Natal (di lantai)',
  MAKAN:'set makan 4 orang: taplak, piring, alat makan, gelas, piring lauk, tempat nasi + centong',
  LAMPU:'lampu berdiri (ruang keluarga = taman)', RK:'taplak + vas bunga', TPK:'taplak meja', FRAME:'bingkai foto',
  PLANG:'plang Kualanamu / Jakarta (±1 m)', PB:'photobooth (diangkat 2 orang)', PLC:'plang CAFE (perlu konfirmasi)',
  C21:'cup kopi / Aqua kecil', L21:'laptop', KT1:'laptop + berkas', KT2:'2 laptop + berkas + iPad senior',
  C23:'taplak cafe + cup kopi', C23B:'cup kopi', BANGKU:'kursi panjang', ATM:'bilik ATM', BC:'cover kursi panjang (jadi sofa)', MIMBAR:'mimbar'};
const type = id => /^MK/.test(id) ? 'mk' : /^K\d/.test(id) ? 'k' : id;
const group = (ids, pic) => { const c = {}; ids.forEach(id => { const t = type(id); c[t] = (c[t] || 0) + 1; });
  return Object.entries(c).map(([t, n]) => (['mk','k'].includes(t) ? n + ' ' + NAME[t] : NAME[t]) + (pic && pic[t] ? ` <b class="pic">(${pic[t]})</b>` : '')); };
// pic.geser = PIC untuk kursi yang digeser (kalau beda dengan PIC kursi yang masuk)
const gpic = pic => pic && pic.geser ? {...pic, k: pic.geser} : pic;
const list = (ids, cls, pic) => ids.length ? `<ul class="${cls}">${group(ids, pic).map(x => `<li>${x}</li>`).join('')}</ul>` : '<div class="none">Tidak ada</div>';

// Barang berbentuk kotak: [lebar, dalam, warna, label, tinggi, gaya (box|sign|panel)]
const BOX = {MC1:[60,46,'#e9d2a6','MEJA PENDEK',40,'box'], MC2:[50,40,'#e9d2a6','MEJA KECIL',45,'box'], MCF:[60,50,'#e9d2a6','MEJA CAFE',55,'box'],
  KASUR:[150,70,'#f3eefa','TEMPAT TIDUR',50,'box'], BANGKU:[170,34,'#e9d2a6','KURSI PANJANG',34,'box'],
  ATM:[80,56,'#cfd8e3','ATM',150,'box'], MIMBAR:[64,48,'#c9a66b','MIMBAR',100,'box'], PB:[96,32,'#f0d7e6','PHOTOBOOTH',60,'box'],
  TIRAI:[440,8,'#ffffff','KAIN PUTIH',170,'panel'], PLANG:[110,10,'#8b5a3c','PLANG',115,'sign'], PLC:[48,6,'#f6dfae','CAFE',85,'sign']};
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
  if (isBig(id)) return table(x, y, r, col, id === 'MM' ? 'MEJA MAKAN' : 'MEJA KANTOR');
  if (BOX[t]) { const [w, h, fill, label] = BOX[t], inside = h >= 30 && !/^MC/.test(t);
    const posts = id === 'TIRAI' ? [-w/2, w/2].map(dx => `<circle cx="${dx}" r="7" fill="#fff" stroke="${col}" stroke-width="2.4"/>`).join('') : '';
    return `<g transform="translate(${x} ${y}) rotate(${r || 0})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${col}" stroke-width="2.4"/>${posts}
      <text y="${inside ? 4 : h/2 + 13}" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">${/^PL/.test(id) ? 'PLANG ' + (id === 'PLANG' ? '' : label) : label}</text></g>`; }
  if (id === 'BC') return `<rect x="${x-92}" y="${y-24}" width="184" height="48" rx="8" fill="#b7a4dc" opacity=".55" stroke="${col}" stroke-width="2"/>
    <text x="${x}" y="${y+38}" text-anchor="middle" font-size="11" font-weight="700" fill="${col}">BED COVER</text>`;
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
const order = id => isBig(id) || BOX[type(id)] ? 0 : type(id) === 'k' ? 2 : 1;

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
  ['L','R'].forEach(s => { g += wingArrow(s, 'in', inn.filter(id => HOME[id] === s).length) + wingArrow(s, 'out', out.filter(id => HOME[id] === s).length); });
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
  const top = id => id === 'MAKAN' || !!SET[id] || (it[id][3] || 0) > 0;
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
