/* ==========================================================================
   D'Cika Cakes & Bakery — Bilingual Dictionary (ID Default / EN Toggle)
   ========================================================================== */

window.DCIKA_I18N = (function () {
  const STORAGE_LANG = "dcika_lang_v1";
  let currentLang = "id";

  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === "en" || saved === "id") currentLang = saved;
  } catch (_) {}

  const dict = {
    id: {
      "nav.home": "Beranda",
      "nav.catalog": "Katalog Menu",
      "nav.custom": "Custom Cake",
      "nav.about": "Tentang Kami",
      "nav.outlet": "Outlet",
      "nav.order": "Cara Pesan",
      "nav.cta": "Pesan di Sini",

      "hero.title": "Dari Hati Untuk<br>Semua Rasa",
      "hero.lead": "Dipanggang segar setiap hari tanpa pengawet — kue ulang tahun custom, London Cake, dan roti lembut bersertifikat Halal MUI dari 30+ outlet sejak 2011.",
      "hero.cta": "Pesan di Sini",

      "proof.halal": "Halal Indonesia & LP-POM MUI",
      "proof.fresh": "Fresh Dipanggang Tanpa Pengawet",
      "proof.outlets": "30+ Outlet Jabodetabek & Sulawesi",
      "proof.delivery": "GoFood · GrabFood · ShopeeFood",

      "promo.tag": "Promo Aktif",
      "promo.gofood": "<strong>GoFood All Day Sale</strong> Diskon s/d 28%",
      "promo.grab": "<strong>GrabFood</strong> Diskon 13% Cream Cheese Blueberry",
      "promo.fest": "<strong>Sweet Fest</strong> Diskon 12%",
      "promo.link": "Lihat Kanal Promo →",

      "catalog.title": "Katalog Menu & Harga Resmi",
      "catalog.desc": "Pilih wilayah harga dan ukuran kue untuk melihat harga langsung dalam Rupiah, lalu masukkan ke keranjang untuk dikirim otomatis ke WhatsApp resmi D'Cika.",
      "catalog.regionJabo": "Harga Jabodetabek",
      "catalog.regionSul": "Harga Makassar & Kendari",
      "catalog.noteJabo": "Menampilkan katalog Price List 2026 Jakarta, Bogor, Bekasi & Depok.",
      "catalog.noteSul": "Menampilkan estimasi Price List 2026 Makassar & Kendari (+Rp 10.000/item).",
      "catalog.searchPlaceholder": "Cari London Cake, Blueberry, Hampers...",
      "catalog.sizePrefix": "Ukuran",
      "catalog.addCart": "+ Keranjang",
      "catalog.showAll": "Lihat Semua Menu",
      "catalog.showLess": "Tampilkan Lebih Ringkas",
      "catalog.emptyTitle": "Menu tidak ditemukan",
      "catalog.emptyDesc": "Coba kata kunci lain seperti \"London Cake\", \"Blueberry\", atau \"Hampers\".",

      "cat.all": "Semua Menu",
      "cat.viral": "2026 New & Viral",
      "cat.bestseller": "Best Seller",
      "cat.birthday": "Birthday & Tart",
      "cat.daily": "Long Cake & Korean",
      "cat.hampers": "Cookie Jars & Hampers",

      "studio.title": "Studio Kue Perayaan & Custom Cake",
      "studio.desc": "Dari Photo Cake ulang tahun anak, 2-Tier Celebration Cake, hingga 3D Fondant Modeling dan Party Size 40×60 cm untuk acara kantor maupun keluarga besar.",
      "studio.portionSummary": "Panduan Ukuran & Porsi Kue",
      "studio.p1": "6 – 8 porsi · Ulang tahun intim",
      "studio.p2": "10 – 14 porsi · Keluarga & sahabat",
      "studio.p3": "25 – 35 porsi · Acara kantor / syukuran",
      "studio.p4": "50 – 70 porsi · Pesta besar & korporat",
      "studio.simTitle": "Simulasi Cepat Custom Cake",
      "studio.modelLabel": "Model Kue",
      "studio.baseLabel": "Base Rasa Favorit",
      "studio.noteLabel": "Ucapan / Tema Singkat (Opsional)",
      "studio.notePlaceholder": "Contoh: Happy Birthday Nadia ke-7, tema pastel",
      "studio.leadPrefix": "Estimasi pengerjaan:",
      "studio.waBtn": "Konsultasi di WhatsApp",

      "story.title": "Dari Bazar Bekasi ke 30+ Outlet di Indonesia",
      "story.p1": "Didirikan pada tahun <strong>2011</strong> oleh <strong>La Ode Haerun Ghowe</strong>, perjalanan D'Cika Cakes &amp; Bakery dimulai dari langkah sederhana — mengikuti bazar lokal dan memasarkan kue dari perumahan ke perumahan di sekitar Bekasi.",
      "story.p2": "Konsistensi menjaga tekstur roti yang empuk, rasa kue yang tidak membuat eneg, dan harga yang tetap bersahabat membuat D'Cika tumbuh menjadi oleh-oleh dan toko kue pilihan keluarga di Jabodetabek hingga Makassar dan Kendari.",
      "story.pillar1Title": "Resmi Halal MUI & Dinas Kesehatan",
      "story.pillar1Desc": "Seluruh proses produksi dan bahan baku mengantongi sertifikasi Halal resmi LP-POM MUI serta standar higienitas Dinas Kesehatan.",
      "story.pillar2Title": "Dipanggang Segar Tanpa Pengawet",
      "story.pillar2Desc": "Setiap roti, bolu marble, brownies, dan sponge cake diproduksi harian tanpa bahan pengawet agar kesegaran dan kelembutannya terjaga.",
      "story.pillar3Title": "Kualitas Patisserie, Harga Keluarga",
      "story.pillar3Desc": "Menghadirkan pengalaman kue spesial untuk ulang tahun, hantaran kantor, maupun camilan harian tanpa terasa eksklusif secara harga.",

      "order.title": "Pesan Dari Mana Saja, Kapan Saja.",
      "order.desc": "Butuh kue ulang tahun mendadak hari ini atau mau berburu promo harian hingga 50%? Seluruh kanal resmi D'Cika — mulai dari WhatsApp, pesan-antar instan, hingga Official Store marketplace — terhubung di satu tempat.",
      "order.igBtn": "Ikuti @dcikabakery (176K)",
      "order.pdfBtn": "Lihat Price List PDF 2026",

      "outlet.title": "Jaringan Outlet Jabodetabek & Sulawesi",
      "outlet.desc": "Temukan area cabang terdekat untuk kunjungan langsung, pengambilan pre-order, atau pengiriman instan ke alamatmu.",
      "outlet.all": "Semua Wilayah (34)",
      "outlet.mapHint": "Klik titik oranye untuk detail cabang & arah Maps",
      "outlet.openMaps": "Buka Maps",
      "outlet.showAll": "Lihat Semua Outlet",

      "testi.title": "Kata Pelanggan D'Cika",
      "testi.desc": "Dipercaya ratusan ribu keluarga di Jabodetabek, Makassar, dan Kendari untuk perayaan ulang tahun dan oleh-oleh harian.",

      "faq.title": "Pertanyaan Umum",
      "faq.q1": "Apakah semua produk D'Cika bersertifikat Halal & tanpa pengawet?",
      "faq.a1": "Ya, seluruh roti, cake, dan kue kering D'Cika resmi bersertifikat Halal LP-POM MUI / Halal Indonesia, berizin Dinas Kesehatan, dan dipanggang segar setiap hari tanpa bahan pengawet.",
      "faq.q2": "Berapa lama waktu pemesanan untuk kue ulang tahun & custom cake?",
      "faq.a2": "Untuk cake reguler (16 cm & 20 cm) tersedia ready stock setiap hari di outlet terdekat. Untuk Photo Cake, 2-Tier, 3D Fondant Modeling, dan Party Size 30×40 hingga 40×60 cm disarankan Pre-Order H-2 melalui WhatsApp resmi.",
      "faq.q3": "Apakah sudah termasuk lilin, pisau kue, dan tulisan ucapan?",
      "faq.a3": "Ya, pemesanan whole cake sudah dilengkapi tulisan ucapan sesuai permintaan. Cukup tuliskan ucapanmu di kolom catatan keranjang sebelum mengirim pesanan ke WhatsApp.",
      "faq.q4": "Bagaimana cara penyimpanan agar kue tetap lembut?",
      "faq.a4": "Karena dibuat tanpa pengawet, simpan cake di chiller kulkas (2–5°C) dalam wadah tertutup dan sebaiknya dinikmati maksimal dalam 2–3 hari untuk rasa terbaik.",
      "faq.q5": "Apakah bisa pesan antar instan hari ini?",
      "faq.a5": "Bisa! Kamu dapat memesan langsung melalui GoFood, GrabFood, ShopeeFood dari outlet terdekat, atau chat WhatsApp resmi +62 819-5320-8989 untuk pengiriman kurir instan.",

      "footer.desc": "Dari Hati Untuk Semua Rasa. Toko kue dan roti bersertifikat Halal MUI tanpa pengawet yang menemani perayaan keluarga Indonesia sejak 2011.",
      "footer.nav": "Navigasi",
      "footer.order": "Pemesanan Resmi",
      "footer.contact": "Kontak & Komunitas",
      "footer.admin": "Admin Login",

      "cart.title": "Keranjang Pesanan",
      "cart.emptyTitle": "Keranjang masih kosong",
      "cart.emptyDesc": "Pilih kue atau hampers dari katalog untuk membuat ringkasan pesanan WhatsApp otomatis.",
      "cart.total": "Estimasi Total",
      "cart.checkout": "Kirim Pesanan ke WhatsApp",
      "cart.namePlaceholder": "Nama Pemesan",
      "cart.greetingPlaceholder": "Ucapan di Kue (Opsional, mis: HBD Ibu)"
    },

    en: {
      "nav.home": "Home",
      "nav.catalog": "Menu Catalog",
      "nav.custom": "Custom Cake",
      "nav.about": "About Us",
      "nav.outlet": "Outlets",
      "nav.order": "How to Order",
      "nav.cta": "Order Now",

      "hero.title": "From the Heart<br>For Every Taste",
      "hero.lead": "Freshly baked daily with zero preservatives — custom birthday cakes, London Cake, and soft Halal MUI-certified breads from 30+ outlets since 2011.",
      "hero.cta": "Order Now",

      "proof.halal": "Halal Indonesia & MUI Certified",
      "proof.fresh": "Freshly Baked · Zero Preservatives",
      "proof.outlets": "30+ Outlets in Greater Jakarta & Sulawesi",
      "proof.delivery": "GoFood · GrabFood · ShopeeFood",

      "promo.tag": "Active Promos",
      "promo.gofood": "<strong>GoFood All Day Sale</strong> Up to 28% Off",
      "promo.grab": "<strong>GrabFood</strong> 13% Off Cream Cheese Blueberry",
      "promo.fest": "<strong>Sweet Fest</strong> 12% Off",
      "promo.link": "View Order Channels →",

      "catalog.title": "Official Menu & Price Catalog",
      "catalog.desc": "Select your region and cake size to see live IDR pricing, then add to your bag to send an instant formatted order to D'Cika's official WhatsApp.",
      "catalog.regionJabo": "Greater Jakarta Prices",
      "catalog.regionSul": "Makassar & Kendari Prices",
      "catalog.noteJabo": "Showing 2026 Price List for Jakarta, Bogor, Bekasi & Depok.",
      "catalog.noteSul": "Showing 2026 estimated Price List for Makassar & Kendari (+Rp 10,000/item).",
      "catalog.searchPlaceholder": "Search London Cake, Blueberry, Hampers...",
      "catalog.sizePrefix": "Size",
      "catalog.addCart": "+ Add to Bag",
      "catalog.showAll": "View All Menu",
      "catalog.showLess": "Show Less",
      "catalog.emptyTitle": "No matching menu found",
      "catalog.emptyDesc": "Try another keyword like \"London Cake\", \"Blueberry\", or \"Hampers\".",

      "cat.all": "All Menu",
      "cat.viral": "2026 New & Viral",
      "cat.bestseller": "Best Sellers",
      "cat.birthday": "Birthday & Tarts",
      "cat.daily": "Long Cakes & Korean",
      "cat.hampers": "Cookie Jars & Hampers",

      "studio.title": "Celebration & Custom Cake Studio",
      "studio.desc": "From kids' Photo Cakes and 2-Tier Birthday Cakes to handcrafted 3D Fondant Modeling and 40×60 cm Party Sizes for corporate or family celebrations.",
      "studio.portionSummary": "Cake Size & Serving Guide",
      "studio.p1": "6 – 8 servings · Intimate birthdays",
      "studio.p2": "10 – 14 servings · Family & friends",
      "studio.p3": "25 – 35 servings · Office & gatherings",
      "studio.p4": "50 – 70 servings · Large parties & events",
      "studio.simTitle": "Quick Custom Cake Estimator",
      "studio.modelLabel": "Cake Style",
      "studio.baseLabel": "Favorite Base Flavor",
      "studio.noteLabel": "Greeting / Theme Note (Optional)",
      "studio.notePlaceholder": "Example: Happy 7th Birthday Nadia, pastel theme",
      "studio.leadPrefix": "Estimated lead time:",
      "studio.waBtn": "Consult on WhatsApp",

      "story.title": "From a Bekasi Bazaar to 30+ Outlets Across Indonesia",
      "story.p1": "Founded in <strong>2011</strong> by <strong>La Ode Haerun Ghowe</strong>, D'Cika Cakes &amp; Bakery began humbly at local bazaars and neighborhood door-to-door deliveries around Bekasi.",
      "story.p2": "Our dedication to soft textures, balanced flavors that never feel overly sweet, and family-friendly pricing has grown D'Cika into a beloved bakery across Greater Jakarta, Makassar, and Kendari.",
      "story.pillar1Title": "Official Halal MUI & Health Certified",
      "story.pillar1Desc": "Every kitchen and ingredient holds official LP-POM MUI Halal certification and Health Department hygiene standards.",
      "story.pillar2Title": "Baked Fresh Daily, Zero Preservatives",
      "story.pillar2Desc": "Every loaf, marble cake, brownie, and sponge cake is baked fresh each morning with zero preservatives for peak softness.",
      "story.pillar3Title": "Patisserie Quality, Family Pricing",
      "story.pillar3Desc": "Delivering memorable celebration cakes, corporate gifts, and daily treats at warm, accessible prices.",

      "order.title": "Order From Anywhere, Anytime.",
      "order.desc": "Need a last-minute birthday cake today or hunting for daily delivery promos up to 50% off? All official D'Cika channels — WhatsApp, instant delivery, and marketplaces — live in one place.",
      "order.igBtn": "Follow @dcikabakery (176K)",
      "order.pdfBtn": "View 2026 PDF Price List",

      "outlet.title": "Greater Jakarta & Sulawesi Outlet Network",
      "outlet.desc": "Explore our interactive map to find your nearest branch for walk-in visits, pre-order pickups, or instant delivery.",
      "outlet.all": "All Regions (34)",
      "outlet.mapHint": "Click any orange pin for branch details & Google Maps",
      "outlet.openMaps": "Open Maps",
      "outlet.showAll": "View All Outlets",

      "testi.title": "Loved by D'Cika Customers",
      "testi.desc": "Trusted by hundreds of thousands of families across Greater Jakarta, Makassar, and Kendari for birthdays and daily treats.",

      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Are all D'Cika products Halal-certified and preservative-free?",
      "faq.a1": "Yes! All D'Cika cakes, breads, and cookies are officially certified Halal by LP-POM MUI / Halal Indonesia, Health Department approved, and freshly baked daily without preservatives.",
      "faq.q2": "How far in advance should I order birthday or custom cakes?",
      "faq.a2": "Regular 16 cm and 20 cm cakes are ready-stock daily at our outlets. For Photo Cakes, 2-Tier, 3D Fondant Modeling, and Party Sizes (30×40 to 40×60 cm), we recommend Pre-Ordering 2 days ahead via WhatsApp.",
      "faq.q3": "Do whole cakes include candles, cake knife, and custom inscriptions?",
      "faq.a3": "Yes, whole cakes include a complimentary custom greeting inscription. Simply add your message in the order bag note before sending to WhatsApp.",
      "faq.q4": "How should I store my cake to keep it soft and fresh?",
      "faq.a4": "Because our cakes contain zero preservatives, keep them refrigerated (2–5°C) in a closed box and enjoy within 2–3 days for the best taste and texture.",
      "faq.q5": "Can I order same-day instant delivery?",
      "faq.a5": "Absolutely! Order directly via GoFood, GrabFood, or ShopeeFood from your nearest branch, or message our official WhatsApp +62 819-5320-8989 for instant courier delivery.",

      "footer.desc": "From the Heart for Every Taste. Halal MUI-certified, preservative-free cakes & bakery celebrating Indonesian families since 2011.",
      "footer.nav": "Navigation",
      "footer.order": "Official Ordering",
      "footer.contact": "Contact & Community",
      "footer.admin": "Admin Login",

      "cart.title": "Order Bag",
      "cart.emptyTitle": "Your bag is empty",
      "cart.emptyDesc": "Pick cakes or hampers from the catalog to build an automatic WhatsApp order summary.",
      "cart.total": "Estimated Total",
      "cart.checkout": "Send Order via WhatsApp",
      "cart.namePlaceholder": "Your Name",
      "cart.greetingPlaceholder": "Cake Inscription (Optional, e.g. Happy Birthday Mom)"
    }
  };

  function t(key) {
    return (dict[currentLang] && dict[currentLang][key]) || dict.id[key] || key;
  }

  function applyDOM() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch (_) {}
    applyDOM();
    window.dispatchEvent(new CustomEvent("dcika:langchange", { detail: { lang } }));
  }

  return {
    t,
    getLang: () => currentLang,
    setLang,
    applyDOM
  };
})();
