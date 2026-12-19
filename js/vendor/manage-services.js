(() => {
  const STORAGE_KEY = "yaavum_vendor_managed_services_v1";

  const DEFAULT_SERVICES = [
    {
      id: "srv-1",
      name: "Candid & Traditional Wedding Coverage",
      category: "Photography & Videography",
      price: 35000,
      unit: "per day",
      duration: "Full Day · 4 Weeks Delivery",
      status: "Active",
      deliverables: [
        "450+ Edited High-Res Photos",
        "4K Ceremony & Highlight Film",
        "Online Client Gallery",
      ],
      description:
        "Complete wedding day documentation with candid storytelling, traditional ritual coverage, and color-graded digital gallery delivery.",
    },
    {
      id: "srv-2",
      name: "Pre-Wedding Portrait & Couple Shoot",
      category: "Photography & Videography",
      price: 15000,
      unit: "per session",
      duration: "4 Hours · 10 Days Delivery",
      status: "Active",
      deliverables: [
        "60+ Retouched Portraits",
        "60-Second Teaser Reel",
        "Location Styling Guidance",
      ],
      description:
        "Relaxed outdoor or studio portrait session across scenic spots in and around Coimbatore and western Tamil Nadu.",
    },
    {
      id: "srv-3",
      name: "Engagement & Milestone Event Package",
      category: "Photography & Videography",
      price: 18000,
      unit: "onwards",
      duration: "Half Day · 2 Weeks Delivery",
      status: "Active",
      deliverables: [
        "220+ Edited Photos",
        "Event Highlight Video",
        "Family Group Portraits",
      ],
      description:
        "Tailored coverage for engagements, housewarmings, baby showers, and milestone birthday celebrations.",
    },
    {
      id: "srv-4",
      name: "Aerial Drone & Multi-Cam Add-On",
      category: "Photography & Videography",
      price: 12000,
      unit: "per session",
      duration: "Add-On · Same-Week Cut",
      status: "Paused",
      deliverables: [
        "Aerial Venue Establishing Shots",
        "Procession Overhead Angles",
        "Raw & Graded Clips",
      ],
      description:
        "Optional aerial and multi-angle camera add-on subject to outdoor clearance and venue wind/safety conditions.",
    },
  ];

  let services = [];
  let activeStatusTab = "all";
  let searchTerm = "";

  function loadServices() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SERVICES.map((item) => ({
      ...item,
      deliverables: [...item.deliverables],
    }));
  }

  function saveServices() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage errors
    }
  }

  function formatINR(amount) {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  }

  function updateMetrics() {
    const totalEl = document.getElementById("totalServicesCount");
    const activeEl = document.getElementById("activeServicesCount");
    const pausedEl = document.getElementById("pausedServicesCount");
    const lowestEl = document.getElementById("startingPriceDisplay");

    const activeCount = services.filter((s) => s.status === "Active").length;
    const pausedCount = services.filter((s) => s.status === "Paused").length;
    const prices = services
      .map((s) => Number(s.price))
      .filter((n) => Number.isFinite(n) && n > 0);
    const minPrice = prices.length ? Math.min(...prices) : 0;

    if (totalEl) totalEl.textContent = String(services.length);
    if (activeEl) activeEl.textContent = String(activeCount);
    if (pausedEl) pausedEl.textContent = String(pausedCount);
    if (lowestEl) lowestEl.textContent = formatINR(minPrice);
  }

  function renderServices() {
    const grid = document.getElementById("vendorServicesGrid");
    const emptyEl = document.getElementById("emptyCatalogState");
    if (!grid) return;

    updateMetrics();

    const query = searchTerm.toLowerCase().trim();

    const filtered = services.filter((srv) => {
      const matchesTab =
        activeStatusTab === "all" || srv.status === activeStatusTab;
      if (!matchesTab) return false;

      if (!query) return true;

      const haystack = [
        srv.name,
        srv.category,
        srv.description,
        srv.duration,
        ...(srv.deliverables || []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    grid.innerHTML = filtered
      .map(
        (srv) => `
        <article class="managed-service-card ${
          srv.status === "Paused" ? "is-paused" : ""
        }">
          <div>
            <div class="managed-card-top">
              <span class="category-chip">${srv.category}</span>
              <span class="listing-status-pill ${
                srv.status === "Active" ? "active" : "paused"
              }">${srv.status}</span>
            </div>

            <h3>${srv.name}</h3>
            <p class="managed-service-desc">${srv.description}</p>

            ${
              Array.isArray(srv.deliverables) && srv.deliverables.length
                ? `<div class="deliverable-tags">
                    ${srv.deliverables
                      .map((d) => `<span class="deliverable-tag">${d}</span>`)
                      .join("")}
                   </div>`
                : ""
            }
          </div>

          <div>
            <div class="managed-card-pricing">
              <div class="price-figure">
                <strong>${formatINR(srv.price)}</strong>
                <span>${srv.unit}</span>
              </div>
              <span class="duration-meta">${srv.duration || ""}</span>
            </div>

            <div class="managed-card-actions" style="margin-top: 0.9rem;">
              <button
                type="button"
                class="card-action-btn"
                data-action="edit"
                data-id="${srv.id}"
              >
                Edit
              </button>
              <button
                type="button"
                class="card-action-btn"
                data-action="toggle"
                data-id="${srv.id}"
              >
                ${srv.status === "Active" ? "Pause" : "Activate"}
              </button>
              <button
                type="button"
                class="card-action-btn delete-btn"
                data-action="delete"
                data-id="${srv.id}"
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function openEditor(serviceObj = null) {
    const section = document.getElementById("serviceFormSection");
    const titleEl = document.getElementById("serviceFormTitle");
    const errorEl = document.getElementById("serviceFormError");
    if (!section) return;

    if (errorEl) errorEl.textContent = "";

    document.getElementById("editingServiceId").value = serviceObj
      ? serviceObj.id
      : "";
    document.getElementById("serviceNameInput").value = serviceObj
      ? serviceObj.name
      : "";
    document.getElementById("serviceCategorySelect").value = serviceObj
      ? serviceObj.category
      : "Photography & Videography";
    document.getElementById("servicePriceInput").value = serviceObj
      ? serviceObj.price
      : "";
    document.getElementById("serviceBillingUnit").value = serviceObj
      ? serviceObj.unit
      : "onwards";
    document.getElementById("serviceDurationInput").value = serviceObj
      ? serviceObj.duration || ""
      : "";
    document.getElementById("serviceStatusSelect").value = serviceObj
      ? serviceObj.status
      : "Active";
    document.getElementById("serviceDeliverablesInput").value = serviceObj
      ? (serviceObj.deliverables || []).join(", ")
      : "";
    document.getElementById("serviceDescriptionInput").value = serviceObj
      ? serviceObj.description
      : "";

    if (titleEl) {
      titleEl.textContent = serviceObj
        ? "Edit Service Package"
        : "Add New Service Package";
    }

    section.hidden = false;
    section.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("serviceNameInput").focus();
  }

  function closeEditor() {
    const section = document.getElementById("serviceFormSection");
    if (section) section.hidden = true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    services = loadServices();
    renderServices();

    const openAddBtn = document.getElementById("openAddServiceBtn");
    const closeFormBtn = document.getElementById("closeServiceFormBtn");
    const cancelEditBtn = document.getElementById("cancelServiceEditBtn");
    const resetDefaultsBtn = document.getElementById("resetDefaultServicesBtn");
    const formEl = document.getElementById("serviceEditorForm");
    const gridEl = document.getElementById("vendorServicesGrid");
    const tabsEl = document.getElementById("serviceStatusTabs");
    const searchInput = document.getElementById("manageServiceSearch");
    const clearFilterBtn = document.getElementById("clearCatalogFilterBtn");

    if (openAddBtn) {
      openAddBtn.addEventListener("click", () => openEditor(null));
    }

    if (closeFormBtn) closeFormBtn.addEventListener("click", closeEditor);
    if (cancelEditBtn) cancelEditBtn.addEventListener("click", closeEditor);

    if (resetDefaultsBtn) {
      resetDefaultsBtn.addEventListener("click", () => {
        services = DEFAULT_SERVICES.map((item) => ({
          ...item,
          deliverables: [...item.deliverables],
        }));
        saveServices();
        closeEditor();
        renderServices();
      });
    }

    if (formEl) {
      formEl.addEventListener("submit", (event) => {
        event.preventDefault();
        const errorEl = document.getElementById("serviceFormError");

        const name = document.getElementById("serviceNameInput").value.trim();
        const category = document.getElementById("serviceCategorySelect").value;
        const price = Number(document.getElementById("servicePriceInput").value);
        const unit = document.getElementById("serviceBillingUnit").value;
        const duration = document
          .getElementById("serviceDurationInput")
          .value.trim();
        const status = document.getElementById("serviceStatusSelect").value;
        const deliverablesRaw = document
          .getElementById("serviceDeliverablesInput")
          .value.trim();
        const description = document
          .getElementById("serviceDescriptionInput")
          .value.trim();
        const editId = document.getElementById("editingServiceId").value;

        if (!name || !Number.isFinite(price) || price <= 0 || !description) {
          if (errorEl) {
            errorEl.textContent =
              "Please enter a package name, a valid starting price (₹), and a description.";
          }
          return;
        }

        if (errorEl) errorEl.textContent = "";

        const deliverables = deliverablesRaw
          ? deliverablesRaw
              .split(",")
              .map((d) => d.trim())
              .filter(Boolean)
          : [];

        if (editId) {
          services = services.map((item) =>
            item.id === editId
              ? {
                  ...item,
                  name,
                  category,
                  price,
                  unit,
                  duration,
                  status,
                  deliverables,
                  description,
                }
              : item
          );
        } else {
          services.unshift({
            id: `srv-${Date.now()}`,
            name,
            category,
            price,
            unit,
            duration,
            status,
            deliverables,
            description,
          });
        }

        saveServices();
        closeEditor();
        renderServices();
      });
    }

    if (gridEl) {
      gridEl.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-action]");
        if (!btn) return;

        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const target = services.find((s) => s.id === id);
        if (!target) return;

        if (action === "edit") {
          openEditor(target);
        } else if (action === "toggle") {
          target.status = target.status === "Active" ? "Paused" : "Active";
          saveServices();
          renderServices();
        } else if (action === "delete") {
          services = services.filter((s) => s.id !== id);
          saveServices();
          renderServices();
        }
      });
    }

    if (tabsEl) {
      tabsEl.addEventListener("click", (event) => {
        const tab = event.target.closest(".toolbar-tab");
        if (!tab) return;

        activeStatusTab = tab.dataset.status || "all";
        tabsEl
          .querySelectorAll(".toolbar-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderServices();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchTerm = event.target.value;
        renderServices();
      });
    }

    if (clearFilterBtn) {
      clearFilterBtn.addEventListener("click", () => {
        activeStatusTab = "all";
        searchTerm = "";
        if (searchInput) searchInput.value = "";
        if (tabsEl) {
          tabsEl
            .querySelectorAll(".toolbar-tab")
            .forEach((t) => t.classList.toggle("active", t.dataset.status === "all"));
        }
        renderServices();
      });
    }
  });
})();