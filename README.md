# Gemuruh Senja - Aplikasi Event & Ticket Management Konser Musik

Proyek UAS Pemrograman Web 1 (Paket D, nomor 15), Sistem Informasi, Universitas Pamulang Kampus Serang.

- Nama : (isi nama)
- NIM  : (isi NIM)
- Link website : (isi link GitHub Pages)

Acara, artis, jadwal, dan pembayaran dalam aplikasi ini fiktif (simulasi).

## Fitur Utama
1. Informasi konser: hitung mundur, lineup artis (dengan foto berlisensi bebas bila tersedia), dan FAQ.
2. Jadwal acara: saring per hari/panggung, cari artis, simpan "Jadwal Saya".
3. Kategori tiket: Festival, CAT 1, VIP, VVIP dengan sisa kuota otomatis dan denah venue yang bisa diklik.
4. Pendaftaran pembeli dengan validasi form.
5. Pemesanan tiket: hitung total otomatis, kode promo (SENJA10, MAHASISWA15), maksimal 4 tiket per email.
6. Manajemen pesanan: bayar (simulasi), batalkan, cari, statistik, dan cetak e-tiket (bertanda "SIMULASI - BUKAN TIKET ASLI").

## Teknologi
HTML5 semantik, CSS responsif, JavaScript, jQuery 3.6.1, LocalStorage.

## Struktur Folder
| File | Isi |
|---|---|
| index.html | Beranda |
| jadwal.html | Jadwal acara |
| tiket.html | Pemesanan tiket |
| pesanan.html | Daftar pesanan dan e-tiket |
| css/style.css | Seluruh tampilan |
| js/data.js | Data konser, tiket, artis, jadwal |
| js/app.js | Fungsi bersama |
| js/beranda.js, jadwal.js, tiket.js, pesanan.js | Logika tiap halaman |
| js/jquery.min.js | Library jQuery |
| fonts/ | Font Anton dan DM Sans (lisensi SIL OFL) |
| img/ | Foto artis (Wikimedia Commons, lisensi bebas) |

## Referensi Desain
- [Festival Lineup Design That Works for Fans (Viberate)](https://www.viberate.com/blog/music-promotion/festival-lineup-design-that-works-for-fans/): jadwal per hari dan panggung, nama panggung ditulis (tidak hanya warna), lineup berupa teks.
- [6 examples of festival websites (Ticket Tailor)](https://www.tickettailor.com/blog/6-examples-of-festival-websites-that-work-brilliantly): penampil utama dan tombol tiket diletakkan paling depan.

## Cara Menjalankan
Buka `index.html` di browser. Tidak perlu server atau database.

## Batasan
Data tersimpan di LocalStorage browser masing-masing, sehingga kuota dan pesanan tidak tersinkron antar perangkat.
