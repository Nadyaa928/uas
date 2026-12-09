/* ===== Hitung mundur =====
   KONSER.mulai memakai offset +07:00 (WIB / Asia/Jakarta) sehingga waktunya
   konsisten di perangkat dengan zona waktu apa pun. */
function perbaruiHitungMundur() {
  const selisih = new Date(KONSER.mulai) - new Date();

  if (selisih <= 0) {
    // Acara sudah dimulai: hentikan angka dan tampilkan informasi yang sesuai.
    const isi = document.querySelector("#hitung-mundur .wadah");
    if (isi) isi.textContent = "Gerbang sudah dibuka. Gemuruh Senja 2027 sedang berlangsung!";
    return;
  }

  const detik = Math.floor(selisih / 1000);

  document.getElementById("cd-hari").textContent = Math.floor(detik / 86400);
  document.getElementById("cd-jam").textContent = Math.floor((detik % 86400) / 3600);
  document.getElementById("cd-menit").textContent = Math.floor((detik % 3600) / 60);
  document.getElementById("cd-detik").textContent = detik % 60;
}

/* ===== Lineup per hari (looping + DOM) =====
   Diambil dari JADWAL. Yang tampil paling malam ditulis paling atas dan besar. */
function tampilkanArtis() {
  const wadah = document.getElementById("daftar-artis");
  const namaHari = { 1: "Sabtu, 17 Juli", 2: "Minggu, 18 Juli" };

  for (const hari of [1, 2]) {
    const penampil = JADWAL.filter(function (j) { return j.hari === hari; }).reverse();
    const kolom = document.createElement("div");
    let isi = "";

    penampil.forEach(function (j) {
      const artis = ARTIS.find(function (a) { return a.nama === j.artis; });
      const namaArtis = artis ? amankan(artis.nama) : amankan(j.artis);
      const genreArtis = artis ? amankan(artis.genre) : "";
      // Foto hanya ditampilkan jika ada file lokal dengan lisensi yang jelas.
      // Nilai atribut diamankan agar nama file/kutip tidak merusak HTML.
      const foto = artis && artis.foto
        ? "<img src='" + amankanAtribut(artis.foto) + "' alt='Foto " + amankanAtribut(artis.nama) + "' loading='lazy'>"
        : "<span class='foto-kosong' aria-hidden='true'>" + amankan((artis ? artis.nama : j.artis).charAt(0)) + "</span>";
      isi += "<li class='kartu-artis'>" + foto +
        "<div class='teks-artis'><span class='nama'>" + namaArtis + "</span> <span class='genre'>" + genreArtis + "</span></div></li>";
    });

    kolom.innerHTML = "<h2>" + namaHari[hari] + "</h2><ul class='daftar-lineup'>" + isi + "</ul>";
    wadah.appendChild(kolom);
  }
}

/* ===== FAQ buka-tutup (jQuery) ===== */
$(".faq-tanya").on("click", function () {
  const jawaban = $(this).next(".faq-jawab");
  const akanDibuka = !jawaban.is(":visible");

  $(".faq-jawab").not(jawaban).slideUp();
  $(".faq-tanya").attr("aria-expanded", "false");
  jawaban.slideToggle();
  $(this).attr("aria-expanded", akanDibuka);
});

tampilkanArtis();
perbaruiHitungMundur();
setInterval(perbaruiHitungMundur, 1000);
