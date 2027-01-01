# Roadmap Januari 2027

Target: 500 kontribusi GitHub pada 31 Januari. Posisi pada 2 Januari: 130.

Satu kotak di bawah ini sama dengan satu commit. Rencana 3 sampai 31 Januari berisi 13 commit per hari, total 377.

| Sampai tanggal | Perkiraan total |
|---|---|
| 2 Jan | 145 |
| 7 Jan | 210 |
| 14 Jan | 301 |
| 21 Jan | 392 |
| 28 Jan | 483 |
| 31 Jan | 522 |

## Aturan

- Setiap commit mengubah sesuatu yang nyata. Tidak ada commit kosong atau tanggal yang dimundurkan.
- Jalankan `node --test` sebelum push.
- Sebelum push, ganti semua `?v=` di `index.html` dengan bulan dan tanggal hari itu, misalnya `?v=0103`.
- Centang tugas di commit yang sama, jangan dibuat commit terpisah.
- Push sebelum tengah malam. Kalau ada hari yang terlewat, kerjakan sisanya di hari berikutnya.
- Kode plat dan fakta daerah dicek dulu ke sumber tepercaya.

## Sudah selesai

- [x] 1 Jan: game dasar, 10 kode plat, skor, README
- [x] 2 Jan: 10 plat Sumatera
- [x] 2 Jan: latar pemandangan nusantara dan backsound gamelan
- [x] 2 Jan: tes data, ikon, wilayah, bilah kemajuan, plat bergoyang, pintasan keyboard, bunyi jawaban

## 3 Jan: Plat Jawa Barat dan Jawa Tengah

- [ ] feat: plat E
- [ ] feat: plat F
- [ ] feat: plat T
- [ ] feat: plat Z
- [ ] feat: plat G
- [ ] feat: plat H
- [ ] feat: plat K
- [ ] feat: plat R
- [ ] feat: plat AA
- [ ] feat: plat AD
- [ ] feat: satu ronde selalu memuat minimal 3 wilayah berbeda
- [ ] test: nama asal tidak lebih dari 28 huruf supaya muat di rambu
- [ ] docs: daftar kode Jawa di README

## 4 Jan: Plat Jawa Timur dan Nusa Tenggara

- [ ] feat: plat M
- [ ] feat: plat N
- [ ] feat: plat P
- [ ] feat: plat S
- [ ] feat: plat W
- [ ] feat: plat AE
- [ ] feat: plat AG
- [ ] feat: plat DR
- [ ] feat: plat EA
- [ ] feat: plat DH
- [ ] feat: plat EB
- [ ] feat: plat ED
- [ ] docs: daftar kode Bali dan Nusa Tenggara di README

## 5 Jan: Plat Kalimantan dan Sulawesi

- [ ] feat: plat KB
- [ ] feat: plat DA
- [ ] feat: plat KH
- [ ] feat: plat KU
- [ ] feat: plat DB
- [ ] feat: plat DC
- [ ] feat: plat DL
- [ ] feat: plat DM
- [ ] feat: plat DN
- [ ] feat: plat DT
- [ ] feat: plat DP (cek dulu ke sumber resmi)
- [ ] feat: plat DW (cek dulu ke sumber resmi)
- [ ] docs: daftar kode Kalimantan dan Sulawesi di README

## 6 Jan: Plat Maluku dan Papua

- [ ] feat: plat DE
- [ ] feat: plat DG
- [ ] feat: plat PB
- [ ] feat: plat PS
- [ ] feat: plat PT
- [ ] feat: plat PY
- [ ] feat: plat Papua Pegunungan (cek dulu kodenya)
- [ ] refactor: urutkan data dari barat ke timur
- [ ] test: setiap wilayah punya minimal satu plat
- [ ] test: celetukan tidak ada yang kembar
- [ ] feat: tampilkan jumlah plat di layar akhir
- [ ] fix: cek semua plat di layar 320 px
- [ ] docs: daftar kode Maluku dan Papua di README

## 7 Jan: Fakta daerah 1

- [ ] feat: kolom fakta di data
- [ ] feat: tampilkan fakta setelah menjawab
- [ ] test: fakta maksimal 120 huruf
- [ ] feat: fakta A
- [ ] feat: fakta B
- [ ] feat: fakta D
- [ ] feat: fakta E
- [ ] feat: fakta F
- [ ] feat: fakta T
- [ ] feat: fakta Z
- [ ] feat: fakta G
- [ ] feat: fakta H
- [ ] feat: fakta K

## 8 Jan: Streak

- [ ] feat: hitung jawaban benar beruntun
- [ ] feat: tampilkan streak di status
- [ ] feat: streak kembali ke nol saat salah
- [ ] feat: streak terpanjang di layar akhir
- [ ] feat: pesan khusus streak 3
- [ ] feat: pesan khusus streak 5
- [ ] feat: pesan khusus streak 10
- [ ] feat: bunyi naik mengikuti streak
- [ ] feat: plat bergoyang lebih heboh saat streak
- [ ] style: warna streak
- [ ] test: hitungan streak
- [ ] fix: streak dibacakan pembaca layar
- [ ] docs: aturan streak

## 9 Jan: Skor tertinggi

- [ ] refactor: pindahkan fungsi simpan ke simpan.js
- [ ] feat: simpan skor tertinggi
- [ ] feat: tampilkan skor tertinggi
- [ ] feat: tanda rekor baru
- [ ] feat: bunyi gong saat rekor baru
- [ ] feat: simpan streak terpanjang
- [ ] feat: simpan tanggal rekor
- [ ] feat: tombol hapus rekor
- [ ] feat: konfirmasi sebelum hapus
- [ ] fix: tetap jalan saat penyimpanan diblokir
- [ ] test: simpan dan baca rekor
- [ ] style: kotak rekor
- [ ] docs: data apa yang disimpan

## 10 Jan: Tiga nyawa

- [ ] feat: pilihan mode di layar awal
- [ ] feat: mode nyawa
- [ ] feat: nyawa berbentuk ban serep
- [ ] feat: nyawa berkurang saat salah
- [ ] feat: soal terus berlanjut sampai nyawa habis
- [ ] feat: layar akhir mode nyawa
- [ ] feat: pesan kehabisan ban
- [ ] feat: bonus nyawa tiap 10 benar
- [ ] feat: rekor terpisah untuk mode nyawa
- [ ] feat: animasi ban hilang
- [ ] test: aturan nyawa
- [ ] style: layar pilihan mode
- [ ] docs: mode nyawa

## 11 Jan: Fakta daerah 2

- [ ] feat: fakta R
- [ ] feat: fakta AA
- [ ] feat: fakta AB
- [ ] feat: fakta AD
- [ ] feat: fakta L
- [ ] feat: fakta M
- [ ] feat: fakta N
- [ ] feat: fakta P
- [ ] feat: fakta S
- [ ] feat: fakta W
- [ ] feat: fakta AE
- [ ] feat: fakta AG
- [ ] refactor: samakan gaya penulisan fakta

## 12 Jan: Timer

- [ ] feat: mode kejar setoran dengan timer
- [ ] feat: bilah waktu
- [ ] feat: waktu habis dihitung salah
- [ ] feat: pesan waktu habis
- [ ] feat: bonus poin jawaban cepat
- [ ] feat: bunyi kendang 3 detik terakhir
- [ ] feat: warna bilah berubah saat hampir habis
- [ ] feat: timer berhenti saat tab ditinggal
- [ ] feat: pilihan 5, 10, atau 15 detik
- [ ] feat: rekor terpisah untuk mode ini
- [ ] test: hitungan waktu dan bonus
- [ ] fix: timer tanpa animasi bagi yang mematikannya
- [ ] docs: mode kejar setoran

## 13 Jan: Petunjuk

- [ ] feat: tombol petunjuk
- [ ] feat: petunjuk pertama, nama wilayah
- [ ] feat: petunjuk kedua, buang satu pilihan
- [ ] feat: petunjuk ketiga, huruf awal daerah
- [ ] feat: poin berkurang tiap petunjuk
- [ ] feat: jatah 3 petunjuk per ronde
- [ ] feat: tampilkan sisa petunjuk
- [ ] feat: pintasan tombol P
- [ ] feat: celetukan kalau terlalu sering minta petunjuk
- [ ] feat: jumlah petunjuk di layar akhir
- [ ] test: aturan poin petunjuk
- [ ] style: tombol petunjuk
- [ ] docs: cara kerja petunjuk

## 14 Jan: Tingkat kesulitan

- [ ] feat: pilihan tingkat kesulitan
- [ ] feat: tingkat santai, 3 pilihan
- [ ] feat: tingkat biasa, 4 pilihan
- [ ] feat: tingkat sulit, pengecoh dari wilayah yang sama
- [ ] feat: tingkat sopir AKAP, 6 pilihan
- [ ] feat: pengganda skor per tingkat
- [ ] feat: ingat tingkat terakhir
- [ ] feat: rekor per tingkat
- [ ] feat: saran naik tingkat setelah skor sempurna
- [ ] feat: pintasan angka 5 dan 6
- [ ] test: pengecoh sesuai tingkat
- [ ] style: susunan 6 rambu di HP
- [ ] docs: tabel tingkat kesulitan

## 15 Jan: Fakta daerah 3

- [ ] feat: fakta BL
- [ ] feat: fakta BB
- [ ] feat: fakta BK
- [ ] feat: fakta BA
- [ ] feat: fakta BM
- [ ] feat: fakta BP
- [ ] feat: fakta BH
- [ ] feat: fakta BG
- [ ] feat: fakta BD
- [ ] feat: fakta BE
- [ ] feat: fakta BN
- [ ] feat: fakta DK
- [ ] feat: fakta DR

## 16 Jan: Mode ketik jawaban

- [ ] feat: mode ketik
- [ ] feat: kotak jawaban
- [ ] feat: abaikan huruf besar dan spasi
- [ ] feat: terima nama lain, misalnya Jogja
- [ ] feat: terima nama kota utama
- [ ] feat: maklumi salah ketik satu huruf
- [ ] feat: saran nama saat mengetik
- [ ] feat: tombol menyerah
- [ ] feat: tampilkan jawaban yang hampir benar
- [ ] feat: rekor mode ketik
- [ ] test: pencocokan jawaban
- [ ] style: kotak jawaban
- [ ] docs: mode ketik

## 17 Jan: Gelar pemain

- [ ] feat: poin pengalaman
- [ ] feat: gelar Kernet
- [ ] feat: gelar Sopir Angkot
- [ ] feat: gelar Sopir Travel
- [ ] feat: gelar Sopir AKAP
- [ ] feat: gelar Raja Pantura
- [ ] feat: tampilkan gelar di layar awal
- [ ] feat: bilah menuju gelar berikutnya
- [ ] feat: pengumuman naik gelar
- [ ] feat: bunyi naik gelar
- [ ] test: batas poin tiap gelar
- [ ] style: lencana gelar
- [ ] docs: daftar gelar

## 18 Jan: Suara jalanan

- [ ] feat: klakson saat mulai
- [ ] feat: klakson telolet saat skor sempurna
- [ ] feat: bunyi rem saat salah
- [ ] feat: suara mesin di layar awal
- [ ] feat: tombol efek suara terpisah dari musik
- [ ] feat: pengatur volume musik
- [ ] feat: pengatur volume efek
- [ ] feat: ingat pengaturan volume
- [ ] feat: melodi kedua
- [ ] feat: melodi berganti tiap ronde
- [ ] refactor: pisahkan efek suara ke suara.js
- [ ] style: panel pengaturan suara
- [ ] docs: cara kerja suara

## 19 Jan: Fakta daerah 4

- [ ] feat: fakta EA
- [ ] feat: fakta DH
- [ ] feat: fakta EB
- [ ] feat: fakta ED
- [ ] feat: fakta KB
- [ ] feat: fakta DA
- [ ] feat: fakta KH
- [ ] feat: fakta KU
- [ ] feat: fakta KT
- [ ] feat: fakta DB
- [ ] feat: fakta DC
- [ ] feat: fakta DL
- [ ] feat: fakta DM

## 20 Jan: Jenis plat

- [ ] feat: plat putih kendaraan pribadi
- [ ] feat: plat kuning angkutan umum
- [ ] feat: plat merah kendaraan dinas
- [ ] feat: plat hijau kawasan perdagangan bebas
- [ ] feat: tanda biru kendaraan listrik
- [ ] feat: jenis plat muncul acak
- [ ] feat: celetukan per jenis plat
- [ ] feat: soal bonus menebak arti warna
- [ ] feat: poin soal bonus
- [ ] feat: penjelasan warna setelah menjawab
- [ ] test: data jenis plat
- [ ] fix: kontras tulisan tiap warna
- [ ] docs: arti warna plat

## 21 Jan: Tulisan bokong truk

- [ ] feat: tempat slogan di bawah truk
- [ ] feat: 5 slogan soal rindu
- [ ] feat: 5 slogan soal utang
- [ ] feat: 5 slogan soal mertua
- [ ] feat: 5 slogan soal jalanan
- [ ] feat: slogan berganti tiap ronde
- [ ] feat: slogan khusus skor nol
- [ ] feat: slogan khusus skor sempurna
- [ ] feat: klik slogan untuk mengganti
- [ ] feat: pemain bisa menulis slogan sendiri
- [ ] test: panjang slogan muat di truk
- [ ] style: huruf slogan ala truk
- [ ] docs: cara menambah slogan

## 22 Jan: Mode kebalikan

- [ ] feat: mode kebalikan, dari daerah menebak kode
- [ ] feat: soal berupa nama daerah di rambu besar
- [ ] feat: pilihan berupa plat kecil
- [ ] feat: pengecoh dengan huruf awal sama
- [ ] feat: celetukan mode kebalikan
- [ ] feat: fakta tetap muncul
- [ ] feat: pintasan angka
- [ ] feat: rekor mode kebalikan
- [ ] feat: mode campur
- [ ] refactor: satukan pembuat soal semua mode
- [ ] test: pembuat soal kebalikan
- [ ] style: plat kecil
- [ ] docs: mode kebalikan

## 23 Jan: Fakta daerah 5

- [ ] feat: fakta DN
- [ ] feat: fakta DT
- [ ] feat: fakta DD
- [ ] feat: fakta DE
- [ ] feat: fakta DG
- [ ] feat: fakta PA
- [ ] feat: fakta PB
- [ ] feat: fakta PS
- [ ] feat: fakta PT
- [ ] feat: fakta PY
- [ ] feat: fakta DP dan DW
- [ ] feat: fakta Papua Pegunungan
- [ ] test: semua plat punya fakta

## 24 Jan: Album plat

- [ ] feat: simpan plat yang sudah ditebak
- [ ] feat: halaman album
- [ ] feat: plat belum ditebak tampil kosong
- [ ] feat: kelompokkan per wilayah
- [ ] feat: progres per wilayah
- [ ] feat: progres total
- [ ] feat: detail plat saat diklik
- [ ] feat: hitung berapa kali tertebak
- [ ] feat: tanda plat baru
- [ ] feat: hadiah satu wilayah lengkap
- [ ] test: isi album
- [ ] style: rak album
- [ ] docs: cara mengisi album

## 25 Jan: Tantangan harian

- [ ] feat: soal sama untuk semua orang tiap hari
- [ ] feat: acak berdasarkan tanggal
- [ ] feat: ganti soal tengah malam WIB
- [ ] feat: hanya bisa main sekali sehari
- [ ] feat: hitung mundur tantangan berikutnya
- [ ] feat: simpan hasil harian
- [ ] feat: streak harian
- [ ] feat: nomor tantangan
- [ ] feat: kalender hasil Januari
- [ ] feat: pesan kalau sudah main
- [ ] test: soal sama untuk tanggal yang sama
- [ ] style: kartu tantangan
- [ ] docs: cara kerja tantangan harian

## 26 Jan: Bagikan skor

- [ ] feat: tombol bagikan skor
- [ ] feat: teks hasil dengan emoji
- [ ] feat: salin ke papan klip
- [ ] feat: menu bagikan di HP
- [ ] feat: tautan WhatsApp
- [ ] feat: gambar hasil berbentuk plat
- [ ] feat: unduh gambar hasil
- [ ] feat: nama pemain di gambar
- [ ] feat: gambar pratinjau untuk tautan
- [ ] fix: cadangan kalau tidak bisa menyalin
- [ ] test: isi teks hasil
- [ ] style: pemberitahuan sudah disalin
- [ ] docs: contoh hasil yang dibagikan

## 27 Jan: Mode malam

- [ ] feat: latar malam
- [ ] feat: bulan dan bintang
- [ ] feat: lampu rumah gadang
- [ ] feat: lampu belakang truk
- [ ] feat: kunang-kunang di sawah
- [ ] feat: latar sore
- [ ] feat: latar mengikuti jam pemain
- [ ] feat: tombol ganti waktu
- [ ] feat: ingat pilihan waktu
- [ ] feat: musik lebih pelan saat malam
- [ ] fix: kontras tulisan saat malam
- [ ] style: peralihan siang ke malam
- [ ] docs: pilihan waktu

## 28 Jan: Statistik

- [ ] feat: catat tiap jawaban
- [ ] feat: halaman statistik
- [ ] feat: total main
- [ ] feat: persentase benar
- [ ] feat: plat paling sering salah
- [ ] feat: plat paling dikuasai
- [ ] feat: ketepatan per wilayah
- [ ] feat: grafik skor 10 ronde terakhir
- [ ] feat: latihan khusus plat yang sering salah
- [ ] feat: hapus statistik
- [ ] test: perhitungan statistik
- [ ] style: grafik batang
- [ ] docs: isi statistik

## 29 Jan: Main tanpa internet

- [ ] feat: manifest aplikasi
- [ ] feat: ikon 192 px
- [ ] feat: ikon 512 px
- [ ] feat: service worker
- [ ] feat: simpan file game untuk offline
- [ ] feat: simpan font untuk offline
- [ ] feat: pemberitahuan versi baru
- [ ] feat: tombol pasang aplikasi
- [ ] feat: tanda sedang offline
- [ ] fix: buang cache versi lama
- [ ] refactor: satu tempat untuk nomor versi
- [ ] test: semua file tercatat di cache
- [ ] docs: cara memasang di HP

## 30 Jan: Aksesibilitas dan rapi-rapi

- [ ] fix: urutan fokus tombol
- [ ] fix: teks pembaca layar di semua mode
- [ ] fix: ukuran sentuh minimal 44 px
- [ ] fix: tampilan saat teks diperbesar 200 persen
- [ ] fix: tampilan HP posisi mendatar
- [ ] feat: pilihan kurangi gerakan
- [ ] feat: pilihan kontras tinggi
- [ ] refactor: pecah game.js per mode
- [ ] refactor: pecah style.css per bagian
- [ ] refactor: hapus kode yang tidak dipakai
- [ ] test: satu ronde penuh tiap mode
- [ ] perf: perkecil latar.svg
- [ ] docs: susunan file terbaru

## 31 Jan: Rilis v1.0

- [ ] fix: bug dari percobaan teman 1
- [ ] fix: bug dari percobaan teman 2
- [ ] fix: bug dari percobaan teman 3
- [ ] feat: layar cara bermain
- [ ] feat: halaman tentang
- [ ] feat: ucapan terima kasih
- [ ] docs: screenshot komputer
- [ ] docs: screenshot HP
- [ ] docs: GIF permainan
- [ ] docs: cara berkontribusi
- [ ] docs: CHANGELOG Januari
- [ ] docs: README final
- [ ] chore: rilis v1.0
