(() => {
  const s = document.createElement("section");
  s.innerHTML = `<h2>Simulasi</h2>
  <p>Angka (pisahkan dengan koma): <input id="angka" value="50,30,70,20,40,60,80"></p>
  <p>Angka yang dicari: <input id="cari" value="60"></p>
  <div><button>Sorting</button> <button>Linear Search</button> <button>Binary Search</button> <button>Hashing</button> <button>Binary Search Tree</button></div>
  <p id="ket"></p><div id="layar" style="overflow-x:auto"></div>`;
  document.querySelector("main").appendChild(s);

  const el = id => s.querySelector("#" + id);
  const tombol = s.querySelectorAll("button");
  const jeda = () => new Promise(r => setTimeout(r, 600));
  const tulis = t => el("ket").textContent = t;

  function kotak(a, aktif = []) {
    el("layar").innerHTML = a.map((v, i) =>
      `<span style="display:inline-block;margin:4px;padding:10px 14px;border-radius:8px;border:1px solid #5ee0d0;${aktif.includes(i) ? "background:#5ee0d0;color:#0f1530" : ""}">${v}</span>`).join("");
  }

  async function sorting(a) {
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < a.length - i - 1; j++) {
        kotak(a, [j, j + 1]); tulis(`Bandingkan ${a[j]} dan ${a[j + 1]}`); await jeda();
        if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    kotak(a); tulis("Bubble sort selesai.");
  }

  async function linear(a, x) {
    for (let i = 0; i < a.length; i++) {
      kotak(a, [i]); tulis(`Periksa indeks ${i}`); await jeda();
      if (a[i] === x) return tulis(`${x} ditemukan di indeks ${i}.`);
    }
    tulis(`${x} tidak ditemukan.`);
  }

  async function binary(a, x) {
    a.sort((p, q) => p - q);
    let l = 0, r = a.length - 1;
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      kotak(a, [m]); tulis(`Data diurutkan. Cek tengah: ${a[m]}`); await jeda();
      if (a[m] === x) return tulis(`${x} ditemukan di indeks ${m} (setelah diurutkan).`);
      if (a[m] < x) l = m + 1; else r = m - 1;
    }
    tulis(`${x} tidak ditemukan.`);
  }

  function hashing(a) {
    const t = Array.from({ length: 10 }, () => []);
    a.forEach(v => t[((v % 10) + 10) % 10].push(v));
    el("layar").innerHTML = t.map((isi, i) => `<div>Indeks ${i}: ${isi.join(" → ")}</div>`).join("");
    tulis("Rumus: indeks = angka mod 10. Collision ditangani dengan chaining.");
  }

  function bst(a) {
    let akar = null;
    for (const v of a) {
      const baru = { v };
      if (!akar) { akar = baru; continue; }
      let n = akar;
      while (v !== n.v) {
        const sisi = v < n.v ? "kiri" : "kanan";
        if (!n[sisi]) { n[sisi] = baru; break; }
        n = n[sisi];
      }
    }
    let x = 0, tinggi = 0, garis = "", bulat = "";
    (function atur(n, d) {
      if (!n) return;
      atur(n.kiri, d + 1);
      n.x = 30 + x++ * 45; n.y = 30 + d * 60; tinggi = Math.max(tinggi, n.y);
      atur(n.kanan, d + 1);
    })(akar, 0);
    (function gambar(n) {
      for (const c of [n.kiri, n.kanan]) if (c) {
        garis += `<line x1="${n.x}" y1="${n.y}" x2="${c.x}" y2="${c.y}" stroke="#aaa"/>`;
        gambar(c);
      }
      bulat += `<circle cx="${n.x}" cy="${n.y}" r="19" fill="#5ee0d0"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="#0f1530">${n.v}</text>`;
    })(akar);
    el("layar").innerHTML = `<svg width="${x * 45 + 30}" height="${tinggi + 30}">${garis}${bulat}</svg>`;
    tulis("Lebih kecil ke kiri, lebih besar ke kanan. Angka kembar diabaikan.");
  }

  const aksi = [sorting, linear, binary, hashing, bst];
  tombol.forEach((b, i) => b.onclick = async () => {
    const a = el("angka").value.split(",").filter(t => t.trim()).map(Number);
    if (!a.length || a.some(isNaN)) return tulis("Isi angka saja, pisahkan dengan koma.");
    tombol.forEach(t => t.disabled = true);
    await aksi[i](a, Number(el("cari").value));
    tombol.forEach(t => t.disabled = false);
  });
})();