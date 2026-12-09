/* =========================================================
   FUNGSI BERSAMA (dipakai di semua halaman)
   ========================================================= */

/* ----- LocalStorage ----- */
function ambilData(kunci) {
  try {
    const hasil = JSON.parse(localStorage.getItem(kunci));
    return Array.isArray(hasil) ? hasil : [];
  } catch (error) {
    return [];
  }
}

function simpanData(kunci, data) {
  try {
    localStorage.setItem(kunci, JSON.stringify(data));
    return true;
  } catch (error) {
    tampilkanNotifikasi("Data gagal disimpan di browser ini.");
    return false;
  }
}

/* ----- Format & keamanan ----- */
function formatRupiah(angka) {
  // Data dari LocalStorage bisa berupa teks atau rusak; tampilkan aman & tanpa nilai negatif.
  const nilai = Number(angka);
  if (!Number.isFinite(nilai)) return "Rp0";
  return "Rp" + Math.max(0, nilai).toLocaleString("id-ID");
}

// Mencegah teks dari pengguna dibaca sebagai kode HTML
function amankan(teks) {
  const elemen = document.createElement("div");
  elemen.textContent = teks == null ? "" : String(teks);
  return elemen.innerHTML;
}

// Mencegah teks merusak nilai atribut HTML (mis. tanda kutip pada nama/file)
function amankanAtribut(teks) {
  return String(teks == null ? "" : teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ----- Perhitungan tiket ----- */
function sisaKuota(idKategori) {
  const kategori = KATEGORI.find(function (k) { return k.id === idKategori; });
  if (!kategori) return 0;
  let terpesan = 0;
  ambilData("pesanan").forEach(function (p) {
    if (p.kategoriId === idKategori && p.status !== "Dibatalkan") {
      // Pastikan jumlah yang dibaca dari LocalStorage adalah angka bulat valid
      const jumlah = Number(p.jumlah);
      if (Number.isInteger(jumlah) && jumlah > 0) terpesan += jumlah;
    }
  });
  return Math.max(0, kategori.kuota - terpesan);
}

/* ----- Notifikasi (jQuery) ----- */
function tampilkanNotifikasi(pesan) {
  $("#notifikasi").stop(true, true).text(pesan).fadeIn(200).delay(2500).fadeOut(400);
}

/* ----- Jumlah pesanan aktif di menu ----- */
function perbaruiLencana() {
  const aktif = ambilData("pesanan").filter(function (p) { return p.status !== "Dibatalkan"; });
  const lencana = document.getElementById("jumlah-pesanan");
  if (!lencana) return;
  lencana.textContent = aktif.length;
  lencana.hidden = aktif.length === 0;
}

/* ----- Menu versi HP ----- */
const tombolMenu = document.getElementById("tombol-menu");
if (tombolMenu) {
  tombolMenu.addEventListener("click", function () {
    const terbuka = document.getElementById("menu").classList.toggle("buka");
    tombolMenu.setAttribute("aria-expanded", terbuka);
  });
}

perbaruiLencana();
