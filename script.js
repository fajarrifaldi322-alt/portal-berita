// --- Validasi Form Pengiriman Artikel ---
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("formArtikel");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    let valid = true;

    // Ambil field
    const judul = document.getElementById("judul");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const kategori = document.getElementById("kategori");

    // Reset pesan error
    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    // Validasi judul
    if (judul.value.trim() === "") {
      document.getElementById("errorJudul").innerText = "Judul wajib diisi!";
      valid = false;
    }

    // Validasi email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value)) {
      document.getElementById("errorEmail").innerText = "Format email tidak valid!";
      valid = false;
    }

    // Validasi password (minimal 6 karakter)
    if (password.value.length < 6) {
      document.getElementById("errorPassword").innerText = "Password minimal 6 karakter!";
      valid = false;
    }

    // Validasi kategori
    if (kategori.value === "") {
      document.getElementById("errorKategori").innerText = "Pilih kategori artikel!";
      valid = false;
    }

    if (valid) {
      alert("Artikel berhasil dikirim!");
      form.reset();
    }
  });
});

// --- Data Artikel untuk Pencarian ---
let dataArtikel = [
  {judul: "Berita Teknologi", isi: "Update terbaru dunia teknologi."},
  {judul: "Berita Politik", isi: "Informasi politik terkini."},
  {judul: "Berita Olahraga", isi: "Hasil pertandingan dan jadwal."},
  {judul: "Berita Ekonomi", isi: "Analisis pasar dan bisnis."}
];

// --- Render Artikel ke Halaman ---
function renderArtikel(list) {
  const container = document.getElementById("hasilPencarian");
  container.innerHTML = "";
  list.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${item.judul}</h3><p>${item.isi}</p>`;
    container.appendChild(div);
  });
}

// --- Fitur Pencarian ---
document.getElementById("searchBtn").addEventListener("click", function() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const hasil = dataArtikel.filter(a => a.judul.toLowerCase().includes(keyword));
  renderArtikel(hasil);
});

// --- Tambah Artikel ---
document.getElementById("addBtn").addEventListener("click", function() {
  const judulBaru = prompt("Masukkan judul artikel:");
  const isiBaru = prompt("Masukkan isi artikel:");
  if (judulBaru && isiBaru) {
    dataArtikel.push({judul: judulBaru, isi: isiBaru});
    renderArtikel(dataArtikel);
  }
});

// --- Hapus Artikel ---
document.getElementById("deleteBtn").addEventListener("click", function() {
  const judulHapus = prompt("Masukkan judul artikel yang ingin dihapus:");
  dataArtikel = dataArtikel.filter(a => a.judul.toLowerCase() !== judulHapus.toLowerCase());
  renderArtikel(dataArtikel);
});

// Render awal
renderArtikel(dataArtikel);
