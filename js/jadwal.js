const pilihHari = document.getElementById("saring-hari");
const pilihPanggung = document.getElementById("saring-panggung");
const inputCari = document.getElementById("saring-cari");
const cekFavorit = document.getElementById("saring-favorit");

/* ===== Menampilkan jadwal sesuai saringan ===== */
function tampilkanJadwal() {
  const favorit = ambilData("favorit");
  const kata = inputCari.value.trim().toLowerCase();

  const hasil = JADWAL.filter(function (j) {
    const cocokHari = pilihHari.value === "semua" || String(j.hari) === pilihHari.value;
    const cocokPanggung = pilihPanggung.value === "semua" || j.panggung === pilihPanggung.value;
    const cocokNama = j.artis.toLowerCase().includes(kata);
    const cocokFavorit = !cekFavorit.checked || favorit.includes(j.id);
    return cocokHari && cocokPanggung && cocokNama && cocokFavorit;
  });

  let baris = "";
  let hariSebelumnya = 0;
  hasil.forEach(function (j) {
    // Baris judul setiap kali harinya berganti
    if (j.hari !== hariSebelumnya) {
      baris += "<tr class='judul-hari'><th colspan='4'>" + (j.hari === 1 ? "Sabtu, 17 Juli" : "Minggu, 18 Juli") + "</th></tr>";
      hariSebelumnya = j.hari;
    }
    const disimpan = favorit.includes(j.id);
    baris +=
      "<tr class='set'><td class='jam'>" + amankan(j.jam) + "</td><td class='penampil'>" + amankan(j.artis) + "</td>" +
      "<td><span class='panggung " + amankan(j.panggung.toLowerCase()) + "'>Panggung " + amankan(j.panggung) + "</span></td>" +
      "<td><button type='button' class='tombol-favorit" + (disimpan ? " aktif" : "") + "' data-id='" + amankan(j.id) + "'>" +
      (disimpan ? "Tersimpan" : "Simpan") + "</button></td></tr>";
  });

  document.getElementById("isi-jadwal").innerHTML = baris;
  document.getElementById("jadwal-kosong").hidden = hasil.length > 0;
}

/* ===== Simpan / hapus jadwal favorit ===== */
document.getElementById("isi-jadwal").addEventListener("click", function (event) {
  const tombol = event.target.closest(".tombol-favorit");
  if (!tombol) return;

  const id = Number(tombol.dataset.id);
  let favorit = ambilData("favorit");

  if (favorit.includes(id)) {
    favorit = favorit.filter(function (f) { return f !== id; });
    tampilkanNotifikasi("Dihapus dari jadwal saya.");
  } else {
    favorit.push(id);
    tampilkanNotifikasi("Ditambahkan ke jadwal saya.");
  }

  simpanData("favorit", favorit);
  tampilkanJadwal();
});

document.getElementById("saringan").addEventListener("input", tampilkanJadwal);
document.getElementById("saringan").addEventListener("submit", function (event) {
  event.preventDefault();
});

tampilkanJadwal();
