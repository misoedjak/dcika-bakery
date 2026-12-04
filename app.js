/* ==========================================================================
   D'Cika Cakes & Bakery — Interactive Application Logic
   ========================================================================== */

(function () {
  const data = window.DCIKA_DATA;
  if (!data) return;

  // Sync admin edits from localStorage (if any)
  function applyAdminOverrides() {
    try {
      const savedProducts = localStorage.getItem("dcika_custom_products_v1");
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          data.products = parsed;
        }
      }
      const savedSettings = localStorage.getItem("dcika_custom_settings_v1");
      if (savedSettings) {
        const s = JSON.parse(savedSettings);
        if (s.whatsappOrder) data.brand.whatsappOrder = s.whatsappOrder;
        if (s.whatsappDisplay) data.brand.whatsappDisplay = s.whatsappDisplay;
        if (s.heroTitle) {
          const titleEl = document.querySelector(".video-hero-title");
          if (titleEl) titleEl.textContent = s.heroTitle;
        }
        if (s.heroLead) {
          const leadEl = document.querySelector(".video-hero-lead");
          if (leadEl) leadEl.textContent = s.heroLead;
        }
      }
    } catch (_) {}
  }

  applyAdminOverrides();

  window.addEventListener("storage", (e) => {
    if (e.key === "dcika_custom_products_v1" || e.key === "dcika_custom_settings_v1") {
      applyAdminOverrides();
      data.products.forEach((p) => {
        if (state.selectedVariants[p.id] === undefined) state.selectedVariants[p.id] = 0;
      });
      renderCatalog();
    }
  });

  const state = {
    activeHeroIndex: 0,
    activeCategory: "all",
    searchQuery: "",
    activeRegion: "all",
    priceRegion: "jabodetabek",
    showAllMobile: false,
    showAllOutlets: false,
    selectedVariants: {},
    cart: [],
    studioStyle: {
      label: "Photo Cake (20–24 cm)",
      min: 200000,
      max: 330000,
      lead: "Same Day / H-1"
    }
  };

  // Initialize default variant selection per product
  data.products.forEach((p) => {
    state.selectedVariants[p.id] = 0;
  });

  // Currency formatter & Regional Price Adjustment
  const formatIDR = (amount) =>
    "Rp " + Number(amount).toLocaleString("id-ID");

  const getRegionalPrice = (basePrice) =>
    state.priceRegion === "sulawesi" ? basePrice + 10000 : basePrice;

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     1. Full-Bleed Cinematic Video Hero Controls
     ------------------------------------------------------------------------ */
  function initHeroVideo() {
    const video = document.getElementById("heroVideo");
    const playPauseBtn = document.getElementById("heroPlayPauseBtn");
    const muteBtn = document.getElementById("heroMuteBtn");
    const iconPause = document.getElementById("iconPause");
    const iconPlay = document.getElementById("iconPlay");
    const iconMuted = document.getElementById("iconMuted");
    const iconUnmuted = document.getElementById("iconUnmuted");
    const progressFill = document.getElementById("heroVideoProgress");

    if (!video) return;

    function syncPlayState() {
      const paused = video.paused;
      if (iconPause) iconPause.style.display = paused ? "none" : "block";
      if (iconPlay) iconPlay.style.display = paused ? "block" : "none";
    }

    function syncMuteState() {
      const muted = video.muted;
      if (iconMuted) iconMuted.style.display = muted ? "block" : "none";
      if (iconUnmuted) iconUnmuted.style.display = muted ? "none" : "block";
    }

    if (playPauseBtn) {
      playPauseBtn.addEventListener("click", () => {
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
        syncPlayState();
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        syncMuteState();
      });
    }

    video.addEventListener("timeupdate", () => {
      if (progressFill && video.duration) {
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        progressFill.style.width = pct + "%";
      }
    });

    video.addEventListener("play", syncPlayState);
    video.addEventListener("pause", syncPlayState);
    syncPlayState();
    syncMuteState();
  }

  /* ------------------------------------------------------------------------
     2. Interactive Katalog & Live Size/Price Selector
     ------------------------------------------------------------------------ */
  function initCatalog() {
    const filterWrap = document.getElementById("categoryFilters");
    const searchInput = document.getElementById("catalogSearchInput");

    filterWrap.innerHTML = data.categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat.id === state.activeCategory ? "is-active" : ""}" role="tab" aria-selected="${cat.id === state.activeCategory}" data-cat="${cat.id}">
          ${cat.label}
        </button>
      `
      )
      .join("");

    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.activeCategory = btn.dataset.cat;
      filterWrap.querySelectorAll("[data-cat]").forEach((el) => {
        const active = el.dataset.cat === state.activeCategory;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });

    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      renderCatalog();
    });

    // Regional price switcher (Jabodetabek vs Makassar & Kendari)
    const priceSwitch = document.getElementById("priceRegionSwitch");
    const priceNote = document.getElementById("priceRegionNote");
    if (priceSwitch) {
      priceSwitch.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-price-region]");
        if (!btn) return;
        state.priceRegion = btn.dataset.priceRegion;
        priceSwitch.querySelectorAll("[data-price-region]").forEach((el) => {
          const active = el.dataset.priceRegion === state.priceRegion;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-selected", String(active));
        });
        if (priceNote) {
          priceNote.textContent =
            state.priceRegion === "sulawesi"
              ? "Menampilkan estimasi Price List 2026 Makassar & Kendari (+Rp 10.000/item)."
              : "Menampilkan katalog Price List 2026 Jakarta, Bogor, Bekasi & Depok.";
        }
        const areaSel = document.getElementById("orderBranchArea");
        if (areaSel) {
          areaSel.value = state.priceRegion === "sulawesi" ? "Makassar & Kendari" : "Bekasi";
        }
        renderCatalog();
      });
    }

    renderCatalog();
  }

  function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const moreWrap = document.getElementById("catalogMoreWrap");
    const filtered = data.products.filter((p) => {
      const matchesCat =
        state.activeCategory === "all" || p.category === state.activeCategory;
      const matchesQuery =
        !state.searchQuery ||
        p.name.toLowerCase().includes(state.searchQuery) ||
        p.desc.toLowerCase().includes(state.searchQuery);
      return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
      if (moreWrap) moreWrap.innerHTML = "";
      grid.innerHTML = `
        <div class="catalog-empty">
          <p style="font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; margin-bottom: 6px;">Menu tidak ditemukan</p>
          <p style="color: var(--ink-secondary); font-size: 0.92rem;">Coba kata kunci lain seperti "London Cake", "Blueberry", atau "Hampers".</p>
        </div>
      `;
      return;
    }

    const isCompactCatalog =
      state.activeCategory === "all" &&
      !state.searchQuery &&
      filtered.length > 6;

    const visibleItems =
      isCompactCatalog && !state.showAllMobile ? filtered.slice(0, 6) : filtered;

    grid.innerHTML = visibleItems
      .map((product) => {
        const selectedIdx = state.selectedVariants[product.id] || 0;
        const activeVariant = product.variants[selectedIdx];
        const badgeClass =
          product.badgeType === "new"
            ? "is-new"
            : product.badgeType === "preorder"
            ? "is-preorder"
            : "";

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media">
              <img src="${product.image}" alt="${product.name}" loading="lazy">
              <span class="product-badge ${badgeClass}">${product.badge}</span>
            </div>
            <div class="product-body">
              <div class="product-header">
                <h3 class="product-title">${product.name}</h3>
              </div>
              <p class="product-desc">${product.desc}</p>
              <div class="variant-group" role="group" aria-label="Pilih ukuran ${product.name}">
                ${product.variants
                  .map(
                    (v, idx) => `
                  <button type="button" class="variant-chip ${idx === selectedIdx ? "is-selected" : ""}" data-variant-idx="${idx}">
                    ${v.label}
                  </button>
                `
                  )
                  .join("")}
              </div>
              <div class="product-footer">
                <div class="product-price-wrap">
                  <span class="product-price-label">${i18n.t("catalog.sizePrefix")} ${activeVariant.label}</span>
                  <span class="product-price">${formatIDR(getRegionalPrice(activeVariant.price))}</span>
                </div>
                <button type="button" class="btn btn-dark btn-sm" data-add-cart="${product.id}">
                  ${i18n.t("catalog.addCart")}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Bind variant selection & add-to-cart
    grid.querySelectorAll(".product-card").forEach((card) => {
      const productId = card.dataset.productId;
      card.querySelectorAll("[data-variant-idx]").forEach((chip) => {
        chip.addEventListener("click", () => {
          state.selectedVariants[productId] = Number(chip.dataset.variantIdx);
          renderCatalog();
        });
      });

      const addBtn = card.querySelector("[data-add-cart]");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          addToCart(productId, state.selectedVariants[productId] || 0);
        });
      }
    });

    // "Lihat Semua Menu" toggle button (desktop & mobile)
    if (moreWrap) {
      if (isCompactCatalog) {
        moreWrap.innerHTML = `
          <button type="button" class="btn btn-outline btn-sm" id="toggleAllCatalogBtn">
            ${state.showAllMobile ? i18n.t("catalog.showLess") : `${i18n.t("catalog.showAll")} (${filtered.length})`}
          </button>
        `;
        const toggleBtn = document.getElementById("toggleAllCatalogBtn");
        if (toggleBtn) {
          toggleBtn.addEventListener("click", () => {
            state.showAllMobile = !state.showAllMobile;
            renderCatalog();
          });
        }
      } else {
        moreWrap.innerHTML = "";
      }
    }
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderCatalog, 150);
  });

  /* ------------------------------------------------------------------------
     3. Custom Cake Estimator
     ------------------------------------------------------------------------ */
  function initStudioEstimator() {
    const styleWrap = document.getElementById("studioStyleOptions");
    const rangeEl = document.getElementById("studioEstimateRange");
    const leadEl = document.getElementById("studioEstimateLead");
    const baseSelect = document.getElementById("studioBaseSelect");
    const noteInput = document.getElementById("studioNoteInput");
    const waBtn = document.getElementById("studioWhatsappBtn");

    styleWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-style]");
      if (!btn) return;
      styleWrap.querySelectorAll("[data-style]").forEach((el) => el.classList.remove("is-active"));
      btn.classList.add("is-active");

      state.studioStyle = {
        label: btn.textContent.trim(),
        min: Number(btn.dataset.min),
        max: Number(btn.dataset.max),
        lead: btn.dataset.lead
      };

      rangeEl.textContent = `${formatIDR(state.studioStyle.min)} – ${formatIDR(state.studioStyle.max)}`;
      leadEl.textContent = `Estimasi pengerjaan: ${state.studioStyle.lead}`;
    });

    waBtn.addEventListener("click", () => {
      const base = baseSelect.value;
      const note = noteInput.value.trim();
      const lines = [
        "Halo Admin D'Cika Cakes & Bakery, saya ingin konsultasi Custom Cake:",
        `- Model: ${state.studioStyle.label}`,
        `- Base Rasa: ${base}`,
        `- Estimasi Budget: ${formatIDR(state.studioStyle.min)} – ${formatIDR(state.studioStyle.max)}`
      ];
      if (note) lines.push(`- Tema/Ucapan: ${note}`);
      lines.push("Mohon info ketersediaan jadwal pembuatannya ya. Terima kasih!");

      const url = `https://wa.me/${data.brand.whatsappOrder}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /* ------------------------------------------------------------------------
     4. Omnichannel Links & Outlet Locator
     ------------------------------------------------------------------------ */
  function initChannels() {
    const grid = document.getElementById("channelGrid");
    grid.innerHTML = data.brand.channels
      .map(
        (ch) => `
        <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="channel-link">
          <span>
            ${ch.name}
            <span class="channel-sub">${ch.sub}</span>
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7"/><path d="M7 7h10v10"/>
          </svg>
        </a>
      `
      )
      .join("");
  }

  let outletMap = null;
  let outletMarkerLayer = null;
  let outletMarkerByName = {};
  let lastMappedRegion = null;

  function initOutletMap() {
    const mapEl = document.getElementById("outletMap");
    if (!mapEl || typeof window.L === "undefined") return;

    outletMap = window.L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true,
      zoomAnimation: true,
      fadeAnimation: true,
      markerZoomAnimation: true,
      inertia: true,
      inertiaDeceleration: 2400,
      zoomSnap: 0.25
    }).setView([-6.265, 106.925], 11);

    window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 18,
        keepBuffer: 6,
        updateWhenIdle: false
      }
    ).addTo(outletMap);

    outletMarkerLayer = window.L.layerGroup().addTo(outletMap);
  }

  function updateOutletMap(items, shouldAnimate = true) {
    if (!outletMap || !outletMarkerLayer || typeof window.L === "undefined") return;

    // Skip rebuilding markers & re-flying if region did not change (e.g. "See More" toggle)
    if (lastMappedRegion === state.activeRegion) return;
    const prevRegion = lastMappedRegion;
    lastMappedRegion = state.activeRegion;

    outletMarkerLayer.clearLayers();
    outletMarkerByName = {};

    const coords = [];
    items.forEach((o) => {
      if (typeof o.lat !== "number" || typeof o.lng !== "number") return;
      coords.push([o.lat, o.lng]);

      const icon = window.L.divIcon({
        className: "dcika-pin-icon",
        html: `<div class="dcika-pin-wrap"><span class="dcika-pin-pulse"></span><span class="dcika-pin-core"></span></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]
      });

      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.name)}`;
      const popupHtml = `
        <div class="dcika-map-popup">
          <span class="dcika-map-popup-area">${o.area}</span>
          <div class="dcika-map-popup-name">${o.name}</div>
          <div class="dcika-map-popup-addr">${o.address}</div>
          <div class="dcika-map-popup-foot">
            <span>${o.hours}</span>
            <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="dcika-map-popup-link">${i18n.t("outlet.openMaps")} ↗</a>
          </div>
        </div>
      `;

      const marker = window.L.marker([o.lat, o.lng], { icon })
        .bindPopup(popupHtml, { autoPanPadding: [40, 40] })
        .addTo(outletMarkerLayer);

      outletMarkerByName[o.name] = { marker, lat: o.lat, lng: o.lng };
    });

    if (coords.length > 0 && shouldAnimate && prevRegion !== null) {
      const isCrossIsland = prevRegion === "sulawesi" || state.activeRegion === "sulawesi";
      const flyDuration = isCrossIsland ? 1.75 : 1.3;
      const flyEase = isCrossIsland ? 0.15 : 0.18;

      if (state.activeRegion === "all") {
        outletMap.flyTo([-6.265, 106.925], 11, {
          duration: flyDuration,
          easeLinearity: flyEase
        });
      } else {
        const bounds = window.L.latLngBounds(coords);
        outletMap.flyToBounds(bounds, {
          padding: [48, 48],
          maxZoom: 13,
          duration: flyDuration,
          easeLinearity: flyEase
        });
      }
    }
  }

  function initOutlets() {
    initOutletMap();
    const tabs = document.getElementById("regionTabs");
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-region]");
      if (!btn) return;
      state.activeRegion = btn.dataset.region;
      state.showAllOutlets = false;
      tabs.querySelectorAll("[data-region]").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.region === state.activeRegion);
      });
      renderOutlets();
    });
    renderOutlets();
  }

  function renderOutlets() {
    const grid = document.getElementById("outletGrid");
    const moreWrap = document.getElementById("outletMoreWrap");
    const items =
      state.activeRegion === "all"
        ? data.outlets
        : data.outlets.filter((o) => o.region === state.activeRegion);

    updateOutletMap(items);

    const INITIAL_LIMIT = 6;
    const hasMore = items.length > INITIAL_LIMIT;
    const visibleItems =
      hasMore && !state.showAllOutlets ? items.slice(0, INITIAL_LIMIT) : items;

    grid.innerHTML = visibleItems
      .map(
        (o) => `
        <article class="outlet-card" data-outlet-name="${o.name.replace(/"/g, "&quot;")}">
          <span class="outlet-area">${o.area}</span>
          <h3 class="outlet-name">${o.name}</h3>
          <p class="outlet-address">${o.address}</p>
          <div class="outlet-actions">
            <span class="tabular" style="color: var(--ink-muted); font-size: 0.78rem;">${o.hours}</span>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.name)}" target="_blank" rel="noopener noreferrer" class="outlet-map-link">
              Buka Maps
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7"/><path d="M7 7h10v10"/>
              </svg>
            </a>
          </div>
        </article>
      `
      )
      .join("");

    // Clicking an outlet card smoothly glides the map to that pin and opens popup on arrival
    grid.querySelectorAll(".outlet-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const entry = outletMarkerByName[card.dataset.outletName];
        if (entry && outletMap) {
          outletMap.closePopup();
          document.getElementById("outletMap").scrollIntoView({ behavior: "smooth", block: "center" });
          outletMap.once("moveend", () => {
            entry.marker.openPopup();
          });
          outletMap.flyTo([entry.lat, entry.lng], 14, {
            duration: 1.35,
            easeLinearity: 0.16
          });
        }
      });
    });

    if (moreWrap) {
      if (hasMore) {
        moreWrap.innerHTML = `
          <button type="button" class="btn btn-outline btn-sm" id="toggleAllOutletsBtn">
            ${state.showAllOutlets ? i18n.t("catalog.showLess") : `${i18n.t("outlet.showAll")} (${items.length})`}
          </button>
        `;
        const toggleBtn = document.getElementById("toggleAllOutletsBtn");
        if (toggleBtn) {
          toggleBtn.addEventListener("click", () => {
            state.showAllOutlets = !state.showAllOutlets;
            renderOutlets();
          });
        }
      } else {
        moreWrap.innerHTML = "";
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Order Bag Drawer & WhatsApp Checkout
     ------------------------------------------------------------------------ */
  function addToCart(productId, variantIdx) {
    const product = data.products.find((p) => p.id === productId);
    if (!product) return;
    const variant = product.variants[variantIdx] || product.variants[0];
    const effectivePrice = getRegionalPrice(variant.price);
    const regionTag = state.priceRegion === "sulawesi" ? "Sulawesi" : "Jabodetabek";
    const key = `${product.id}__${variant.label}__${regionTag}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        name: product.name,
        variantLabel: `${variant.label} · ${regionTag}`,
        price: effectivePrice,
        image: product.image,
        qty: 1
      });
    }

    renderCart();
    showToast(`${product.name} (${variant.label}) ditambahkan ke pesanan`);
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    renderCart();
  }

  function renderCart() {
    const countEl = document.getElementById("headerCartCount");
    const bodyEl = document.getElementById("cartBody");
    const totalEl = document.getElementById("cartTotalValue");
    const checkoutBtn = document.getElementById("checkoutWhatsappBtn");

    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    countEl.textContent = String(totalItems);
    totalEl.textContent = formatIDR(totalPrice);
    checkoutBtn.disabled = state.cart.length === 0;
    checkoutBtn.style.opacity = state.cart.length === 0 ? "0.5" : "1";

    if (state.cart.length === 0) {
      bodyEl.innerHTML = `
        <div class="cart-empty">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <p style="font-weight: 600; color: var(--ink-primary);">Keranjang masih kosong</p>
          <p style="font-size: 0.88rem;">Pilih kue atau hampers dari katalog untuk membuat ringkasan pesanan WhatsApp otomatis.</p>
        </div>
      `;
      return;
    }

    bodyEl.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">Varian: ${item.variantLabel} · ${formatIDR(item.price)}</div>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button type="button" data-qty-dec="${item.key}" aria-label="Kurangi jumlah">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${item.key}" aria-label="Tambah jumlah">+</button>
              </div>
              <span class="tabular" style="font-weight: 700; font-size: 0.9rem;">${formatIDR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    bodyEl.querySelectorAll("[data-qty-dec]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyDec, -1));
    });
    bodyEl.querySelectorAll("[data-qty-inc]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyInc, 1));
    });
  }

  function initDrawerAndNav() {
    const drawer = document.getElementById("orderDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("openCartBtn");
    const closeBtn = document.getElementById("closeCartBtn");
    const checkoutBtn = document.getElementById("checkoutWhatsappBtn");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    openBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawer(false);
    });

    checkoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0) return;
      const customerName = document.getElementById("orderCustomerName").value.trim() || "Pelanggan D'Cika";
      const greeting = document.getElementById("orderCakeGreeting").value.trim();
      const area = document.getElementById("orderBranchArea").value;
      const total = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

      const itemLines = state.cart.map(
        (i, idx) => `${idx + 1}. ${i.name} (${i.variantLabel}) × ${i.qty} = ${formatIDR(i.price * i.qty)}`
      );

      const messageLines = [
        "Halo Admin D'Cika Cakes & Bakery, saya ingin memesan:",
        "",
        ...itemLines,
        "",
        `Estimasi Total: ${formatIDR(total)}`,
        `Nama Pemesan: ${customerName}`,
        `Wilayah Outlet: ${area}`
      ];

      if (greeting) {
        messageLines.push(`Ucapan di Kue: ${greeting}`);
      }

      const url = `https://wa.me/${data.brand.whatsappOrder}?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    // Mobile Nav Toggle
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileSheet = document.getElementById("mobileNavSheet");
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileSheet.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileSheet.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileSheet.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const i18n = window.DCIKA_I18N || { t: (k) => k, getLang: () => "id", setLang: () => {}, applyDOM: () => {} };

  function renderCategoryFilters() {
    const filterWrap = document.getElementById("categoryFilters");
    if (!filterWrap) return;
    filterWrap.innerHTML = data.categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat.id === state.activeCategory ? "is-active" : ""}" role="tab" aria-selected="${cat.id === state.activeCategory}" data-cat="${cat.id}">
          ${i18n.t("cat." + cat.id)}
        </button>
      `
      )
      .join("");
  }

  function initLanguageSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        i18n.setLang(btn.dataset.langBtn);
      });
    });

    window.addEventListener("dcika:langchange", () => {
      renderCategoryFilters();
      renderCatalog();
      renderOutlets();
      renderCart();
      const priceNote = document.getElementById("priceRegionNote");
      if (priceNote) {
        priceNote.textContent = i18n.t(
          state.priceRegion === "sulawesi" ? "catalog.noteSul" : "catalog.noteJabo"
        );
      }
      const leadEl = document.getElementById("studioEstimateLead");
      if (leadEl) {
        leadEl.textContent = `${i18n.t("studio.leadPrefix")} ${state.studioStyle.lead}`;
      }
    });

    i18n.applyDOM();
  }

  // Collapse portion guide by default on mobile so Custom Cake stays super clean
  const portionDisclosure = document.querySelector(".portion-disclosure");
  if (portionDisclosure && window.innerWidth <= 760) {
    portionDisclosure.removeAttribute("open");
  }

  // Boot
  initLanguageSwitcher();
  initHeroVideo();
  initCatalog();
  initStudioEstimator();
  initChannels();
  initOutlets();
  renderCart();
  initDrawerAndNav();
})();
