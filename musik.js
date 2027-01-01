// Backsound ala gamelan yang dibuat langsung oleh browser, tanpa file audio.
const KUNCI_MUSIK = "tebak-plat:musik";
const VOLUME = 0.35;
const LAMA_REDUP = 0.4; // detik untuk mengeraskan atau mengecilkan musik
const TEMPO = 0.3; // detik per ketukan
const NADA_DASAR = 294;
// Slendro: lima nada dengan jarak hampir sama dalam satu oktaf (satuan sen).
const SLENDRO = [0, 240, 480, 720, 960];

// Angka = nada slendro (0-4, 5 ke atas berarti oktaf berikutnya), null = diam.
const SARON = [
  4, null, 3, 4, 2, null, 3, null, 1, 2, 3, 1, 0, null, null, null,
  2, null, 3, 2, 4, null, 5, null, 4, 3, 2, 3, 1, null, 0, null,
];
const BONANG = [7, 5, 8, 5, 7, 5, 9, 7];
const KENDANG = ["dung", null, null, "tak", null, "tak", "dung", null];

let audio = null;
let keluaran = null;
let ketukan = 0;
let waktuBerikutnya = 0;
let penjadwal = null;
let penunda = null;

function frekuensi(nada) {
  const oktaf = Math.floor(nada / SLENDRO.length);
  return NADA_DASAR * 2 ** (oktaf + SLENDRO[nada % SLENDRO.length] / 1200);
}

function bunyi(frek, waktu, lama, keras, frekAkhir = frek) {
  const osilator = audio.createOscillator();
  const volume = audio.createGain();
  osilator.frequency.setValueAtTime(frek, waktu);
  osilator.frequency.exponentialRampToValueAtTime(frekAkhir, waktu + lama);
  volume.gain.setValueAtTime(0.0001, waktu);
  volume.gain.exponentialRampToValueAtTime(keras, waktu + 0.008);
  volume.gain.exponentialRampToValueAtTime(0.0001, waktu + lama);
  osilator.connect(volume).connect(keluaran);
  osilator.start(waktu);
  osilator.stop(waktu + lama);
}

// Bilah logam: nada utama ditambah nada tinggi yang cepat hilang.
function bilah(frek, waktu, lama, keras) {
  bunyi(frek, waktu, lama, keras);
  bunyi(frek * 2.76, waktu, lama * 0.35, keras * 0.3);
}

function gong(waktu) {
  bunyi(73.5, waktu, 4, 0.5);
  bunyi(75, waktu, 4, 0.3); // selisih tipis supaya suaranya berombak
  bunyi(147, waktu, 2, 0.12);
}

function mainkanKetukan(i, waktu) {
  const saron = SARON[i % SARON.length];
  if (saron !== null) bilah(frekuensi(saron), waktu, 1.1, 0.3);
  bilah(frekuensi(BONANG[i % BONANG.length]), waktu, 0.4, 0.06);

  const kendang = KENDANG[i % KENDANG.length];
  if (kendang === "dung") bunyi(150, waktu, 0.28, 0.35, 75);
  if (kendang === "tak") bunyi(420, waktu, 0.07, 0.14, 240);

  if (i % 16 === 0) gong(waktu);
}

// Menjadwalkan nada sedikit lebih awal supaya temponya stabil.
function jadwalkan() {
  while (waktuBerikutnya < audio.currentTime + 0.3) {
    mainkanKetukan(ketukan, waktuBerikutnya);
    ketukan = (ketukan + 1) % SARON.length;
    waktuBerikutnya += TEMPO;
  }
}

// Dua nada naik untuk jawaban benar, dua nada turun untuk jawaban salah.
function bunyikanJawaban(benar) {
  if (penjadwal === null) return;
  const nada = benar ? [7, 9] : [2, 0];
  nada.forEach((n, i) => bilah(frekuensi(n), audio.currentTime + 0.02 + i * 0.14, 0.7, 0.5));
}

function perbaruiTombolMusik() {
  const menyala = penjadwal !== null;
  const tombol = document.getElementById("musik");
  tombol.textContent = menyala ? "Musik nyala" : "Musik mati";
  tombol.setAttribute("aria-pressed", String(menyala));
}

function ubahVolume(tujuan) {
  const sekarang = audio.currentTime;
  keluaran.gain.cancelScheduledValues(sekarang);
  keluaran.gain.setValueAtTime(keluaran.gain.value, sekarang);
  keluaran.gain.linearRampToValueAtTime(tujuan, sekarang + LAMA_REDUP);
}

function nyalakanMusik() {
  if (penjadwal !== null) return;
  if (!audio) {
    audio = new AudioContext();
    keluaran = audio.createGain();
    keluaran.gain.value = 0;
    keluaran.connect(audio.destination);
  }
  clearTimeout(penunda);
  audio.resume();
  ubahVolume(VOLUME);
  waktuBerikutnya = audio.currentTime + 0.05;
  jadwalkan();
  penjadwal = setInterval(jadwalkan, 100);
  perbaruiTombolMusik();
}

function matikanMusik() {
  if (penjadwal === null) return;
  clearInterval(penjadwal);
  penjadwal = null;
  ubahVolume(0);
  penunda = setTimeout(() => audio.suspend(), LAMA_REDUP * 1000);
  perbaruiTombolMusik();
}

// Penyimpanan browser bisa diblokir, jadi kegagalannya diabaikan.
function bacaPilihanMusik() {
  try { return localStorage.getItem(KUNCI_MUSIK); } catch { return null; }
}

function simpanPilihanMusik(nilai) {
  try { localStorage.setItem(KUNCI_MUSIK, nilai); } catch { /* tidak apa-apa */ }
}

const tombolMusik = document.getElementById("musik");

tombolMusik.addEventListener("click", () => {
  if (penjadwal === null) {
    nyalakanMusik();
    simpanPilihanMusik("nyala");
  } else {
    matikanMusik();
    simpanPilihanMusik("mati");
  }
});

// Browser melarang suara sebelum ada klik, jadi musik mulai saat pemain pertama kali menekan sesuatu.
document.addEventListener("click", (kejadian) => {
  if (kejadian.target !== tombolMusik && bacaPilihanMusik() !== "mati") nyalakanMusik();
}, { once: true });

// Musik berhenti sementara saat tab ditinggalkan.
let lanjutSaatKembali = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    lanjutSaatKembali = penjadwal !== null;
    matikanMusik();
  } else if (lanjutSaatKembali) {
    nyalakanMusik();
  }
});
