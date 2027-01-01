// Kode wilayah plat nomor. Rujukan: Perpol No. 7 Tahun 2021.
// Nama "asal" harus unik, karena dipakai sebagai pilihan jawaban.
const DATA_PLAT = [
  { kode: "A", asal: "Banten", wilayah: "Jawa", celetukan: "Pulangnya bawa sate bandeng, ya." },
  { kode: "B", asal: "Jakarta dan sekitarnya", wilayah: "Jawa", celetukan: "Belum sah kalau belum kena macet." },
  { kode: "D", asal: "Bandung dan sekitarnya", wilayah: "Jawa", celetukan: "Tiap akhir pekan ketemu plat B terus." },
  { kode: "AB", asal: "Yogyakarta", wilayah: "Jawa", celetukan: "Monggo mampir, gudegnya masih anget." },
  { kode: "L", asal: "Surabaya", wilayah: "Jawa", celetukan: "Mantap, Rek! Rujak cingur satu." },
  { kode: "BK", asal: "Medan dan sekitarnya", wilayah: "Sumatera", celetukan: "Horas! Duriannya jangan ditaruh di bagasi." },
  { kode: "DK", asal: "Bali", wilayah: "Bali dan Nusa Tenggara", celetukan: "Pelan-pelan, awas canangnya keinjak." },
  { kode: "KT", asal: "Kalimantan Timur", wilayah: "Kalimantan", celetukan: "Mau ke IKN? Lurus aja, Bos." },
  { kode: "DD", asal: "Makassar dan sekitarnya", wilayah: "Sulawesi", celetukan: "Coto dulu, baru konro, baru pulang." },
  { kode: "PA", asal: "Papua", wilayah: "Papua", celetukan: "Papeda siap, kuah kuningnya menyusul." },

  // Sumatera
  { kode: "BL", asal: "Aceh", wilayah: "Sumatera", celetukan: "Ngopi dulu, urusan belakangan." },
  { kode: "BB", asal: "Tapanuli dan sekitarnya", wilayah: "Sumatera", celetukan: "Danau Toba jangan cuma difoto dari mobil." },
  { kode: "BA", asal: "Sumatera Barat", wilayah: "Sumatera", celetukan: "Rendangnya mau dibungkus berapa, Uda?" },
  { kode: "BM", asal: "Riau", wilayah: "Sumatera", celetukan: "Patin asam pedasnya nambah, Bang?" },
  { kode: "BP", asal: "Kepulauan Riau", wilayah: "Sumatera", celetukan: "Salah naik feri, tahu-tahu sampai Singapura." },
  { kode: "BH", asal: "Jambi", wilayah: "Sumatera", celetukan: "Yang nolak tempoyak, turun di sini." },
  { kode: "BG", asal: "Sumatera Selatan", wilayah: "Sumatera", celetukan: "Sarapan pempek, makan siang pempek." },
  { kode: "BD", asal: "Bengkulu", wilayah: "Sumatera", celetukan: "Kalau beruntung, Rafflesianya lagi mekar." },
  { kode: "BE", asal: "Lampung", wilayah: "Sumatera", celetukan: "Awas, gajahnya ikut antre feri." },
  { kode: "BN", asal: "Bangka Belitung", wilayah: "Sumatera", celetukan: "Martabaknya jangan dimakan sambil nyetir." },
];
