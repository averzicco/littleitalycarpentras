(function () {
  "use strict";

  /* 1. Mobile Navigation */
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

  /* 2. Live Open / Closed Status (Europe/Paris timezone) */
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

      // Highlight today's row
      document.querySelectorAll(".hours-list li[data-day]").forEach((li) => {
        if (Number(li.dataset.day) === day) {
          li.classList.add("is-today");
        }
      });

      // Schedule: Tue-Sat 12:00-14:00 & 18:30-22:00; Sun 18:30-22:00; Mon closed
      let isOpen = false;
      let label = "Fermé actuellement";

      if (day >= 2 && day <= 6) {
        if (mins >= 12 * 60 && mins < 14 * 60) {
          isOpen = true;
          label = "Ouvert • jusqu'à 14h00";
        } else if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = "Ouvert • jusqu'à 22h00";
        } else if (mins < 12 * 60) {
          label = "Fermé • ouvre à 12h00";
        } else if (mins < 18 * 60 + 30) {
          label = "Fermé • ouvre à 18h30";
        } else {
          label = "Fermé • réouverture demain";
        }
      } else if (day === 0) {
        if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = "Ouvert • jusqu'à 22h00";
        } else if (mins < 18 * 60 + 30) {
          label = "Fermé • ouvre à 18h30";
        } else {
          label = "Fermé • réouverture mardi 12h00";
        }
      } else {
        label = "Fermé le lundi • ouvre mardi 12h00";
      }

      document.querySelectorAll("[data-open-status]").forEach((el) => {
        el.textContent = label;
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
      });
    } catch (_) {
      // Fallback gracefully if Intl timezone is unavailable
    }
  }
  updateOpeningStatus();

  /* 3. Interactive Menu Tabs & Search */
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-panel");
  const searchInput = document.getElementById("menu-search");
  const emptyState = document.getElementById("menu-empty");
  let activeTabId = tabs[0]?.dataset.tab || "entrees";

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

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (searchInput && searchInput.value.trim() !== "") {
        searchInput.value = "";
        filterMenu("");
      }
      showTab(tab.dataset.tab);
    });
  });

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function filterMenu(query) {
    const q = normalizeText(query.trim());
    if (!q) {
      panels.forEach((panel) => {
        panel.querySelectorAll(".menu-group").forEach((g) => {
          g.style.display = "";
        });
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
          row.style.display = "";
        });
      });
      showTab(activeTabId);
      if (emptyState) emptyState.style.display = "none";
      return;
    }

    let totalMatches = 0;
    panels.forEach((panel) => {
      let panelMatches = 0;
      const groups = panel.querySelectorAll(".menu-group");
      if (groups.length > 0) {
        groups.forEach((group) => {
          let groupMatches = 0;
          group.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
            const match = normalizeText(row.textContent).includes(q);
            row.style.display = match ? "" : "none";
            if (match) groupMatches++;
          });
          group.style.display = groupMatches > 0 ? "" : "none";
          panelMatches += groupMatches;
        });
      } else {
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
          const match = normalizeText(row.textContent).includes(q);
          row.style.display = match ? "" : "none";
          if (match) panelMatches++;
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

  if (searchInput) {
    searchInput.addEventListener("input", (e) => filterMenu(e.target.value));
  }

  /* 4. Lightbox for Gallery & Original Menu Pages */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.querySelector(".lightbox-close");
  let lastFocused = null;

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.lightbox, trigger.dataset.caption || "");
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();
