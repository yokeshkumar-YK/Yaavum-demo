/* =====================================================
   YAAVUM - VENDORS PAGE
   File: js/public/vendors.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ================= DATA ================= */

  const vendorData = window.YAAVUM_VENDOR_DATA;

  if (!vendorData) {
    console.error("YAAVUM vendor data could not be loaded.");
    return;
  }

  const CATEGORY_GROUPS = vendorData.categories;
  const sampleData = vendorData.vendors;
  const locations = vendorData.locations;

  /* ================= ELEMENTS ================= */

  const categoryList = document.getElementById("categoryList");

  const vendorsGrid = document.getElementById("vendorsGrid");

  const resultCount = document.getElementById("resultCount");

  const activeFilter = document.getElementById("activeFilter");

  const emptyState = document.getElementById("emptyState");

  const loadMore = document.getElementById("loadMore");

  const searchInput = document.getElementById("searchInput");

  const locationFilter = document.getElementById("locationFilter");

  const sortSelect = document.getElementById("sortSelect");

  const ratingFilter = document.getElementById("ratingFilter");

  const verifiedFilter = document.getElementById("verifiedFilter");

  const minPrice = document.getElementById("minPrice");

  const maxPrice = document.getElementById("maxPrice");

  /* ================= STATE ================= */

  const savedVendors = new Set(
    JSON.parse(localStorage.getItem("yaavumWishlist") || "[]"),
  );

// GET CATEGORY FROM URL
const urlParams = new URLSearchParams(window.location.search);

const popularSearch = (urlParams.get("search") || "").trim().toLowerCase();

const serviceSlug = (urlParams.get("service") || "").trim().toLowerCase();

// SERVICE SLUG TO EXISTING VENDOR CATEGORY GROUP
const serviceCategoryMapping = {
    "photography": "Photography & Media Vendors",
    "catering": "Food & Catering Vendors",
    "decoration": "Decoration & Event Infrastructure Vendors",
    "venues": "Venue & Accommodation Vendors",
    "makeup": "Beauty, Fashion & Styling Vendors",
    "entertainment": "Music & Entertainment Vendors",
    "mehendi": "Beauty, Fashion & Styling Vendors",
    "invitations": "Printing, Invitations & Gift Vendors",
    "cakes-desserts": "Food & Catering Vendors",
    "lighting-sound": "Decoration & Event Infrastructure Vendors"
};

// HOMEPAGE POPULAR SEARCH MAPPING
const popularCategoryMapping = {
    "wedding photography": "Photography & Media Vendors",
    "catering": "Food & Catering Vendors",
    "decoration": "Decoration & Event Infrastructure Vendors"
};

const selectedGroup =
    serviceCategoryMapping[serviceSlug] ||
    popularCategoryMapping[popularSearch] ||
    "all";

const selectedLocation = urlParams.get("location");

const state = {
    category: selectedGroup,
    search: "",
    location:
        !selectedLocation || selectedLocation === "Tamil Nadu"
            ? "all"
            : selectedLocation,
    sort: "recommended",
    minPrice: "",
    maxPrice: "",
    rating: 0,
    verified: false,
    limit: 12,
};
  /* ================= HELPERS ================= */

  function escapeHTML(value) {
    return String(value).replace(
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
  }

  function money(value) {
    return "₹" + Number(value).toLocaleString("en-IN") + "+";
  }

  function categoryCount(category) {
    return category === "all"
      ? sampleData.length
      : sampleData.filter((vendor) => vendor.group === category).length;
  }

  /* ================= LOCATION OPTIONS ================= */

  function renderLocations() {
    locationFilter.innerHTML = `

      <option value="all">
        All Tamil Nadu Districts
      </option>

      ${locations
        .map(
          (location) => `

        <option value="${escapeHTML(location)}">
          ${escapeHTML(location)}
        </option>

      `,
        )
        .join("")}

    `;
  }

  /* ================= CATEGORY SIDEBAR ================= */

  function renderCategories() {
    document.getElementById("allCount").textContent = sampleData.length;

    categoryList.innerHTML = Object.keys(CATEGORY_GROUPS)

      .map(
        (group) => `

        <button
          class="category-option"
          data-category="${escapeHTML(group)}"
          type="button"
        >

          <span>${escapeHTML(group)}</span>

          <b>${categoryCount(group)}</b>

        </button>

      `,
      )

      .join("");

    document
      .querySelectorAll("[data-category]")

      .forEach((button) => {
        button.addEventListener("click", () => {
          state.category = button.dataset.category;

          state.limit = 12;

          syncCategorySelection();

          renderQuickCategories();

          renderVendors();

          closeMobileFilters();
        });
      });
  }

  /* ================= QUICK CATEGORIES ================= */

  function renderQuickCategories() {
    const quick = document.getElementById("quickCategories");

    const options =
      state.category === "all"
        ? Object.keys(CATEGORY_GROUPS).slice(0, 7)
        : CATEGORY_GROUPS[state.category] || [];

    quick.innerHTML = options

      .slice(0, 12)

      .map(
        (item) => `

        <button
          class="quick-chip"
          data-quick="${escapeHTML(item)}"
          type="button"
        >
          ${escapeHTML(item)}
        </button>

      `,
      )

      .join("");

    quick
      .querySelectorAll("[data-quick]")

      .forEach((button) => {
        button.addEventListener("click", () => {
          const selected = button.dataset.quick;

          if (CATEGORY_GROUPS[selected]) {
            state.category = selected;

            state.search = "";
          } else {
            state.category = "all";

            state.search = selected;
          }

          searchInput.value = state.search;

          state.limit = 12;

          syncCategorySelection();

          renderQuickCategories();

          renderVendors();
        });
      });
  }

  /* ================= CATEGORY SELECTION ================= */

  function syncCategorySelection() {
    document
      .querySelectorAll("[data-category]")

      .forEach((button) => {
        button.classList.toggle(
          "selected",

          button.dataset.category === state.category,
        );
      });
  }

  /* ================= FILTER VENDORS ================= */

  function filteredVendors() {
    let items = sampleData.filter((vendor) => {
      const matchesCategory =
        state.category === "all" || vendor.group === state.category;

      const query = state.search.toLowerCase();

      const searchableText = [
        vendor.name,

        vendor.category,

        vendor.group,

        vendor.location,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      const matchesLocation =
        state.location === "all" || vendor.location === state.location;

      const matchesMinPrice =
        state.minPrice === "" || vendor.price >= Number(state.minPrice);

      const matchesMaxPrice =
        state.maxPrice === "" || vendor.price <= Number(state.maxPrice);

      const matchesRating = vendor.rating >= Number(state.rating);

      const matchesVerified = !state.verified || vendor.verified;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesLocation &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating &&
        matchesVerified
      );
    });

    /* ================= SORTING ================= */

    switch (state.sort) {
      case "rating":
        items.sort((a, b) => b.rating - a.rating);

        break;

      case "reviews":
        items.sort((a, b) => b.reviews - a.reviews);

        break;

      case "price-low":
        items.sort((a, b) => a.price - b.price);

        break;

      case "price-high":
        items.sort((a, b) => b.price - a.price);

        break;

      case "name":
        items.sort((a, b) => a.name.localeCompare(b.name));

        break;

      default:
        items.sort(
          (a, b) =>
            Number(b.verified) - Number(a.verified) || b.rating - a.rating,
        );
    }

    return items;
  }

  /* ================= VENDOR CARD ================= */

  function createVendorCard(vendor) {
    const isSaved = savedVendors.has(vendor.id);

    return `

      <article class="vendor-card">

        <div class="vendor-image">

          <img

            src="${escapeHTML(vendor.image)}"

            alt="${escapeHTML(vendor.category)}"

            loading="lazy"

          />

          <button

            type="button"

            class="save-vendor-btn ${isSaved ? "saved" : ""}"

            data-save="${vendor.id}"

            aria-label="${isSaved ? "Remove from wishlist" : "Save vendor"}"

            aria-pressed="${isSaved}"

          >

            ${isSaved ? "♥" : "♡"}

          </button>


          ${
            vendor.verified
              ? `

            <span class="verified-badge">

              ✓ VERIFIED

            </span>

          `
              : ""
          }

        </div>


        <div class="vendor-info">

          <span class="vendor-category">

            ${escapeHTML(vendor.category)}

          </span>


          <h3>

            ${escapeHTML(vendor.name)}

          </h3>


          <div class="vendor-location">

            ⌖ ${escapeHTML(vendor.location)}, Tamil Nadu

          </div>


          <div class="vendor-meta">

            <div class="vendor-rating">

              <span class="star">★</span>

              <strong>${vendor.rating}</strong>

              <span class="vendor-reviews">

                (${vendor.reviews} reviews)

              </span>

            </div>


            <span class="vendor-price">

              ${money(vendor.price)}

            </span>

          </div>


          <div class="vendor-card-footer">

            <span class="vendor-availability">

              ● Enquire for availability

            </span>


            <button

              type="button"

              class="vendor-details-btn"

              data-details="${vendor.id}"

            >

              View details →

            </button>

          </div>

        </div>

      </article>

    `;
  }

  /* ================= RENDER VENDORS ================= */

  function renderVendors() {
    const items = filteredVendors();

    const visible = items.slice(0, state.limit);

    vendorsGrid.innerHTML = visible

      .map(createVendorCard)

      .join("");

    resultCount.textContent = `Showing ${visible.length} of ${items.length} vendors`;

    activeFilter.textContent =
      state.category === "all" ? "All vendors" : state.category;

    emptyState.hidden = items.length !== 0;

    loadMore.hidden = items.length <= state.limit;

    attachVendorEvents();
  }

  /* ================= CARD EVENTS ================= */

  function attachVendorEvents() {
    vendorsGrid
      .querySelectorAll("[data-save]")

      .forEach((button) => {
        button.addEventListener("click", () => {
          const id = Number(button.dataset.save);

          if (savedVendors.has(id)) {
            savedVendors.delete(id);
          } else {
            savedVendors.add(id);
          }

          localStorage.setItem(
            "yaavumWishlist",

            JSON.stringify([...savedVendors]),
          );

          renderVendors();
        });
      });

    vendorsGrid
      .querySelectorAll("[data-details]")

      .forEach((button) => {
        button.addEventListener("click", () => {
          showDetails(Number(button.dataset.details));
        });
      });
  }


  /* ================= VENDOR DETAILS MODAL ================= */

  function showDetails(id) {
    const vendor = sampleData.find((item) => item.id === id);

    if (!vendor) return;

    const modalContent = document.getElementById("modalContent");

    modalContent.innerHTML = `

    <span class="modal-category">
      ${escapeHTML(vendor.group)}
    </span>

    <h2 id="modalTitle">
      ${escapeHTML(vendor.name)}
    </h2>

    <p class="modal-description">
      ${escapeHTML(vendor.description)}
    </p>

    <div class="modal-detail">

      <b>Service:</b>
      ${escapeHTML(vendor.category)}
      <br>

      <b>Location:</b>
      ${escapeHTML(vendor.location)}, Tamil Nadu
      <br>

      <b>Rating:</b>
      ★ ${vendor.rating} (${vendor.reviews} reviews)
      <br>

      <b>Starting estimate:</b>
      ${money(vendor.price)}
      <br>

      <b>Status:</b>
      ${vendor.verified ? "Verified listing" : "Verification pending"}

    </div>

    <p class="modal-note">
      This is a demonstration listing.
      Real vendor contact details, enquiries and booking
      functionality can be connected through the YAAVUM backend.
    </p>

    <!-- VIEW FULL DETAILS BUTTON -->

    <a
      href="vendor-details.html?id=${encodeURIComponent(vendor.id)}"
      class="modal-full-details-btn"
    >
      View Full Vendor Details
      <span>→</span>
    </a>

  `;

    const modal = document.getElementById("vendorModal");

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modal.querySelector(".modal-close").focus();
  }
  /* ================= CLOSE MODAL ================= */

  function closeModal() {
    const modal = document.getElementById("vendorModal");

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  document
    .querySelectorAll("[data-close]")

    .forEach((element) => {
      element.addEventListener("click", closeModal);
    });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  /* ================= SEARCH ================= */

  document.getElementById("searchForm").addEventListener("submit", (event) => {
    event.preventDefault();

    state.search = searchInput.value.trim();

    state.location = locationFilter.value;

    state.limit = 12;

    renderVendors();
  });

  /* ================= LOCATION FILTER ================= */

  locationFilter.addEventListener("change", (event) => {
    state.location = event.target.value;

    state.limit = 12;

    renderVendors();
  });

  /* ================= SORT ================= */

  sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;

    renderVendors();
  });

  /* ================= PRICE FILTER ================= */

  document.getElementById("applyPrice").addEventListener("click", () => {
    const minimum = minPrice.value.trim();

    const maximum = maxPrice.value.trim();

    if (
      (minimum !== "" && Number(minimum) < 0) ||
      (maximum !== "" && Number(maximum) < 0)
    ) {
      alert("Price cannot be negative.");

      return;
    }

    if (minimum !== "" && maximum !== "" && Number(minimum) > Number(maximum)) {
      alert("Minimum price cannot be greater than maximum price.");

      return;
    }

    state.minPrice = minimum;

    state.maxPrice = maximum;

    state.limit = 12;

    renderVendors();
  });

  /* ================= RATING FILTER ================= */

  ratingFilter.addEventListener("change", (event) => {
    state.rating = Number(event.target.value);

    state.limit = 12;

    renderVendors();
  });

  /* ================= VERIFIED FILTER ================= */

  verifiedFilter.addEventListener("change", (event) => {
    state.verified = event.target.checked;

    state.limit = 12;

    renderVendors();
  });

  /* ================= RESET FILTERS ================= */

  function resetFilters() {
    state.category = "all";

    state.search = "";

    state.location = "all";

    state.sort = "recommended";

    state.minPrice = "";

    state.maxPrice = "";

    state.rating = 0;

    state.verified = false;

    state.limit = 12;

    searchInput.value = "";

    locationFilter.value = "all";

    sortSelect.value = "recommended";

    minPrice.value = "";

    maxPrice.value = "";

    ratingFilter.value = "0";

    verifiedFilter.checked = false;

    syncCategorySelection();

    renderQuickCategories();

    renderVendors();

    closeMobileFilters();
  }

  document
    .getElementById("clearFilters")
    .addEventListener("click", resetFilters);

  document
    .getElementById("resetSearch")
    .addEventListener("click", resetFilters);

  /* ================= LOAD MORE ================= */

  loadMore.addEventListener("click", () => {
    state.limit += 12;

    renderVendors();
  });

  /* ================= MOBILE FILTER ================= */

  const sidebar = document.getElementById("vendorsSidebar");

  function closeMobileFilters() {
    sidebar.classList.remove("mobile-visible");
  }

  document.getElementById("mobileFilter").addEventListener("click", () => {
    sidebar.classList.toggle("mobile-visible");
  });

  /* ================= MOBILE NAVIGATION ================= */

  const menuToggle = document.getElementById("menuToggle");

  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";
    });
  });

  /* ================= FOOTER YEAR ================= */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

/* ================= INITIALIZE ================= */

renderLocations();

locationFilter.value = state.location;

renderCategories();

syncCategorySelection();

renderQuickCategories();

renderVendors();
});
