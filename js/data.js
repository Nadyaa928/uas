/* =========================================================
   DATA APLIKASI (disimpan sebagai object dan array of object)
   ========================================================= */
const KONSER = {
  nama: "Gemuruh Senja Music Festival",
  mulai: "2027-07-17T14:00:00+07:00",
  lokasi: "Lapangan Senja Arena, Serang, Banten",
  biayaLayanan: 5000,   // per tiket
  maksTiket: 4,         // per email
  usiaMinimal: 13
};

const KATEGORI = [
  { id: "festival", warna: "#a9bcff", nama: "Festival", harga: 175000, kuota: 500, fasilitas: ["Area berdiri umum", "Akses 2 hari"] },
  { id: "cat1", warna: "#ff8fb3", nama: "CAT 1", harga: 350000, kuota: 200, fasilitas: ["Tribun bernomor", "Akses 2 hari"] },
  { id: "vip", warna: "#ffd21e", nama: "VIP", harga: 650000, kuota: 80, fasilitas: ["Area depan panggung", "Jalur masuk khusus"] },
  { id: "vvip", warna: "#1d2fbf", nama: "VVIP", harga: 1200000, kuota: 20, fasilitas: ["Lounge eksklusif", "Merchandise", "Meet & greet"] }
];

const PROMO = {        // kode : persentase diskon
  SENJA10: 10,
  MAHASISWA15: 15
};

const ARTIS = [
  { nama: "Hindia", genre: "Indie pop", foto: "img/hindia.jpg",
    kredit: { pembuat: "David Wadie Fisher-Freberg", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Daniel_Baskara_Putra_(Hindia).jpg" } },
  { nama: "Tulus", genre: "Pop", foto: "img/tulus.jpg",
    kredit: { pembuat: "Kementerian Pariwisata dan Ekonomi Kreatif RI (akun resmi)", lisensi: "Domain Publik (PD Indonesian Government)", sumber: "https://commons.wikimedia.org/wiki/File:Tulus_Performs_at_Jakarta_International_Jazz_Java_Festival_2020.jpg" } },
  { nama: "Raisa", genre: "Pop R&B", foto: "img/raisa.jpg",
    kredit: { pembuat: "Mas Agung Wilis Yudha Baskoro", lisensi: "CC BY 2.0", sumber: "https://commons.wikimedia.org/wiki/File:Raisa_at_Dental_Project_2015_-_4.jpg" } },
  { nama: "Sheila on 7", genre: "Pop rock", foto: "img/sheila-on-7.jpg",
    kredit: { pembuat: "Mas Agung Wilis Yudha Baskoro (kolase oleh AnsyahF)", lisensi: "CC BY 2.0", sumber: "https://commons.wikimedia.org/wiki/File:Sheila_on_7.jpg" } },
  { nama: ".Feast", genre: "Rock", foto: "img/feast.jpg",
    kredit: { pembuat: "David Wadie Fisher-Freberg", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:.Feast_at_Joyland_Festival,_November_2024.jpg" } },
  { nama: "Nadin Amizah", genre: "Folk pop", foto: "img/nadin-amizah.jpg",
    kredit: { pembuat: "Kementerian Pariwisata dan Ekonomi Kreatif RI (akun resmi)", lisensi: "Domain Publik (PD Indonesian Government)", sumber: "https://commons.wikimedia.org/wiki/File:Nadin_Amizah_Performs_at_Jakarta_International_Jazz_Java_Festival_2020.jpg" } },
  { nama: "Pamungkas", genre: "Pop alternatif", foto: "", kredit: null },
  { nama: "Efek Rumah Kaca", genre: "Indie rock", foto: "img/efek-rumah-kaca.jpg",
    kredit: { pembuat: "David Wadie Fisher-Freberg", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Efek_Rumah_Kaca_at_The_Sounds_Project,_August_2025.jpg" } },
  { nama: "Maliq & D'Essentials", genre: "R&B / Soul", foto: "", kredit: null }
];

const JADWAL = [
  { id: 1, hari: 1, jam: "15.00 - 15.45", artis: "Nadin Amizah", panggung: "Senja" },
  { id: 2, hari: 1, jam: "16.00 - 17.00", artis: "Pamungkas", panggung: "Senja" },
  { id: 3, hari: 1, jam: "18.30 - 19.30", artis: "Maliq & D'Essentials", panggung: "Utama" },
  { id: 4, hari: 1, jam: "20.00 - 21.30", artis: "Tulus", panggung: "Utama" },
  { id: 5, hari: 2, jam: "15.00 - 16.00", artis: ".Feast", panggung: "Senja" },
  { id: 6, hari: 2, jam: "16.15 - 17.15", artis: "Hindia", panggung: "Senja" },
  { id: 7, hari: 2, jam: "18.30 - 19.30", artis: "Efek Rumah Kaca", panggung: "Utama" },
  { id: 8, hari: 2, jam: "19.45 - 20.45", artis: "Raisa", panggung: "Utama" },
  { id: 9, hari: 2, jam: "21.00 - 22.30", artis: "Sheila on 7", panggung: "Utama" }
];
