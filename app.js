(function () {
  var sl = String.fromCharCode(47);
  var waNum = "6282136673773";
  var waBase = "https:" + sl + sl + "wa.me" + sl + waNum + "?text=";
  var mapUrl = "https:" + sl + sl + "maps.app.goo.gl" + sl + "ejvzwo9HcNH4m2cA9";

  function goWA(msg) {
    return waBase + encodeURIComponent(msg);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("a.btn-wa, #wa-layanan-pill").forEach(function (el) {
      el.href = goWA("Halo Mbok Etty PATI COOKIES, saya ingin pesan / konsultasi kue.");
    });
    document.querySelectorAll("a.btn-blue").forEach(function (el) {
      el.href = mapUrl;
    });

    var db = window.DATA_PRODUK_MEPC || window.dataProduk || window.produkMEPC || window.products || [];
    var grid = document.getElementById("product-grid");
    var wrap = document.getElementById("catalog-wrapper");
    var subBox = document.getElementById("sub-filters");
    var tab = "cookies", flavor = "all", q = "";

    window.lihatFoto = function (src, nama, ket) {
      var m = document.getElementById("img-modal");
      if (!m) return;
      document.getElementById("modal-img").src = src;
      document.getElementById("modal-title").textContent = nama;
      document.getElementById("modal-sub").textContent = ket;
      m.classList.add("open");
    };

    function render() {
      if (!grid) return;
      if (!db.length) {
        grid.innerHTML = "<p style='padding:20px;text-align:center;'>Memuat data produk... Pastikan file data-produk.js tersimpan di folder yang sama.</p>";
        return;
      }
      var list = db.filter(function (x) {
        var kat = x.kategori || x.category || "cookies";
        var rasa = x.subRasa || x.flavor || "all";
        var nm = (x.nama || x.name || "").toLowerCase();
        var kd = (x.kode || x.code || "").toLowerCase();
        if (kat !== tab) return false;
        if (tab === "cookies" && flavor !== "all" && rasa !== flavor) return false;
        if (q && nm.indexOf(q) === -1 && kd.indexOf(q) === -1) return false;
        return true;
      });

      grid.innerHTML = list.map(function (item) {
        var nama = item.nama || item.name || "Produk MEPC";
        var kode = item.kode || item.code || "-";
        var kem = item.kemasan || item.pack || "Toples";
        var bhn = item.bahan || item.ingredients || "Bahan pilihan berkualitas";
        var pirt = item.pirt || "Terdaftar Dinkes Kab. Pati";
        var stok = item.stok || item.stock || "PO";
        var hrg = Number(item.harga || item.price || 0);
        var foto = item.foto || item.image || "logo-mepc.png";
        var aman = nama.replace(/'/g, "");

        var linkOrder = goWA("Halo Mbok Etty PATI COOKIES, saya ingin pesan *" + nama + "* (" + kode + " - " + kem + ").");
        var linkHarga = goWA("Halo Mbok Etty PATI COOKIES, mohon info harga terbaru *" + nama + "* (" + kode + " - " + kem + ").");
        var blokHrg = hrg > 0
          ? '<div class="price-label">Rp ' + hrg.toLocaleString("id-ID") + '</div>'
          : '<a class="price-link-wa" href="' + linkHarga + '" target="_blank" rel="noopener">Harga hubungi Mbok Etty, Yuk &rarr;</a>';

        return '<article class="product-card"><div>' +
          '<div class="card-top-bar"><span class="kode-badge">' + kode + '</span><span class="stock-badge ' + (stok === "Ready Stock" ? "stock-ready" : "stock-po") + '">' + stok + '</span></div>' +
          '<div class="photo-circle-frame" onclick="lihatFoto(\'' + foto + '\',\'' + aman + '\',\'' + kode + ' - ' + kem + '\')"><div class="photo-circle-inner"><img src="' + foto + '" alt="' + nama + '" onerror="this.src=\'logo-mepc.png\'"/></div></div>' +
          '<div class="title-art-box" onclick="lihatFoto(\'' + foto + '\',\'' + aman + '\',\'' + kode + ' - ' + kem + '\')"><div class="fallback-title">' + nama + '</div><div class="kemasan-tag">' + kem + '</div></div>' +
          '<div class="ingredients-box"><strong>Bahan:</strong> ' + bhn + '</div>' +
          '<div class="pirt-text">PIRT: ' + pirt + '</div></div>' +
          '<div class="card-footer">' + blokHrg + '<a class="btn-order-card" href="' + linkOrder + '" target="_blank" rel="noopener">Pesan via WhatsApp</a></div></article>';
      }).join("");
    }

    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".tab-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        tab = b.dataset.tab;
        if (wrap) wrap.className = "catalog-wrapper theme-" + tab;
        if (subBox) subBox.style.display = tab === "cookies" ? "flex" : "none";
        render();
      });
    });

    document.querySelectorAll(".sub-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".sub-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        flavor = b.dataset.flavor;
        render();
      });
    });

    var inp = document.getElementById("search-input");
    if (inp) inp.addEventListener("input", function (e) { q = e.target.value.toLowerCase(); render(); });
    render();
  });
})();
