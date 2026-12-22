const WA_NO = "6282136673773";
let activeTab = "cookies", activeFlavor = "all", searchQuery = "";
const gridEl = document.getElementById("product-grid");
const wrapperEl = document.getElementById("catalog-wrapper");
const subFiltersEl = document.getElementById("sub-filters");

function linkWA(teks) {
  const s = "/";
  return "https:" + s + s + "wa.me" + s + WA_NO + "?text=" + encodeURIComponent(teks);
}

function bukaPratinjauFoto(src, nama, kemasan, kode) {
  document.getElementById("modal-img").src = src;
  document.getElementById("modal-title").textContent = nama;
  document.getElementById("modal-sub").textContent = "Kode: " + kode + " | Kemasan: " + kemasan;
  document.getElementById("img-modal").classList.add("open");
}

function renderProducts() {
  if (!gridEl || typeof DATA_PRODUK_MEPC === "undefined") return;
  const hasil = DATA_PRODUK_MEPC.filter(p => {
    if (p.kategori !== activeTab) return false;
    if (activeTab === "cookies" && activeFlavor !== "all" && p.subRasa !== activeFlavor) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.nama.toLowerCase().includes(q) || p.kode.toLowerCase().includes(q);
    }
    return true;
  });

  gridEl.innerHTML = hasil.map(item => {
    const foto = item.foto || "logo-mepc.png";
    const namaAman = item.nama.replace(/'/g, "");
    const waOrder = linkWA(`Halo Mbok Etty PATI COOKIES, saya ingin pesan *${item.nama}* (${item.kode} - ${item.kemasan}).`);
    const waHarga = linkWA(`Halo Mbok Etty PATI COOKIES, boleh info harga terbaru *${item.nama}* (${item.kode} - ${item.kemasan})?`);
    const blokHarga = item.harga > 0
      ? `<div class="price-label">Rp ${Number(item.harga).toLocaleString("id-ID")} <span style="font-size:0.74rem;color:#6b7280;font-weight:400;">(Acuan)</span></div>`
      : `<a class="price-link-wa" href="${waHarga}" target="_blank" rel="noopener">Harga hubungi Mbok Etty, Yuk &rarr;</a>`;

    return `<article class="product-card"><div>
      <div class="card-top-bar"><span class="kode-badge">${item.kode}</span><span class="stock-badge ${item.stok === "Ready Stock" ? "stock-ready" : "stock-po"}">${item.stok}</span></div>
      <div class="photo-circle-frame" onclick="bukaPratinjauFoto('${foto}','${namaAman}','${item.kemasan}','${item.kode}')"><div class="photo-circle-inner"><img src="${foto}" alt="${item.nama}" onerror="this.src='logo-mepc.png'"/></div></div>
      <div class="title-art-box" onclick="bukaPratinjauFoto('${foto}','${namaAman}','${item.kemasan}','${item.kode}')"><div class="fallback-title">${item.nama}</div><div class="kemasan-tag">${item.kemasan}</div></div>
      <div class="ingredients-box"><strong>Bahan Dasar:</strong> ${item.bahan}</div>
      <div class="pirt-text">PIRT: ${item.pirt}</div>
    </div><div class="card-footer">${blokHarga}<a class="btn-order-card" href="${waOrder}" target="_blank" rel="noopener">Pesan via WhatsApp</a></div></article>`;
  }).join("");
}

document.querySelectorAll(".tab-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeTab = btn.dataset.tab;
  wrapperEl.className = "catalog-wrapper theme-" + activeTab;
  subFiltersEl.style.display = activeTab === "cookies" ? "flex" : "none";
  renderProducts();
}));

document.querySelectorAll(".sub-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".sub-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFlavor = btn.dataset.flavor;
  renderProducts();
}));

document.getElementById("search-input")?.addEventListener("input", e => { searchQuery = e.target.value; renderProducts(); });
document.addEventListener("DOMContentLoaded", renderProducts);
