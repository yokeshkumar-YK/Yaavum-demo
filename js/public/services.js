/* =========================================================
   YAAVUM | EXPLORE SERVICES
   File: js/public/services.js
========================================================= */

(() => {
  "use strict";

  const SERVICE_CATEGORIES = [
    {
      slug: "photography",
      group: "essentials",
      groupLabel: "Core Essentials",
      symbol: "◈",
      title: "Photography & Videography",
      description:
        "Candid wedding photographers, traditional ceremony coverage, pre-wedding shoots, drone films, and curated albums.",
      highlights: [
        "Candid Shoots",
        "Traditional Coverage",
        "4K Films",
        "Albums",
      ],
      startingRate: "From ₹15,000",
      vendorMeta: "Across 38 Districts",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "catering",
      group: "essentials",
      groupLabel: "Core Essentials",
      symbol: "✦",
      title: "Catering & Banquet Feasts",
      description:
        "Traditional Tamil Nadu banana-leaf menus, multi-cuisine reception buffets, live counters, and uniformed serving teams.",
      highlights: ["Banana Leaf Feast", "Live Counters", "Buffet", "Sweets"],
      startingRate: "From ₹300 / plate",
      vendorMeta: "Veg & Non-Veg Specialists",
      image:
        "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "decoration",
      group: "styling",
      groupLabel: "Styling & Decor",
      symbol: "❖",
      title: "Stage & Floral Decoration",
      description:
        "Mandapam floral architecture, entrance arches, themed birthday backdrops, lighting design, and residence festive decor.",
      highlights: [
        "Floral Mandaps",
        "Theme Backdrops",
        "Lighting",
        "Entrance Decor",
      ],
      startingRate: "From ₹12,000",
      vendorMeta: "Custom Themes",
      image:
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "venues",
      group: "hospitality",
      groupLabel: "Venues & Hospitality",
      symbol: "⌘",
      title: "Venues & Kalyana Mandapams",
      description:
        "Air-conditioned marriage halls, intimate banquet spaces, outdoor lawns, and boutique celebration venues.",
      highlights: [
        "Kalyana Mandapams",
        "Mini Halls",
        "Banquet Spaces",
        "Lawns",
      ],
      startingRate: "From ₹25,000",
      vendorMeta: "50 to 1,500+ Guests",
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "makeup",
      group: "styling",
      groupLabel: "Styling & Decor",
      symbol: "✧",
      title: "Bridal Makeup & Styling",
      description:
        "HD and airbrush bridal makeup, traditional saree draping, hair styling, and family party makeovers.",
      highlights: [
        "HD & Airbrush",
        "Saree Draping",
        "Hair Styling",
        "Groom Styling",
      ],
      startingRate: "From ₹8,000",
      vendorMeta: "On-Venue & Studio",
      image:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "entertainment",
      group: "entertainment",
      groupLabel: "Music & Entertainment",
      symbol: "♪",
      title: "Nadaswaram, Live Music & DJ",
      description:
        "Traditional Mangala Isai ensembles, light music orchestras, reception DJs, emcees, and interactive hosts.",
      highlights: ["Nadaswaram & Thavil", "Light Music", "DJ & Sound", "Emcee"],
      startingRate: "From ₹10,000",
      vendorMeta: "Traditional & Contemporary",
      image:
        "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "mehendi",
      group: "styling",
      groupLabel: "Styling & Decor",
      symbol: "❀",
      title: "Mehendi & Henna Artists",
      description:
        "Intricate bridal mehendi designs, natural organic henna cones, and guest mehendi stalls for festive functions.",
      highlights: [
        "Bridal Mehendi",
        "Organic Henna",
        "Guest Stalls",
        "Custom Motifs",
      ],
      startingRate: "From ₹3,500",
      vendorMeta: "Home & Venue Visits",
      image:
        "https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "invitations",
      group: "essentials",
      groupLabel: "Core Essentials",
      symbol: "✉",
      title: "Invitations & Return Gifts",
      description:
        "Custom printed wedding cards, digital video invites, eco-friendly thamboolam bags, and curated return hampers.",
      highlights: [
        "Print Cards",
        "Digital Invites",
        "Thamboolam Bags",
        "Hampers",
      ],
      startingRate: "From ₹2,500",
      vendorMeta: "Tamil & English Designs",
      image:
        "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "cakes-desserts",
      group: "hospitality",
      groupLabel: "Venues & Hospitality",
      symbol: "★",
      title: "Custom Cakes & Sweet Stalls",
      description:
        "Tiered wedding and birthday cakes, traditional Tamil Nadu sweet boxes, dessert tables, and artisan treats.",
      highlights: [
        "Theme Cakes",
        "Wedding Tiers",
        "Traditional Sweets",
        "Dessert Bar",
      ],
      startingRate: "From ₹1,800",
      vendorMeta: "Fresh Made-to-Order",
      image:
        "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
    },
    {
      slug: "lighting-sound",
      group: "entertainment",
      groupLabel: "Music & Entertainment",
      symbol: "⚡",
      title: "Event Lighting, Audio & LED Walls",
      description:
        "Architectural venue illumination, stage sound systems, LED backdrop screens, and generator backup support.",
      highlights: [
        "Stage Sound",
        "Venue Lighting",
        "LED Screens",
        "Power Backup",
      ],
      startingRate: "From ₹12,000",
      vendorMeta: "Indoor & Outdoor Setups",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    },
  ];

  let activeGroup = "all";
  let searchQuery = "";

  const escapeHTML = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character],
    );

  function createServiceCard(service) {
    const highlights = service.highlights
      .map(
        (highlight) =>
          `<span class="subtag-chip">${escapeHTML(highlight)}</span>`,
      )
      .join("");

    return `
      <article class="service-category-card">
        <div class="service-card-banner">
          <img
            src="${escapeHTML(service.image)}"
            alt="${escapeHTML(service.title)}"
            loading="lazy"
            decoding="async"
          />
          <span class="service-group-tag">${escapeHTML(service.groupLabel)}</span>
        </div>

        <div class="service-card-body">
          <div>
            <div class="service-card-title-row">
              <span class="service-symbol" aria-hidden="true">${escapeHTML(service.symbol)}</span>
              <h3>${escapeHTML(service.title)}</h3>
            </div>
            <p class="service-card-desc">${escapeHTML(service.description)}</p>
            <div class="service-subtags">${highlights}</div>
          </div>

          <div class="service-card-footer">
            <div class="service-price-info">
              <strong>${escapeHTML(service.startingRate)}</strong>
              <span>${escapeHTML(service.vendorMeta)}</span>
            </div>
            <a
              href="vendors.html?service=${encodeURIComponent(service.slug)}"
              class="service-vendors-cta"
              aria-label="Explore vendors for ${escapeHTML(service.title)}"
            >Explore Vendors <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
    `;
  }

  function renderServices() {
    const grid = document.getElementById("allServicesGrid");
    const countElement = document.getElementById("serviceResultsCount");
    const emptyState = document.getElementById("emptyServicesState");

    if (!grid) return;

    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

    const filteredServices = SERVICE_CATEGORIES.filter((service) => {
      const matchesGroup =
        activeGroup === "all" || service.group === activeGroup;
      if (!matchesGroup) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        service.title,
        service.description,
        service.groupLabel,
        service.slug,
        ...service.highlights,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    const resultLabel =
      filteredServices.length === 1 ? "category" : "categories";

    if (countElement) {
      countElement.textContent = `Showing ${filteredServices.length} service ${resultLabel}`;
    }

    grid.innerHTML = filteredServices.map(createServiceCard).join("");

    if (emptyState) {
      emptyState.hidden = filteredServices.length !== 0;
    }
  }

  function setActiveFilter(filterValue) {
    activeGroup = filterValue || "all";

    document
      .querySelectorAll("#serviceFilterPills .filter-pill")
      .forEach((button) => {
        const isActive = button.dataset.filter === activeGroup;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

    renderServices();
  }

  function resetFilters() {
    const searchInput = document.getElementById("serviceCategorySearch");
    if (searchInput) searchInput.value = "";

    searchQuery = "";
    setActiveFilter("all");
  }

  function initializeServicesPage() {
    const searchInput = document.getElementById("serviceCategorySearch");
    const filterContainer = document.getElementById("serviceFilterPills");
    const resetButton = document.getElementById("resetServiceFiltersBtn");
    const clearButton = document.getElementById("clearServiceFiltersBtn");
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderServices();
      });
    }

    if (filterContainer) {
      filterContainer.addEventListener("click", (event) => {
        const filterButton = event.target.closest(".filter-pill");
        if (!filterButton || !filterContainer.contains(filterButton)) return;
        setActiveFilter(filterButton.dataset.filter);
      });
    }

    resetButton?.addEventListener("click", resetFilters);
    clearButton?.addEventListener("click", resetFilters);

    renderServices();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeServicesPage, {
      once: true,
    });
  } else {
    initializeServicesPage();
  }
})();
