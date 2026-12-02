(function () {
  "use strict";

  let currentLang = "fr";
  let announcementData = null;

  /* 1. Lightweight FR / EN Translations */
  const i18n = {
    en: {
      skip: "Skip to main content",
      brandSub: "Carpentras • Since 2013",
      navAbout: "About",
      navMenu: "Menu",
      navGallery: "Gallery",
      navHours: "Hours & Access",
      navReviews: "Reviews",
      bookShort: "Book",
      bookOnline: "Book online",
      bookTable: "Book a table",
      viewMenu: "Explore the menu",
      heroBadge: "Italian Restaurant & Pizzeria • Carpentras",
      heroTitle: "All of Italy,<br>in a cozy spot",
      heroLead: "Established in Carpentras since 2013, Little Italy serves simple, authentic Italian cuisine: homemade fresh pasta, pizzas, risotti, and desserts cooked to order with fresh ingredients.",
      serviceMode: "Dine-in or takeaway (no delivery)",
      aboutCaption: "<strong>Our dining room in Carpentras</strong> — Warm atmosphere, cooked to order for dine-in or takeaway.",
      aboutEyebrow: "Our story",
      aboutTitle: "Authentic Italian cuisine, cooked to order",
      aboutText: "At Little Italy, every dish celebrates genuine Italian flavors: carefully selected ingredients, homemade fresh pasta and desserts, served in a friendly atmosphere.",
      feat1Title: "High-quality ingredients",
      feat1Desc: "Fresh produce and authentic Italian specialties selected with care.",
      feat2Title: "Homemade & cooked to order",
      feat2Desc: "Fresh pasta, bruschettas, pizzas, and risotti prepared on the spot.",
      feat3Title: "Homemade desserts",
      feat3Desc: "Amaretto tiramisu, citrus panna cotta, Piedmontese bunet & chocolate fondant.",
      feat4Title: "Great value for money",
      feat4Desc: "Generous, approachable Italian cooking for every appetite.",
      feat5Title: "Attentive service",
      feat5Desc: "A warm welcome and genuine care for every guest.",
      feat6Title: "Dine-in or takeaway",
      feat6Desc: "Enjoy in our dining room or take home (no delivery service).",
      menuEyebrow: "The Menu",
      menuTitle: "Our Italian specialties",
      menuLead: "Every dish is freshly cooked to order with quality ingredients.",
      tabEntrees: "Starters & Bruschettas",
      tabPates: "Fresh Pasta",
      tabRisotti: "Risotti",
      tabPizzas: "31 cm Pizzas",
      tabDesserts: "Desserts & Ice Cream",
      tabBoissons: "Drinks & Wines",
      titlePates: "Homemade Fresh Pasta",
      titlePizzas: "31 cm Pizzas",
      titleDesserts: "Homemade Desserts",
      titleBoissons: "Drinks & Italian Wines",
      filterAll: "All",
      filterVeg: "Vegetarian",
      filterTruffe: "Truffle",
      filterFav: "House favorites",
      printMenu: "Print / PDF",
      menuEmpty: "No dishes match your search or filter.",
      noteEntrees: "Toasted bread generously topped, oven-gratinated and served with fresh arugula.",
      notePates: "All our pasta is fresh, homemade, and cooked to order.",
      noteRisotti: "Creamy risotti prepared to order following Italian tradition.",
      notePizzas: "On request, the pizza base (crème fraîche or tomato sauce) can be swapped at no extra charge.",
      subGlaces: "Ice Cream",
      noteGlaces: "Available flavors: vanilla, strawberry, chocolate, coffee, lemon.",
      subSofts: "Soft Drinks & Italian Beer",
      subHot: "Hot Drinks",
      subAperitifs: "Aperitifs & Digestifs",
      subVins: "Italian Wines",
      wineCol: "Wine",
      bottleCol: "Bottle 75cl",
      pitcher50Col: "Pitcher 50cl",
      pitcher25Col: "Pitcher 25cl",
      glassCol: "Glass 12.5cl",
      alcoholWarn: "Alcohol abuse is dangerous for your health, please consume in moderation.",
      paymentNote: "<strong>Payment methods:</strong> Bank cards (CB, Visa, Mastercard) and cash accepted. Checks and meal vouchers (Titres-Restaurant) are not accepted.",
      originalMenuLabel: "View the original French menu pages (click to enlarge):",
      galleryEyebrow: "Gallery",
      galleryTitle: "Our dishes & dining room",
      galleryLead: "A glimpse of our freshly prepared Italian specialties and our cozy dining room in Carpentras.",
      galleryFeatured: "Signature dishes",
      galleryMoreDishes: "More specialties",
      galleryRoom: "The restaurant",
      infoEyebrow: "Practical info",
      infoTitle: "Opening Hours & Access",
      infoLead: "Find us in Carpentras, for dine-in or takeaway.",
      hoursHeading: "Opening Hours",
      dayMon: "Monday",
      dayTue: "Tuesday",
      dayWed: "Wednesday",
      dayThu: "Thursday",
      dayFri: "Friday",
      daySat: "Saturday",
      daySun: "Sunday",
      closed: "Closed",
      labelAddress: "Address:",
      labelPhone: "Phone:",
      labelServices: "Services:",
      servicesVal: "Dine-in or takeaway • No delivery",
      copyAddress: "Copy",
      callBtn: "Call",
      directionsBtn: "Directions",
      openMaps: "Open in Google Maps →",
      storefrontTitle: "Easy to spot on Avenue Pétrarque",
      storefrontDesc: "Our corner storefront is at 58 Avenue Pétrarque, steps from Carpentras historic center.",
      hl1Title: "Fresh pasta & homemade desserts",
      hl1Desc: "Cooked to order with fresh Italian ingredients, from fresh pasta to homemade tiramisu.",
      hl2Title: "Warm hospitality",
      hl2Desc: "A friendly dining room and attentive team serving Carpentras since 2013.",
      hl3Title: "Generous & approachable",
      hl3Desc: "31 cm pizzas starting at €6.50 and truffle specialties, dine-in or takeaway.",
      reviewsTitle: "Share your review of Little Italy",
      reviewsText: "Your feedback means a lot to us and helps us keep improving. Take a moment to share your experience on your favorite platform.",
      revGoogle: "Google Reviews",
      revTripAdvisor: "TripAdvisor",
      revFacebook: "Facebook Page",
      footerTagline: "All of Italy in a cozy spot. Italian restaurant & pizzeria in Carpentras since 2013.",
      footerNav: "Navigation",
      footerFollow: "Follow us",
      footerRights: "© Little Italy Carpentras — All rights reserved.",
      footerPayment: "Dine-in or takeaway • Checks & meal vouchers not accepted",
    },
  };

  // Save original French HTML for every [data-i18n] element
  const frOriginals = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    frOriginals.set(el, el.innerHTML);
  });

  function renderAnnouncement() {
    const bar = document.getElementById("announcement-bar");
    if (!bar || !announcementData || !announcementData.enabled) return;
    const text = currentLang === "en" && announcementData.text_en
      ? announcementData.text_en
      : announcementData.text_fr;
    if (text) {
      bar.textContent = text;
      bar.hidden = false;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fr";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (currentLang === "en" && i18n.en[key]) {
        el.innerHTML = i18n.en[key];
      } else if (frOriginals.has(el)) {
        el.innerHTML = frOriginals.get(el);
      }
    });

    const searchInputEl = document.getElementById("menu-search");
    if (searchInputEl) {
      searchInputEl.placeholder = currentLang === "en"
        ? "Search a dish or ingredient (truffle, salmon…)"
        : "Rechercher un plat ou ingrédient (truffe, saumon…)";
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem("littleitaly_lang", currentLang);
    } catch (_) {}

    updateOpeningStatus();
    renderAnnouncement();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* 2. Optional Announcement Banner (/assets/announcement.json) */
  fetch("/assets/announcement.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      announcementData = data;
      renderAnnouncement();
    })
    .catch(() => {});

  /* 3. Mobile Navigation */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("primary-nav");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  /* 4. Live Open / Closed Status (Europe/Paris timezone) */
  function updateOpeningStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
      const day = dayMap[map.weekday];
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      document.querySelectorAll(".hours-list li[data-day]").forEach((li) => {
        li.classList.toggle("is-today", Number(li.dataset.day) === day);
      });

      const en = currentLang === "en";
      let isOpen = false;
      let label = en ? "Currently closed" : "Fermé actuellement";

      if (day >= 2 && day <= 6) {
        if (mins >= 12 * 60 && mins < 14 * 60) {
          isOpen = true;
          label = en ? "Open now • until 2:00 PM" : "Ouvert • jusqu'à 14h00";
        } else if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = en ? "Open now • until 10:00 PM" : "Ouvert • jusqu'à 22h00";
        } else if (mins < 12 * 60) {
          label = en ? "Closed • opens at 12:00 PM" : "Fermé • ouvre à 12h00";
        } else if (mins < 18 * 60 + 30) {
          label = en ? "Closed • opens at 6:30 PM" : "Fermé • ouvre à 18h30";
        } else {
          label = en ? "Closed • reopens tomorrow" : "Fermé • réouverture demain";
        }
      } else if (day === 0) {
        if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = en ? "Open now • until 10:00 PM" : "Ouvert • jusqu'à 22h00";
        } else if (mins < 18 * 60 + 30) {
          label = en ? "Closed • opens at 6:30 PM" : "Fermé • ouvre à 18h30";
        } else {
          label = en ? "Closed • reopens Tue 12:00 PM" : "Fermé • réouverture mardi 12h00";
        }
      } else {
        label = en ? "Closed Mondays • opens Tue 12:00 PM" : "Fermé le lundi • ouvre mardi 12h00";
      }

      document.querySelectorAll("[data-open-status]").forEach((el) => {
        el.textContent = label;
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
      });
    } catch (_) {}
  }

  /* 5. Interactive Menu Tabs, Dietary Filters, Search & Print */
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-panel");
  const filterChips = document.querySelectorAll(".filter-chip");
  const searchInput = document.getElementById("menu-search");
  const emptyState = document.getElementById("menu-empty");
  let activeTabId = tabs[0]?.dataset.tab || "entrees";
  let activeFilter = "all";

  function showTab(tabId) {
    activeTabId = tabId;
    tabs.forEach((t) => {
      const active = t.dataset.tab === tabId;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    panels.forEach((p) => {
      p.classList.toggle("is-active", p.id === `panel-${tabId}`);
    });
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function applyMenuFilters() {
    const q = normalizeText((searchInput?.value || "").trim());
    const filtering = q !== "" || activeFilter !== "all";

    if (!filtering) {
      panels.forEach((panel) => {
        panel.querySelectorAll(".menu-group").forEach((g) => (g.style.display = ""));
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => (row.style.display = ""));
      });
      showTab(activeTabId);
      if (emptyState) emptyState.style.display = "none";
      return;
    }

    let totalMatches = 0;
    panels.forEach((panel) => {
      let panelMatches = 0;
      const matchesRow = (row) => {
        const textOk = !q || normalizeText(row.textContent).includes(q);
        const tags = (row.dataset.tags || "").split(/\s+/);
        const tagOk = activeFilter === "all" || tags.includes(activeFilter);
        return textOk && tagOk;
      };

      const groups = panel.querySelectorAll(".menu-group");
      if (groups.length > 0) {
        groups.forEach((group) => {
          let groupMatches = 0;
          group.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
            const ok = matchesRow(row);
            row.style.display = ok ? "" : "none";
            if (ok) groupMatches++;
          });
          group.style.display = groupMatches > 0 ? "" : "none";
          panelMatches += groupMatches;
        });
      } else {
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
          const ok = matchesRow(row);
          row.style.display = ok ? "" : "none";
          if (ok) panelMatches++;
        });
      }

      panel.classList.toggle("is-active", panelMatches > 0);
      totalMatches += panelMatches;
    });

    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });

    if (emptyState) {
      emptyState.style.display = totalMatches === 0 ? "block" : "none";
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTabId = tab.dataset.tab;
      if (searchInput) searchInput.value = "";
      activeFilter = "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "all"));
      applyMenuFilters();
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      applyMenuFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyMenuFilters);
  }

  const printBtn = document.getElementById("print-menu-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  /* 6. One-tap Copy Address */
  const copyBtn = document.getElementById("copy-address-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        const orig = copyBtn.textContent;
        copyBtn.textContent = currentLang === "en" ? "Copied!" : "Copié !";
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          copyBtn.textContent = currentLang === "en" ? "Copy" : orig;
          copyBtn.classList.remove("is-copied");
        }, 1800);
      } catch (_) {}
    });
  }

  /* 7. Lightbox with Prev/Next Navigation & Keyboard/Swipe */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-prev");
  const lightboxNext = document.querySelector(".lightbox-next");

  let galleryItems = [];
  let currentIndex = 0;
  let lastFocused = null;
  let touchStartX = 0;

  function renderLightboxItem() {
    const item = galleryItems[currentIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.dataset.lightbox;
    lightboxImg.alt = item.dataset.caption || "";
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || "";
    if (lightboxCounter) {
      lightboxCounter.textContent = galleryItems.length > 1
        ? `${currentIndex + 1} / ${galleryItems.length}`
        : "";
    }
    const showNav = galleryItems.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = showNav ? "flex" : "none";
    if (lightboxNext) lightboxNext.style.display = showNav ? "flex" : "none";
  }

  function openLightbox(trigger) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    const group = trigger.dataset.gallery;
    galleryItems = group
      ? Array.from(document.querySelectorAll(`[data-lightbox][data-gallery="${group}"]`))
      : [trigger];
    currentIndex = Math.max(0, galleryItems.indexOf(trigger));
    renderLightboxItem();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function stepLightbox(delta) {
    if (galleryItems.length < 2) return;
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    renderLightboxItem();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) stepLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* Initialize saved language & opening status */
  try {
    const saved = localStorage.getItem("littleitaly_lang");
    if (saved === "en") {
      applyLanguage("en");
    } else {
      updateOpeningStatus();
    }
  } catch (_) {
    updateOpeningStatus();
  }
})();
