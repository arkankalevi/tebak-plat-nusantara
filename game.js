const JUMLAH_SOAL = 10;
const JUMLAH_PILIHAN = 4;
const HURUF_SERI = "ABCDEFGHJKLMNPQRSTUVWXYZ";

const el = (id) => document.getElementById(id);

let daftarSoal = [];
let indeks = 0;
let skor = 0;
let terjawab = 0;

function acakAngka(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Fisher-Yates: mengembalikan salinan array dengan urutan acak.
function acakUrutan(array) {
  const hasil = [...array];
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = acakAngka(0, i);
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

function buatNomorPlat(kode) {
  const huruf = () => HURUF_SERI[acakAngka(0, HURUF_SERI.length - 1)];
  return `${kode} ${acakAngka(1000, 9999)} ${huruf()}${huruf()}`;
}

// Plat berlaku 5 tahun, jadi tahunnya diambil dari tahun depan sampai 4 tahun setelahnya.
function buatMasaBerlaku() {
  const bulan = String(acakAngka(1, 12)).padStart(2, "0");
  const tahun = String((new Date().getFullYear() + acakAngka(1, 5)) % 100).padStart(2, "0");
  return `${bulan}·${tahun}`;
}

function buatPilihan(jawaban) {
  const pengecoh = acakUrutan(DATA_PLAT.filter((plat) => plat !== jawaban));
  return acakUrutan([jawaban, ...pengecoh.slice(0, JUMLAH_PILIHAN - 1)]);
}

function perbaruiStatus() {
  el("nomor-soal").textContent = `Soal ${indeks + 1}/${daftarSoal.length}`;
  el("skor").textContent = `Skor ${skor}`;
  el("jalan").max = daftarSoal.length;
  el("jalan").value = terjawab;
}

// Plat bergoyang seperti baru digantung, kecuali pemain meminta gerakan dikurangi.
function goyangkanPlat() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el("plat").animate(
    [0, 4, -3, 1.5, 0].map((sudut) => ({ transform: `rotate(${sudut}deg)` })),
    { duration: 600, easing: "ease-out" }
  );
}

function tampilkanSoal() {
  const jawaban = daftarSoal[indeks];
  const nomor = buatNomorPlat(jawaban.kode);

  el("plat-nomor").textContent = nomor;
  el("plat-masa").textContent = buatMasaBerlaku();
  el("plat").setAttribute("aria-label", `Plat nomor ${nomor}`);
  goyangkanPlat();
  el("celetukan").textContent = "";
  el("wilayah").textContent = "";
  el("lanjut").hidden = true;

  el("pilihan").replaceChildren(
    ...buatPilihan(jawaban).map((plat) => {
      const tombol = document.createElement("button");
      tombol.type = "button";
      tombol.className = "rambu";
      tombol.textContent = plat.asal;
      tombol.dataset.kode = plat.kode;
      tombol.addEventListener("click", () => jawab(tombol, jawaban));
      return tombol;
    })
  );
  perbaruiStatus();
}

function jawab(tombolDipilih, jawaban) {
  const benar = tombolDipilih.dataset.kode === jawaban.kode;
  if (benar) skor++;
  terjawab++;
  bunyikanJawaban(benar);

  for (const tombol of el("pilihan").children) {
    tombol.disabled = true;
    if (tombol.dataset.kode === jawaban.kode) tombol.classList.add("benar");
    else if (tombol === tombolDipilih) tombol.classList.add("salah");
    else tombol.classList.add("lain");
  }

  el("celetukan").textContent = benar
    ? `Bener! ${jawaban.celetukan}`
    : `Salah jalan. ${jawaban.kode} itu ${jawaban.asal}. ${jawaban.celetukan}`;

  el("wilayah").textContent = `Wilayah ${jawaban.wilayah}`;

  perbaruiStatus();
  el("lanjut").textContent = indeks + 1 < daftarSoal.length ? "Lanjut" : "Lihat hasil";
  el("lanjut").hidden = false;
  el("lanjut").focus();
}

function lanjut() {
  indeks++;
  if (indeks < daftarSoal.length) {
    tampilkanSoal();
    el("pilihan").firstElementChild.focus();
  } else {
    tampilkanHasil();
  }
}

function tampilkanHasil() {
  const persen = skor / daftarSoal.length;
  let pesan = "Kayaknya perlu lebih sering mudik.";
  if (persen === 1) pesan = "Sempurna. Kamu polisi lalu lintas, ya?";
  else if (persen >= 0.6) pesan = "Lumayan, sudah hafal jalan.";

  el("judul-akhir").textContent = `Skor akhir: ${skor} dari ${daftarSoal.length}`;
  el("pesan-akhir").textContent = pesan;
  el("nomor-soal").textContent = "Selesai";
  el("layar-main").hidden = true;
  el("layar-akhir").hidden = false;
  el("judul-akhir").focus();
}

function mulai() {
  daftarSoal = acakUrutan(DATA_PLAT).slice(0, JUMLAH_SOAL);
  indeks = 0;
  skor = 0;
  terjawab = 0;
  el("layar-akhir").hidden = true;
  el("layar-main").hidden = false;
  tampilkanSoal();
}

// Tombol 1 sampai 4 memilih jawaban sesuai urutannya.
document.addEventListener("keydown", (kejadian) => {
  if (kejadian.repeat || kejadian.ctrlKey || kejadian.altKey || kejadian.metaKey) return;
  if (el("layar-main").hidden || !/^[1-4]$/.test(kejadian.key)) return;
  el("pilihan").children[Number(kejadian.key) - 1]?.click();
});

el("lanjut").addEventListener("click", lanjut);
el("ulang").addEventListener("click", mulai);
mulai();
