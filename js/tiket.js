const form = document.getElementById("form-pesan");
const inputJumlah = document.getElementById("jumlah");
let kategoriDipilih = null;   // object kategori yang sedang dipilih
let diskonPersen = 0;
let kodePromo = "";

/* ===== Kartu kategori tiket ===== */
function tampilkanKategori() {
  const wadah = document.getElementById("daftar-kategori");
  wadah.innerHTML = "";

  KATEGORI.forEach(function (k) {
    const sisa = sisaKuota(k.id);
    let fasilitas = "";
    for (const item of k.fasilitas) {
      fasilitas += "<li>" + item + "</li>";
    }

    const kartu = document.createElement("button");
    kartu.type = "button";
    kartu.className = "kategori";
    kartu.dataset.id = k.id;
    kartu.disabled = sisa <= 0;
    kartu.setAttribute("aria-pressed", "false");
    kartu.style.setProperty("--zona", k.warna);
    kartu.innerHTML =
      "<span class='nama'>" + k.nama + "</span><strong>" + formatRupiah(k.harga) + "</strong>" +
      "<ul>" + fasilitas + "</ul><span class='sisa'>" + (sisa > 0 ? "Sisa " + sisa + " tiket" : "Habis terjual") + "</span>";

    const zona = document.querySelector(".zona[data-id='" + k.id + "']");
    if (zona) {
      zona.style.setProperty("--zona", k.warna);
      zona.classList.toggle("habis", sisa <= 0);
    }

    kartu.addEventListener("click", function () { pilihKategori(k.id); });
    wadah.appendChild(kartu);
  });
}

function pilihKategori(id) {
  kategoriDipilih = KATEGORI.find(function (k) { return k.id === id; });

  document.querySelectorAll(".kategori").forEach(function (kartu) {
    const dipilih = kartu.dataset.id === id;
    kartu.classList.toggle("dipilih", dipilih);
    kartu.setAttribute("aria-pressed", dipilih);
  });

  document.querySelectorAll(".zona").forEach(function (zona) {
    zona.classList.toggle("dipilih", zona.dataset.id === id);
    zona.setAttribute("aria-pressed", zona.dataset.id === id);
  });

  document.getElementById("galat-kategori").textContent = "";
  hitungTotal();
  // Cek ulang jumlah agar pesan sisa tiket sesuai kategori yang baru dipilih
  if (inputJumlah.value !== "") {
    validasiKolom("jumlah");
  }
}

/* ===== Perhitungan biaya ===== */
function hitungTotal() {
  let jumlah = Number(inputJumlah.value);
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > KONSER.maksTiket) {
    jumlah = 0;
  }

  const harga = kategoriDipilih ? kategoriDipilih.harga : 0;
  const subtotal = harga * jumlah;
  // Diskon tidak boleh melebihi subtotal.
  const diskon = Math.min(Math.round(subtotal * diskonPersen / 100), subtotal);
  const layanan = kategoriDipilih ? KONSER.biayaLayanan * jumlah : 0;
  const total = Math.max(0, subtotal - diskon + layanan);

  document.getElementById("r-kategori").textContent = kategoriDipilih ? kategoriDipilih.nama : "Belum dipilih";
  document.getElementById("r-harga").textContent = formatRupiah(harga);
  document.getElementById("r-jumlah").textContent = jumlah;
  document.getElementById("r-subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("r-diskon").textContent = formatRupiah(diskon);
  document.getElementById("r-layanan").textContent = formatRupiah(layanan);
  document.getElementById("r-total").textContent = formatRupiah(total);

  return total;
}

/* ===== Kode promo ===== */
document.getElementById("pakai-promo").addEventListener("click", function () {
  const kode = document.getElementById("promo").value.trim().toUpperCase();
  const info = $("#info-promo");

  if (Object.hasOwn(PROMO, kode)) {
    kodePromo = kode;
    diskonPersen = PROMO[kode];
    info.text("Promo " + kode + " dipakai: diskon " + diskonPersen + "%.").css("color", "#0b6b3a");
  } else {
    kodePromo = "";
    diskonPersen = 0;
    info.text("Kode promo tidak ditemukan.").css("color", "#b3122e");
  }
  hitungTotal();
});

/* ===== Validasi form ===== */
function hitungUsia(tanggalLahir) {
  // Parse manual agar tidak terpengaruh perbedaan zona waktu UTC/lokal
  const bagian = tanggalLahir.split("-");
  const lahir = new Date(Number(bagian[0]), Number(bagian[1]) - 1, Number(bagian[2]));
  const konser = new Date(KONSER.mulai);
  const usia = konser.getFullYear() - lahir.getFullYear();
  const belumUlangTahun =
    konser.getMonth() < lahir.getMonth() ||
    (konser.getMonth() === lahir.getMonth() && konser.getDate() < lahir.getDate());
  return belumUlangTahun ? usia - 1 : usia;
}

// Memastikan tanggal benar-benar ada (mencegah tanggal gulung seperti 2023-02-30)
function tanggalValid(nilai) {
  const bagian = nilai.split("-");
  if (bagian.length !== 3) return false;
  const tahun = Number(bagian[0]);
  const bulan = Number(bagian[1]);
  const hari = Number(bagian[2]);
  const tanggal = new Date(tahun, bulan - 1, hari);
  return tanggal.getFullYear() === tahun && tanggal.getMonth() === bulan - 1 && tanggal.getDate() === hari;
}

// Mengembalikan pesan kesalahan, atau "" jika isian benar
function periksa(id) {
  const elemen = document.getElementById(id);
  const nilai = elemen.value.trim();

  switch (id) {
    case "nama":
      // Harus ada huruf, boleh spasi/titik/apostrof, panjang 3-50
      return /^[A-Za-z' .]{3,50}$/.test(nilai) && /[A-Za-z]/.test(nilai)
        ? "" : "Nama minimal 3 huruf (hanya huruf, spasi, titik, atau apostrof).";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nilai) ? "" : "Format email tidak valid.";
    case "hp":
      return /^08\d{8,11}$/.test(nilai) ? "" : "Nomor HP diawali 08, total 10-13 digit.";
    case "nik":
      return /^\d{16}$/.test(nilai) ? "" : "NIK harus 16 digit angka.";
    case "lahir":
      if (!nilai) return "Tanggal lahir wajib diisi.";
      if (!tanggalValid(nilai) || nilai < "1920-01-01" || new Date(nilai) > new Date()) return "Tanggal lahir tidak valid.";
      return hitungUsia(nilai) >= KONSER.usiaMinimal ? "" : "Usia minimal " + KONSER.usiaMinimal + " tahun.";
    case "jumlah": {
      const jumlah = Number(nilai);
      if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > KONSER.maksTiket) {
        return "Jumlah tiket harus 1 sampai " + KONSER.maksTiket + ".";
      }
      if (kategoriDipilih && jumlah > sisaKuota(kategoriDipilih.id)) {
        return "Sisa tiket tidak cukup.";
      }
      // Batas pembelian per email
      const email = document.getElementById("email").value.trim().toLowerCase();
      let sudahBeli = 0;
      ambilData("pesanan").forEach(function (p) {
        // Pastikan jumlah dari LocalStorage berupa angka bulat sebelum dijumlahkan
        const dibeli = Number(p.jumlah);
        if (p.email === email && p.status !== "Dibatalkan" && Number.isInteger(dibeli) && dibeli > 0) {
          sudahBeli += dibeli;
        }
      });
      return sudahBeli + jumlah <= KONSER.maksTiket ? "" :
        "Email ini sudah memesan " + sudahBeli + " tiket (maksimal " + KONSER.maksTiket + ").";
    }
    case "bayar":
      return nilai ? "" : "Pilih metode pembayaran.";
    case "setuju":
      return elemen.checked ? "" : "Kamu harus menyetujui syarat dan ketentuan.";
    default:
      return "";
  }
}

function validasiKolom(id) {
  const pesan = periksa(id);
  document.getElementById("galat-" + id).textContent = pesan;
  document.getElementById(id).classList.toggle("salah", pesan !== "");
  return pesan === "";
}

const KOLOM = ["nama", "email", "hp", "nik", "lahir", "jumlah", "bayar", "setuju"];

KOLOM.forEach(function (id) {
  document.getElementById(id).addEventListener("change", function () {
    validasiKolom(id);
    // Batas per email dihitung di validator jumlah, jadi jumlah ikut dicek ulang
    if (id === "email") {
      validasiKolom("jumlah");
    }
  });
});
inputJumlah.addEventListener("input", hitungTotal);

/* ===== Kirim pesanan ===== */
function buatKode() {
  return "GS-" + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let valid = true;
  for (const id of KOLOM) {
    if (!validasiKolom(id)) valid = false;
  }

  if (!kategoriDipilih) {
    document.getElementById("galat-kategori").textContent = "Pilih salah satu kategori tiket.";
    valid = false;
  }

  if (!valid) {
    tampilkanNotifikasi("Periksa kembali isian yang ditandai.");
    return;
  }

  const pesanan = {
    kode: buatKode(),
    nama: form.nama.value.trim(),
    email: form.email.value.trim().toLowerCase(),
    hp: form.hp.value.trim(),
    // Hanya 4 digit terakhir NIK yang disimpan
    nik: "************" + form.nik.value.trim().slice(-4),
    kategoriId: kategoriDipilih.id,
    kategori: kategoriDipilih.nama,
    jumlah: Number(inputJumlah.value),
    promo: kodePromo,
    metode: form.bayar.value,
    total: hitungTotal(),
    status: "Menunggu Pembayaran",
    tanggal: new Date().toLocaleString("id-ID")
  };

  const daftar = ambilData("pesanan");
  daftar.push(pesanan);
  if (simpanData("pesanan", daftar)) {
    window.location.href = "pesanan.html?baru=" + pesanan.kode;
  }
});

/* ===== Klik area pada denah ===== */
document.querySelectorAll(".zona").forEach(function (zona) {
  function pilih(event) {
    event.preventDefault();
    if (!zona.classList.contains("habis")) pilihKategori(zona.dataset.id);
  }
  zona.addEventListener("click", pilih);
  zona.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") pilih(event);
  });
});

tampilkanKategori();
hitungTotal();
