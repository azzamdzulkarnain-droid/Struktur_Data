const menu = document.getElementById("menu");
const materi = document.querySelectorAll("section");
const tombol = [];

function tampil(nomor) {
  materi.forEach((m, i) => m.hidden = i !== nomor);
  tombol.forEach((t, i) => t.classList.toggle("aktif", i === nomor));
}

materi.forEach((m, i) => {
  const t = document.createElement("button");
  t.textContent = m.querySelector("h2").textContent;
  t.onclick = () => tampil(i);
  menu.appendChild(t);
  tombol.push(t);
});

tampil(0);