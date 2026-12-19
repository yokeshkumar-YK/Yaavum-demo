(() => {
  const STORAGE_KEY = "yaavum_customer_my_reviews_v1";

  const RATING_LABELS = {
    1: "1 / 5 – Poor",
    2: "2 / 5 – Fair",
    3: "3 / 5 – Good",
    4: "4 / 5 – Very Good",
    5: "5 / 5 – Excellent",
  };

  const DEFAULT_REVIEWS = [
    {
      id: "rev-101",
      vendorName: "Kaveri Frames & Stories",
      vendorSlug: "kaveri-frames",
      serviceCategory: "Photography & Videography",
      occasion: "Wedding & Reception · Coimbatore",
      rating: 5,
      headline: "Captured every ritual and candid smile effortlessly",
      comment:
        "Arjun and his crew arrived well ahead of the Muhurtham and made our entire family feel comfortable in front of the camera. The candid highlights and printed album exceeded our expectations.",
      dateLabel: "18 Nov 2026",
      timestamp: 1731888000000,
      helpfulCount: 11,
      verifiedBooking: true,
      vendorReply:
        "Thank you so much for trusting Kaveri Frames with your wedding celebrations! Wishing your family wonderful memories ahead.",
    },
    {
      id: "rev-102",
      vendorName: "Annapoorna Traditional Catering",
      vendorSlug: "annapoorna-feasts",
      serviceCategory: "Catering & Banquet Feasts",
      occasion: "Housewarming Feast · Madurai",
      rating: 5,
      headline: "Authentic banana-leaf feast praised by every elder",
      comment:
        "From morning filter coffee to the full lunch spread, every dish tasted fresh and homestyle. Their serving team kept the dining hall spotless across all batches.",
      dateLabel: "02 Oct 2026",
      timestamp: 1727827200000,
      helpfulCount: 6,
      verifiedBooking: true,
      vendorReply: "",
    },
    {
      id: "rev-103",
      vendorName: "Kovai Event Styling Co.",
      vendorSlug: "kaveri-frames",
      serviceCategory: "Stage & Floral Decoration",
      occasion: "First Birthday Party · Coimbatore",
      rating: 4,
      headline: "Lovely pastel backdrop and timely setup",
      comment:
        "The floral arch and balloon backdrop looked wonderful in photos. Setup finished right on schedule; would have loved slightly brighter warm spotlights near the cake table.",
      dateLabel: "14 Aug 2026",
      timestamp: 1723593600000,
      helpfulCount: 2,
      verifiedBooking: true,
      vendorReply: "",
    },
  ];

  let reviews = [];
  let selectedRatingFilter = "all";
  let searchQuery = "";
  let sortMode = "newest";

  function loadReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_REVIEWS.map((r) => ({ ...r }));
  }

  function saveReviews() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }

  function renderStarsText(rating) {
    const clamped = Math.max(1, Math.min(5, Number(rating) || 5));
    return "★".repeat(clamped) + "☆".repeat(5 - clamped);
  }

  function updateStarPicker(ratingValue) {
    const val = Math.max(1, Math.min(5, Number(ratingValue) || 5));
    const hiddenInput = document.getElementById("reviewRatingValue");
    const labelEl = document.getElementById("starPickerLabel");
    if (hiddenInput) hiddenInput.value = String(val);
    if (labelEl) labelEl.textContent = RATING_LABELS[val] || `${val} / 5`;

    document.querySelectorAll("#starPicker .star-btn").forEach((btn) => {
      const btnVal = Number(btn.dataset.value);
      btn.classList.toggle("active", btnVal <= val);
    });
  }

  function updateMetrics() {
    const totalEl = document.getElementById("totalReviewsCount");
    const avgEl = document.getElementById("averageRatingDisplay");
    const pubEl = document.getElementById("publishedReviewsCount");
    const helpfulEl = document.getElementById("helpfulVotesCount");

    const total = reviews.length;
    const avg = total
      ? (
          reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / total
        ).toFixed(1)
      : "0.0";
    const helpful = reviews.reduce(
      (sum, r) => sum + (Number(r.helpfulCount) || 0),
      0
    );

    if (totalEl) totalEl.textContent = String(total);
    if (avgEl) avgEl.textContent = `${avg} ★`;
    if (pubEl) pubEl.textContent = String(total);
    if (helpfulEl) helpfulEl.textContent = String(helpful);
  }

  function renderReviewsList() {
    const listEl = document.getElementById("myReviewsList");
    const emptyEl = document.getElementById("emptyReviewsState");
    if (!listEl) return;

    updateMetrics();

    const query = searchQuery.toLowerCase().trim();

    let filtered = reviews.filter((rev) => {
      if (selectedRatingFilter === "5" && Number(rev.rating) !== 5) return false;
      if (selectedRatingFilter === "4" && Number(rev.rating) !== 4) return false;
      if (selectedRatingFilter === "3" && Number(rev.rating) > 3) return false;

      if (!query) return true;

      const haystack = [
        rev.vendorName,
        rev.serviceCategory,
        rev.occasion,
        rev.headline,
        rev.comment,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    filtered = [...filtered].sort((a, b) => {
      if (sortMode === "highest") return Number(b.rating) - Number(a.rating);
      if (sortMode === "lowest") return Number(a.rating) - Number(b.rating);
      return Number(b.timestamp || 0) - Number(a.timestamp || 0);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    listEl.innerHTML = filtered
      .map(
        (rev) => `
        <article class="review-card">
          <div class="review-card-header">
            <div class="review-vendor-info">
              <h2>
                <a href="../pages/public/vendor/vendor-details.html?vendor=${encodeURIComponent(
                  rev.vendorSlug || "kaveri-frames"
                )}">
                  ${rev.vendorName}
                </a>
              </h2>
              <div class="review-meta-line">
                <span>${rev.serviceCategory}</span>
                <span>•</span>
                <span>${rev.occasion}</span>
              </div>
            </div>

            <div class="review-stars-badge" aria-label="Rated ${rev.rating} out of 5">
              <span>${renderStarsText(rev.rating)}</span>
              <span>${Number(rev.rating).toFixed(1)}</span>
            </div>
          </div>

          <h3 class="review-headline">${rev.headline}</h3>
          <p class="review-body-text">${rev.comment}</p>

          ${
            rev.vendorReply
              ? `<div class="vendor-reply-box">
                  <strong>Vendor Response</strong>
                  <p>${rev.vendorReply}</p>
                 </div>`
              : ""
          }

          <div class="review-card-footer">
            <div class="review-footer-meta">
              ${
                rev.verifiedBooking
                  ? `<span class="verified-booking-tag">✓ Verified Celebration</span>`
                  : ""
              }
              <span>Reviewed on ${rev.dateLabel}</span>
              <span>•</span>
              <span>${rev.helpfulCount || 0} found helpful</span>
            </div>

            <div class="review-card-actions">
              <button
                type="button"
                class="review-action-btn"
                data-action="edit"
                data-id="${rev.id}"
              >
                Edit Review
              </button>
              <button
                type="button"
                class="review-action-btn delete-btn"
                data-action="delete"
                data-id="${rev.id}"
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

  function openReviewEditor(reviewObj = null) {
    const section = document.getElementById("reviewFormSection");
    const titleEl = document.getElementById("reviewFormTitle");
    const errorEl = document.getElementById("reviewFormError");
    if (!section) return;

    if (errorEl) errorEl.textContent = "";

    document.getElementById("editingReviewId").value = reviewObj
      ? reviewObj.id
      : "";
    document.getElementById("reviewVendorNameInput").value = reviewObj
      ? reviewObj.vendorName
      : "";
    document.getElementById("reviewServiceInput").value = reviewObj
      ? reviewObj.serviceCategory
      : "Photography & Videography";
    document.getElementById("reviewOccasionInput").value = reviewObj
      ? reviewObj.occasion
      : "";
    document.getElementById("reviewTitleInput").value = reviewObj
      ? reviewObj.headline
      : "";
    document.getElementById("reviewCommentInput").value = reviewObj
      ? reviewObj.comment
      : "";

    updateStarPicker(reviewObj ? reviewObj.rating : 5);

    if (titleEl) {
      titleEl.textContent = reviewObj
        ? "Edit Your Review"
        : "Write a Vendor Review";
    }

    section.hidden = false;
    section.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("reviewVendorNameInput").focus();
  }

  function closeReviewEditor() {
    const section = document.getElementById("reviewFormSection");
    if (section) section.hidden = true;
  }

  function formatTodayLabel() {
    return new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    reviews = loadReviews();
    renderReviewsList();

    const openNewBtn = document.getElementById("openNewReviewBtn");
    const closeFormBtn = document.getElementById("closeReviewFormBtn");
    const cancelEditBtn = document.getElementById("cancelReviewEditBtn");
    const resetBtn = document.getElementById("resetReviewsBtn");
    const starPicker = document.getElementById("starPicker");
    const formEl = document.getElementById("reviewEditorForm");
    const listEl = document.getElementById("myReviewsList");
    const filterPills = document.getElementById("ratingFilterPills");
    const searchInput = document.getElementById("myReviewsSearch");
    const sortSelect = document.getElementById("myReviewsSort");
    const resetFilterBtn = document.getElementById("resetReviewsFilterBtn");

    if (openNewBtn) {
      openNewBtn.addEventListener("click", () => openReviewEditor(null));
    }

    if (closeFormBtn) closeFormBtn.addEventListener("click", closeReviewEditor);
    if (cancelEditBtn) cancelEditBtn.addEventListener("click", closeReviewEditor);

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        reviews = DEFAULT_REVIEWS.map((r) => ({ ...r }));
        saveReviews();
        closeReviewEditor();
        renderReviewsList();
      });
    }

    if (starPicker) {
      starPicker.addEventListener("click", (event) => {
        const btn = event.target.closest(".star-btn");
        if (!btn) return;
        updateStarPicker(Number(btn.dataset.value));
      });
    }

    if (formEl) {
      formEl.addEventListener("submit", (event) => {
        event.preventDefault();
        const errorEl = document.getElementById("reviewFormError");

        const vendorName = document
          .getElementById("reviewVendorNameInput")
          .value.trim();
        const serviceCategory =
          document.getElementById("reviewServiceInput").value;
        const occasion = document
          .getElementById("reviewOccasionInput")
          .value.trim();
        const rating = Number(
          document.getElementById("reviewRatingValue").value
        );
        const headline = document
          .getElementById("reviewTitleInput")
          .value.trim();
        const comment = document
          .getElementById("reviewCommentInput")
          .value.trim();
        const editId = document.getElementById("editingReviewId").value;

        if (!vendorName || !occasion || !headline || !comment) {
          if (errorEl) {
            errorEl.textContent =
              "Please fill in the vendor name, occasion, headline, and review details.";
          }
          return;
        }

        if (errorEl) errorEl.textContent = "";

        if (editId) {
          reviews = reviews.map((item) =>
            item.id === editId
              ? {
                  ...item,
                  vendorName,
                  serviceCategory,
                  occasion,
                  rating,
                  headline,
                  comment,
                }
              : item
          );
        } else {
          reviews.unshift({
            id: `rev-${Date.now()}`,
            vendorName,
            vendorSlug: "kaveri-frames",
            serviceCategory,
            occasion,
            rating,
            headline,
            comment,
            dateLabel: formatTodayLabel(),
            timestamp: Date.now(),
            helpfulCount: 0,
            verifiedBooking: true,
            vendorReply: "",
          });
        }

        saveReviews();
        closeReviewEditor();
        renderReviewsList();
      });
    }

    if (listEl) {
      listEl.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-action]");
        if (!btn) return;

        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const target = reviews.find((r) => r.id === id);
        if (!target) return;

        if (action === "edit") {
          openReviewEditor(target);
        } else if (action === "delete") {
          reviews = reviews.filter((r) => r.id !== id);
          saveReviews();
          renderReviewsList();
        }
      });
    }

    if (filterPills) {
      filterPills.addEventListener("click", (event) => {
        const pill = event.target.closest(".rating-pill");
        if (!pill) return;

        selectedRatingFilter = pill.dataset.rating || "all";
        filterPills
          .querySelectorAll(".rating-pill")
          .forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderReviewsList();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderReviewsList();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (event) => {
        sortMode = event.target.value;
        renderReviewsList();
      });
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", () => {
        selectedRatingFilter = "all";
        searchQuery = "";
        sortMode = "newest";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "newest";
        if (filterPills) {
          filterPills
            .querySelectorAll(".rating-pill")
            .forEach((p) =>
              p.classList.toggle("active", p.dataset.rating === "all")
            );
        }
        renderReviewsList();
      });
    }
  });
})();