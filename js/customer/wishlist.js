/* =========================================
   YAAVUM CUSTOMER WISHLIST
   Demo persistence: localStorage
========================================= */

(() => {
  "use strict";

  const WISHLIST_KEY = "yaavumWishlist";
  const USER_KEYS = ["yaavumUser", "currentUser", "loggedInUser", "user"];
  const LOGIN_URL = "../authentication/login.html";
  const VENDORS_URL = "../public/vendors.html";
  const DETAILS_URL = "../public/vendor-details.html";
  const ENQUIRY_URL = "../customer/enquiry.html";

  const grid = document.getElementById("wishlistGrid");
  const emptyState = document.getElementById("wishlistEmpty");
  const noResults = document.getElementById("wishlistNoResults");
  const count = document.getElementById("wishlistCount");
  const subtitle = document.getElementById("wishlistSubtitle");
  const searchInput = document.getElementById("wishlistSearch");
  const sortSelect = document.getElementById("wishlistSort");
  const controls = document.getElementById("wishlistControls");
  const notice = document.getElementById("wishlistNotice");

  // Change these paths above if your actual page filenames are different.
  // This page expects an authenticated user object in localStorage.
  function getAuthenticatedUser() {
    for (const key of USER_KEYS) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      try {
        const user = JSON.parse(raw);
        if (user && (user.id || user.userId || user.email || user._id)) return user;
      } catch (_) {
        // A non-empty legacy session value is treated as a logged-in session.
        if (raw.trim()) return { id: raw };
      }
    }
    return null;
  }

  function requireAuthentication() {
    const user = getAuthenticatedUser();
    if (!user) {
      const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.replace(`${LOGIN_URL}?returnUrl=${returnTo}`);
      return false;
    }
    return true;
  }

  function readWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Could not read YAAVUM wishlist:", error);
      return [];
    }
  }

  function writeWishlist(items) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  }

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function getVendorId(vendor) {
    return String(vendor.id || vendor.vendorId || vendor._id || "");
  }

  function isVendorAvailable(vendor) {
    const status = String(vendor.status || vendor.availability || "active").toLowerCase();
    return !["inactive", "deactivated", "disabled", "unavailable", "deleted", "suspended"].includes(status)
      && vendor.isActive !== false
      && vendor.active !== false;
  }

  function formatSavedDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function vendorCard(vendor) {
    const id = getVendorId(vendor);
    const available = isVendorAvailable(vendor);
    const name = escapeHTML(vendor.name || vendor.businessName || "Vendor");
    const service = escapeHTML(vendor.service || vendor.category || vendor.serviceName || "Event Services");
    const location = escapeHTML(vendor.location || vendor.city || vendor.district || "Tamil Nadu");
    const image = escapeHTML(vendor.thumbnail || vendor.image || vendor.profileImage || "../../assets/images/vendors/vendor-placeholder.jpg");
    const ratingValue = Number(vendor.rating);
    const rating = Number.isFinite(ratingValue) && ratingValue > 0 ? ratingValue.toFixed(1) : "New";
    const reviewCount = Number(vendor.reviewCount || vendor.reviews || 0);
    const savedDate = formatSavedDate(vendor.savedAt || vendor.savedDate);
    const detailHref = `${DETAILS_URL}?id=${encodeURIComponent(id)}`;
    const enquiryHref = `${ENQUIRY_URL}?vendorId=${encodeURIComponent(id)}&vendorName=${encodeURIComponent(vendor.name || vendor.businessName || "")}`;

    return `
      <article class="saved-vendor-card" data-vendor-id="${escapeHTML(id)}">
        <div class="saved-vendor-image">
          <img src="${image}" alt="${name}" loading="lazy"
               onerror="this.onerror=null;this.src='../../assets/images/vendors/vendor-placeholder.jpg';" />
          <span class="saved-label">♡ SAVED</span>
          <span class="availability-pill ${available ? "" : "unavailable"}">
            ${available ? "● Available" : "● Currently unavailable"}
          </span>
        </div>
        <div class="saved-vendor-body">
          <span class="saved-vendor-category">${service}</span>
          <h3>${name}</h3>
          <div class="saved-vendor-meta">
            <span>⌖ ${location}</span>
            ${savedDate ? `<span>Saved ${escapeHTML(savedDate)}</span>` : ""}
          </div>
          <div class="saved-vendor-rating">★ ${rating}
            <span>${reviewCount ? `(${reviewCount} reviews)` : "(No reviews yet)"}</span>
          </div>
          ${available ? "" : `<p class="unavailable-message">This vendor is currently unavailable or their listing has been deactivated. You can keep this item saved, but enquiries are disabled.</p>`}
          <div class="saved-vendor-actions">
            <a class="btn btn-small-outline" href="${detailHref}">Open Profile</a>
            ${available ? `<a class="btn btn-primary" href="${enquiryHref}">Enquire</a>` : ""}
            <button class="remove-vendor" type="button" data-remove-id="${escapeHTML(id)}" aria-label="Remove ${name} from wishlist">Remove</button>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const allItems = readWishlist();
    count.textContent = String(allItems.length);
    subtitle.textContent = allItems.length
      ? `${allItems.length} vendor${allItems.length === 1 ? "" : "s"} saved to your wishlist.`
      : "Your shortlisted event experts.";

    const query = (searchInput.value || "").trim().toLowerCase();
    let filtered = allItems.filter(vendor => {
      const searchable = [
        vendor.name, vendor.businessName, vendor.service, vendor.category,
        vendor.serviceName, vendor.location, vendor.city, vendor.district
      ].join(" ").toLowerCase();
      return searchable.includes(query);
    });

    switch (sortSelect.value) {
      case "name":
        filtered.sort((a, b) => (a.name || a.businessName || "").localeCompare(b.name || b.businessName || ""));
        break;
      case "rating":
        filtered.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
        break;
      default:
        filtered.sort((a, b) => new Date(b.savedAt || b.savedDate || 0) - new Date(a.savedAt || a.savedDate || 0));
    }

    const hasItems = allItems.length > 0;
    controls.hidden = !hasItems;
    emptyState.hidden = hasItems;
    noResults.hidden = !hasItems || filtered.length > 0;
    grid.innerHTML = filtered.map(vendorCard).join("");
  }

  function removeVendor(id) {
    const updated = readWishlist().filter(vendor => getVendorId(vendor) !== String(id));
    writeWishlist(updated);
    notice.textContent = "Vendor removed from your wishlist.";
    render();
    window.setTimeout(() => { notice.textContent = ""; }, 2800);
  }

  grid.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove-id]");
    if (!removeButton) return;
    removeVendor(removeButton.dataset.removeId);
  });

  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);

  // Public helper: call this from Vendor Details when a customer taps Save.
  // Example: YAAVUMWishlist.add({ id, name, service, location, rating, image, status });
  window.YAAVUMWishlist = {
    add(vendor) {
      if (!vendor || !getVendorId(vendor)) {
        console.warn("A vendor ID is required to save a vendor.");
        return false;
      }
      const items = readWishlist();
      const id = getVendorId(vendor);
      if (items.some(item => getVendorId(item) === id)) return false;

      items.unshift({
        ...vendor,
        id,
        savedAt: new Date().toISOString()
      });
      writeWishlist(items);
      return true;
    },
    remove(vendorId) {
      removeVendor(vendorId);
    },
    has(vendorId) {
      return readWishlist().some(item => getVendorId(item) === String(vendorId));
    },
    getAll() {
      return readWishlist();
    }
  };

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
  }

  // Keep the footer year current.
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  if (requireAuthentication()) render();
})();
