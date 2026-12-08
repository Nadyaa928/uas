/* ===== Hitung mundur ===== */
function perbaruiHitungMundur() {
  const selisih = Math.max(0, new Date(KONSER.mulai) - new Date());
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
      // Foto hanya ditampilkan jika ada file lokal dengan lisensi yang jelas
      const foto = artis && artis.foto
        ? "<img src='" + artis.foto + "' alt='Foto " + amankan(artis.nama) + "' loading='lazy'>"
        : "<span class='foto-kosong' aria-hidden='true'>" + amankan(artis.nama.charAt(0)) + "</span>";
      const namaArtis = artis ? amankan(artis.nama) : amankan(j.artis);
      const genreArtis = artis ? amankan(artis.genre) : "";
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
