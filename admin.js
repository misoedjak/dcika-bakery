/* ==========================================================================
   D'Cika Cakes & Bakery — Admin Portal Logic (Auth + Product CRUD + Sync)
   ========================================================================== */

(function () {
  const STORAGE_PRODUCTS = "dcika_custom_products_v1";
  const STORAGE_SETTINGS = "dcika_custom_settings_v1";
  const SESSION_KEY = "dcika_admin_logged_in";

  const ADMIN_USER = "admin";
  const ADMIN_PASS = "dcika2026";

  const defaultProducts = () => JSON.parse(JSON.stringify(window.DCIKA_DATA.products));
  const defaultSettings = () => ({
    whatsappOrder: window.DCIKA_DATA.brand.whatsappOrder,
    whatsappDisplay: window.DCIKA_DATA.brand.whatsappDisplay,
    heroTitle: "Dari Hati Untuk\nSemua Rasa",
    heroLead: "Dipanggang segar setiap hari tanpa pengawet — kue ulang tahun custom, London Cake, dan roti lembut bersertifikat Halal MUI dari 30+ outlet sejak 2011."
  });

  function loadProducts() {
    try {
      const saved = localStorage.getItem(STORAGE_PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return defaultProducts();
  }

  function saveProducts(list) {
    localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(list));
  }

  function loadSettings() {
    try {
      const saved = localStorage.getItem(STORAGE_SETTINGS);
      if (saved) return Object.assign(defaultSettings(), JSON.parse(saved));
    } catch (_) {}
    return defaultSettings();
  }

  function saveSettings(obj) {
    localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(obj));
  }

  let products = loadProducts();
  let settings = loadSettings();
  let uploadedImageDataUrl = "";

  const formatIDR = (n) => "Rp " + Number(n).toLocaleString("id-ID");

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("adminToast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     Auth Handling
     ------------------------------------------------------------------------ */
  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  function updateAuthUI() {
    const authed = sessionStorage.getItem(SESSION_KEY) === "1";
    loginView.style.display = authed ? "none" : "grid";
    dashboardView.classList.toggle("is-visible", authed);
    if (authed) {
      renderStats();
      renderTable();
      fillSettingsForm();
    }
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("loginUser").value.trim();
    const p = document.getElementById("loginPass").value.trim();
    if (u === ADMIN_USER && p === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "1");
      loginError.style.display = "none";
      updateAuthUI();
      showToast("Berhasil masuk ke Admin Portal D'Cika");
    } else {
      loginError.style.display = "block";
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    updateAuthUI();
  });

  /* ------------------------------------------------------------------------
     Stats & Tabs
     ------------------------------------------------------------------------ */
  const catNames = {
    viral: "2026 New & Viral",
    bestseller: "Best Seller",
    birthday: "Birthday & Tart",
    daily: "Long Cake & Korean",
    hampers: "Cookie Jars & Hampers"
  };

  function renderStats() {
    document.getElementById("statProducts").textContent = String(products.length);
    const totalVariants = products.reduce((sum, p) => sum + (p.variants ? p.variants.length : 0), 0);
    document.getElementById("statVariants").textContent = String(totalVariants);
    document.getElementById("statWhatsapp").textContent = settings.whatsappDisplay;
  }

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.getElementById("tabProducts").style.display = target === "products" ? "block" : "none";
      document.getElementById("tabSettings").style.display = target === "settings" ? "block" : "none";
    });
  });

  /* ------------------------------------------------------------------------
     Product Table Rendering & Filters
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("adminSearch");
  const catFilter = document.getElementById("adminCatFilter");

  searchInput.addEventListener("input", renderTable);
  catFilter.addEventListener("change", renderTable);

  function renderTable() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = catFilter.value;
    const tbody = document.getElementById("adminProductTable");

    const filtered = products.filter((p) => {
      const okCat = cat === "all" || p.category === cat;
      const okQuery = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return okCat && okQuery;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding: 36px; color: var(--ink-muted);">Tidak ada produk yang cocok.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (p) => `
        <tr>
          <td>
            <div class="prod-cell">
              <img src="${p.image}" alt="${p.name}" class="prod-thumb">
              <div>
                <div class="prod-name">${p.name}</div>
                <div class="prod-desc-mini">${p.desc}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600; font-size:0.84rem;">${catNames[p.category] || p.category}</div>
            <div style="font-size:0.75rem; color:var(--ink-muted);">${p.badge}</div>
          </td>
          <td>
            <div class="variant-tags">
              ${p.variants.map((v) => `<span class="variant-tag">${v.label}: ${formatIDR(v.price)}</span>`).join("")}
            </div>
          </td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn btn-edit-soft" data-edit="${p.id}">Edit</button>
              <button type="button" class="btn btn-danger-soft" data-delete="${p.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");

    tbody.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openProductModal(btn.dataset.edit));
    });

    tbody.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = products.find((p) => p.id === btn.dataset.delete);
        if (!target) return;
        if (!confirm(`Hapus "${target.name}" dari katalog website?`)) return;
        products = products.filter((p) => p.id !== target.id);
        saveProducts(products);
        renderStats();
        renderTable();
        showToast(`"${target.name}" dihapus dari katalog`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Add / Edit Product Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("productModal");
  const productForm = document.getElementById("productForm");
  const variantListEl = document.getElementById("variantEditorList");
  const uploadInput = document.getElementById("prodImageUpload");

  function addVariantRow(label = "", price = "") {
    const row = document.createElement("div");
    row.className = "variant-editor-row";
    row.innerHTML = `
      <input type="text" class="input var-label" placeholder="Ukuran (mis: 20 cm)" value="${label}" required>
      <input type="number" class="input var-price" placeholder="Harga (mis: 155000)" value="${price}" min="1000" step="500" required>
      <button type="button" class="btn btn-danger-soft var-remove" aria-label="Hapus varian">&times;</button>
    `;
    row.querySelector(".var-remove").addEventListener("click", () => {
      if (variantListEl.children.length > 1) row.remove();
    });
    variantListEl.appendChild(row);
  }

  document.getElementById("addVariantRowBtn").addEventListener("click", () => addVariantRow());

  uploadInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      uploadedImageDataUrl = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageDataUrl = String(reader.result || "");
      showToast("Foto baru siap disimpan");
    };
    reader.readAsDataURL(file);
  });

  function openProductModal(productId = null) {
    uploadedImageDataUrl = "";
    uploadInput.value = "";
    variantListEl.innerHTML = "";

    const existing = productId ? products.find((p) => p.id === productId) : null;
    document.getElementById("modalTitle").textContent = existing ? `Edit: ${existing.name}` : "Tambah Kue Baru";
    document.getElementById("editProductId").value = existing ? existing.id : "";
    document.getElementById("prodName").value = existing ? existing.name : "";
    document.getElementById("prodCategory").value = existing ? existing.category : "viral";
    document.getElementById("prodBadge").value = existing ? existing.badge : "New 2026";
    document.getElementById("prodBadgeType").value = existing ? existing.badgeType : "new";
    document.getElementById("prodDesc").value = existing ? existing.desc : "";

    const presetSel = document.getElementById("prodImagePreset");
    if (existing && Array.from(presetSel.options).some((o) => o.value === existing.image)) {
      presetSel.value = existing.image;
    }

    if (existing && existing.variants.length) {
      existing.variants.forEach((v) => addVariantRow(v.label, v.price));
    } else {
      addVariantRow("16 cm", 145000);
      addVariantRow("20 cm", 215000);
    }

    modal.classList.add("is-open");
  }

  function closeModal() {
    modal.classList.remove("is-open");
  }

  document.getElementById("openAddProductBtn").addEventListener("click", () => openProductModal(null));
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  productForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const name = document.getElementById("prodName").value.trim();
    const category = document.getElementById("prodCategory").value;
    const badge = document.getElementById("prodBadge").value.trim();
    const badgeType = document.getElementById("prodBadgeType").value;
    const desc = document.getElementById("prodDesc").value.trim();
    const presetImage = document.getElementById("prodImagePreset").value;

    const variants = Array.from(variantListEl.querySelectorAll(".variant-editor-row"))
      .map((row) => ({
        label: row.querySelector(".var-label").value.trim(),
        price: Number(row.querySelector(".var-price").value)
      }))
      .filter((v) => v.label && v.price > 0);

    if (variants.length === 0) {
      showToast("Minimal harus ada 1 ukuran & harga");
      return;
    }

    if (editId) {
      const idx = products.findIndex((p) => p.id === editId);
      if (idx !== -1) {
        const prevImg = products[idx].image;
        const chosenImg = uploadedImageDataUrl || (prevImg.startsWith("data:") && presetImage === "assets/official/ig-london-cake.jpg" ? prevImg : presetImage);
        products[idx] = { id: editId, name, category, badge, badgeType, desc, image: chosenImg, variants };
      }
      showToast(`"${name}" diperbarui & langsung tayang di website`);
    } else {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-4);
      products.unshift({
        id: slug,
        name,
        category,
        badge,
        badgeType,
        desc,
        image: uploadedImageDataUrl || presetImage,
        variants
      });
      showToast(`"${name}" ditambahkan & langsung tayang di website`);
    }

    saveProducts(products);
    renderStats();
    renderTable();
    closeModal();
  });

  /* ------------------------------------------------------------------------
     Settings & Reset
     ------------------------------------------------------------------------ */
  function fillSettingsForm() {
    document.getElementById("setWhatsapp").value = settings.whatsappOrder;
    document.getElementById("setWhatsappDisplay").value = settings.whatsappDisplay;
    document.getElementById("setHeroTitle").value = settings.heroTitle.replace(/\n/g, " ");
    document.getElementById("setHeroLead").value = settings.heroLead;
  }

  document.getElementById("settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    settings = {
      whatsappOrder: document.getElementById("setWhatsapp").value.trim(),
      whatsappDisplay: document.getElementById("setWhatsappDisplay").value.trim(),
      heroTitle: document.getElementById("setHeroTitle").value.trim(),
      heroLead: document.getElementById("setHeroLead").value.trim()
    };
    saveSettings(settings);
    renderStats();
    showToast("Pengaturan website & WhatsApp tersimpan");
  });

  document.getElementById("resetDefaultBtn").addEventListener("click", () => {
    if (!confirm("Kembalikan seluruh katalog & pengaturan ke data awal D'Cika 2026?")) return;
    localStorage.removeItem(STORAGE_PRODUCTS);
    localStorage.removeItem(STORAGE_SETTINGS);
    products = defaultProducts();
    settings = defaultSettings();
    renderStats();
    renderTable();
    fillSettingsForm();
    showToast("Data katalog dikembalikan ke default");
  });

  updateAuthUI();
})();
