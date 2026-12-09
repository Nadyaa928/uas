# Gemuruh Senja 2027 - Aplikasi Event & Ticket Management Konser Musik

Gemuruh Senja 2027 adalah website pemesanan tiket konser musik bertema "Gemuruh Senja Music Festival".
Aplikasi mengelola informasi acara, jadwal penampil, pemesanan tiket, sampai e-tiket simulasi.
Seluruh data disimpan di browser memakai LocalStorage tanpa backend maupun database.

Proyek UAS Pemrograman Web 1 (Paket D, nomor 15), Sistem Informasi, Universitas Pamulang Kampus Serang.

- Nama : (isi nama)
- NIM  : (isi NIM)
- Link website : (isi link GitHub Pages)

Acara, artis, jadwal, dan pembayaran dalam aplikasi ini fiktif (simulasi).

## Tujuan Pembuatan
1. Memenuhi tugas UAS Pemrograman Web 1 dengan menerapkan HTML5, CSS3, JavaScript, jQuery, dan LocalStorage.
2. Melatih pembuatan website multi-halaman yang saling terhubung dan responsif.
3. Mensimulasikan alur pemesanan tiket konser: pilih jadwal, pilih kategori, isi data, bayar, dan cetak e-tiket.

## Fitur Utama
1. Informasi konser: hitung mundur menuju 17 Juli 2027 (zona waktu WIB), lineup artis (dengan foto berlisensi bebas bila tersedia), dan FAQ.
2. Jadwal acara: tampil otomatis, saring per hari/panggung, cari artis, dan simpan "Jadwal Saya".
3. Kategori tiket: Festival, CAT 1, VIP, VVIP dengan sisa kuota otomatis dan denah venue yang bisa diklik.
4. Pendaftaran pembeli dengan validasi form (nama, email, nomor HP, NIK, usia, jumlah tiket, metode bayar, persetujuan).
5. Pemesanan tiket: hitung total otomatis, kode promo (SENJA10, MAHASISWA15), biaya layanan, maksimal 4 tiket per email.
6. Manajemen pesanan: bayar (simulasi), batalkan, cari pesanan, statistik, dan cetak e-tiket (bertanda "SIMULASI - BUKAN TIKET ASLI").

## Teknologi
HTML5 semantik, CSS3 responsif, JavaScript (function, percabangan, looping, object, DOM, EventListener), jQuery 3.6.1, dan LocalStorage.

## Struktur Folder
| File | Isi |
|---|---|
| index.html | Beranda |
| jadwal.html | Jadwal acara |
| tiket.html | Pemesanan tiket |
| pesanan.html | Daftar pesanan dan e-tiket |
| css/style.css | Seluruh tampilan |
| js/data.js | Data konser, tiket, artis, jadwal |
| js/app.js | Fungsi bersama (LocalStorage, format, notifikasi) |
| js/beranda.js, jadwal.js, tiket.js, pesanan.js | Logika tiap halaman |
| js/jquery.min.js | Library jQuery |
| fonts/ | Font Anton dan DM Sans (lisensi SIL OFL) |
| img/ | Foto artis (Wikimedia Commons, lisensi bebas) |

## Cara Menjalankan
1. Ekstrak seluruh folder proyek.
2. Buka `index.html` di browser modern (Chrome, Edge, atau Firefox). Tidak perlu server atau database.
3. Untuk mengulang pengujian dari awal, hapus data LocalStorage untuk situs ini melalui Developer Tools > Application > Local Storage.

## Penyimpanan LocalStorage
| Kunci | Isi |
|---|---|
| `pesanan` | Array pesanan aktif dan riwayat (kode unik, data pembeli, kategori, jumlah, total, status). |
| `favorit` | Array id jadwal yang disimpan pengguna pada halaman Jadwal. |

Sisa kuota tiket dihitung dari total pesanan yang tidak berstatus "Dibatalkan".
Data hanya tersimpan di browser masing-masing, sehingga kuota dan pesanan tidak tersinkron antar perangkat.

## Referensi Desain
- [Festival Lineup Design That Works for Fans (Viberate)](https://www.viberate.com/blog/music-promotion/festival-lineup-design-that-works-for-fans/): jadwal per hari dan panggung, nama panggung ditulis (tidak hanya warna), lineup berupa teks.
- [6 examples of festival websites (Ticket Tailor)](https://www.tickettailor.com/blog/6-examples-of-festival-websites-that-work-brilliantly): penampil utama dan tombol tiket diletakkan paling depan.

## Batasan
- Pembayaran hanya simulasi, tidak terhubung ke sistem pembayaran sungguhan.
- Data tersimpan di LocalStorage browser masing-masing, sehingga tidak tersinkron antar perangkat.
