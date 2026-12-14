const dialogTiket = document.getElementById("dialog-tiket");
const inputCari = document.getElementById("cari-pesanan");

/* ===== Ringkasan angka ===== */
function tampilkanStatistik(daftar) {
  let pesanan = 0, tiket = 0, dibayar = 0;
  for (const p of daftar) {
    if (p.status === "Dibatalkan") continue;
    pesanan++;
    // Amankan pembacaan angka dari LocalStorage
    const jumlah = Number(p.jumlah);
    if (Number.isFinite(jumlah) && jumlah > 0) tiket += jumlah;
    if (p.status === "Lunas") {
      const total = Number(p.total);
      if (Number.isFinite(total) && total > 0) dibayar += total;
    }
  }
  document.getElementById("s-pesanan").textContent = pesanan;
  document.getElementById("s-tiket").textContent = tiket;
  document.getElementById("s-total").textContent = formatRupiah(dibayar);
}

/* ===== Daftar pesanan ===== */
function tombolAksi(p) {
  if (p.status === "Menunggu Pembayaran") {
    return "<button class='tombol' data-aksi='bayar'>Bayar (simulasi)</button>" +
           "<button class='tombol tombol-garis' data-aksi='batal'>Batalkan</button>";
  }
  if (p.status === "Lunas") {
    return "<button class='tombol' data-aksi='tiket'>Lihat e-tiket</button>";
  }
  return "<button class='tombol tombol-garis' data-aksi='hapus'>Hapus riwayat</button>";
}

function tampilkanPesanan() {
  const semua = ambilData("pesanan");
  const kata = inputCari.value.trim().toLowerCase();
  const hasil = semua.filter(function (p) {
    // Baca dengan aman walau ada data lama yang tidak lengkap
    const kode = String(p.kode || "").toLowerCase();
    const nama = String(p.nama || "").toLowerCase();
    return kode.includes(kata) || nama.includes(kata);
  }).reverse();

  const wadah = document.getElementById("daftar-pesanan");
  wadah.innerHTML = "";

  if (hasil.length === 0) {
    wadah.innerHTML = semua.length === 0
      ? "<p class='kosong'>Belum ada pesanan. <a href='tiket.html'>Pesan tiket sekarang</a>.</p>"
      : "<p class='kosong'>Pesanan tidak ditemukan.</p>";
  }

  hasil.forEach(function (p) {
    const kelas = p.status === "Lunas" ? "lunas" : p.status === "Dibatalkan" ? "batal" : "";
    const kartu = document.createElement("article");
    kartu.className = "pesanan " + kelas;
    kartu.dataset.kode = p.kode;
    kartu.innerHTML =
      "<div class='badan'>" +
        "<h2>" + amankan(p.kategori) + ", " + amankan(p.jumlah) + " tiket</h2>" +
        "<p>Atas nama " + amankan(p.nama) + "<br>Dipesan " + amankan(p.tanggal) + " via " + amankan(p.metode) + "</p>" +
        "<div class='aksi'>" + tombolAksi(p) + "</div>" +
      "</div>" +
      "<div class='sobekan'>" +
        "<span class='status'>" + amankan(p.status) + "</span>" +
        "<strong>" + formatRupiah(p.total) + "</strong>" +
        "<span>" + amankan(p.kode) + "</span>" +
      "</div>";
    wadah.appendChild(kartu);
  });

  tampilkanStatistik(semua);
  perbaruiLencana();
}

/* ===== E-tiket ===== */
function bukaTiket(p) {
  let isi = "<p class='cap-simulasi'>SIMULASI - BUKAN TIKET ASLI</p>" +
            "<p><strong>" + KONSER.nama + "</strong><br>17-18 Juli 2027<br>" + KONSER.lokasi + "</p>" +
            "<p>Pemegang: " + amankan(p.nama) + "<br>NIK: " + amankan(p.nik) + "<br>Kategori: " + amankan(p.kategori) + "</p>" +
            "<p class='catatan-simulasi'>E-tiket ini hanya simulasi tugas kuliah. Bukan tiket asli dan tidak berlaku untuk masuk acara.</p>";

  // Satu kode untuk setiap tiket (dibatasi agar data rusak tidak membuat loop ekstrem)
  const jumlahCetak = Math.min(Math.max(1, Number(p.jumlah) || 1), KONSER.maksTiket);
  for (let nomor = 1; nomor <= jumlahCetak; nomor++) {
    isi += "<div class='kode-tiket'>" + amankan(p.kode) + "-" + nomor + "</div>";
  }

  document.getElementById("isi-tiket").innerHTML = isi;
  dialogTiket.showModal();
}

/* ===== Aksi tombol (event delegation dengan jQuery) ===== */
$("#daftar-pesanan").on("click", "button[data-aksi]", function () {
  const aksi = $(this).data("aksi");
  const kode = $(this).closest(".pesanan").data("kode");
  let daftar = ambilData("pesanan");
  const pesanan = daftar.find(function (p) { return p.kode === kode; });
  if (!pesanan) return;

  if (aksi === "tiket") {
    bukaTiket(pesanan);
    return;
  }

  if (aksi === "bayar") {
    pesanan.status = "Lunas";
    tampilkanNotifikasi("Pembayaran berhasil. E-tiket sudah tersedia.");
  } else if (aksi === "batal") {
    if (!confirm("Batalkan pesanan " + kode + "?")) return;
    pesanan.status = "Dibatalkan";
    tampilkanNotifikasi("Pesanan dibatalkan.");
  } else if (aksi === "hapus") {
    daftar = daftar.filter(function (p) { return p.kode !== kode; });
    tampilkanNotifikasi("Riwayat dihapus.");
  }

  simpanData("pesanan", daftar);
  tampilkanPesanan();
});

inputCari.addEventListener("input", tampilkanPesanan);
document.getElementById("tutup-tiket").addEventListener("click", function () { dialogTiket.close(); });
document.getElementById("cetak-tiket").addEventListener("click", function () { window.print(); });

tampilkanPesanan();

const kodeBaru = new URLSearchParams(window.location.search).get("baru");
if (kodeBaru) {
  tampilkanNotifikasi("Pesanan " + kodeBaru + " berhasil dibuat.");
}
