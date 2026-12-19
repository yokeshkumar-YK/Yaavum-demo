(() => {
  const STORAGE_PREFIX = "yaavum_enquiry_status_";

  const ENQUIRIES_LIST = [
    {
      id: "ENQ-2026-104",
      defaultStatus: "New Enquiry",
      submittedDate: "08 Dec 2026",
      title: "Traditional Wedding Photography & Candid Coverage",
      customerName: "Priyadharshini Sundaram",
      customerPhone: "+91 98422 41908",
      occasion: "Wedding",
      servicePackage: "Candid & Traditional Wedding Package",
      eventDate: "14 Feb 2027",
      location: "Coimbatore",
      guestCount: "350 – 450 Guests",
      budget: "₹50,000 – ₹75,000",
      snippet:
        "Two-member candid team alongside traditional photography and video coverage for evening reception and next-morning Muhurtham, plus a 40-sheet hardcover album.",
    },
    {
      id: "ENQ-2026-105",
      defaultStatus: "Under Review",
      submittedDate: "06 Dec 2026",
      title: "Traditional Banana-Leaf Wedding Feast & Morning Tiffin",
      customerName: "Senthilnathan R.",
      customerPhone: "+91 94431 78210",
      occasion: "Wedding",
      servicePackage: "Traditional Banana Leaf Wedding Menu",
      eventDate: "28 Jan 2027",
      location: "Madurai",
      guestCount: "500 – 600 Guests",
      budget: "₹2,10,000 – ₹2,60,000",
      snippet:
        "Complete vegetarian catering for 250 guests at morning breakfast and 550 guests across two Muhurtham lunch batches with filter coffee counter.",
    },
    {
      id: "ENQ-2026-106",
      defaultStatus: "Quote Shared",
      submittedDate: "03 Dec 2026",
      title: "Intimate Engagement Stage & Fresh Floral Backdrop",
      customerName: "Divya Karthikeyan",
      customerPhone: "+91 98409 65321",
      occasion: "Engagement",
      servicePackage: "Intimate Stage & Floral Decor",
      eventDate: "19 Jan 2027",
      location: "Chennai",
      guestCount: "120 – 150 Guests",
      budget: "₹25,000 – ₹40,000",
      snippet:
        "Soft peach, ivory, and jasmine fresh-flower backdrop for a 16-foot indoor stage with brass-lamp welcome arrangement completed by 7:30 AM.",
    },
    {
      id: "ENQ-2026-107",
      defaultStatus: "New Enquiry",
      submittedDate: "01 Dec 2026",
      title: "First Birthday Candid Photography & Highlight Video",
      customerName: "Aravindhan & Kavitha",
      customerPhone: "+91 97890 33114",
      occasion: "Birthday",
      servicePackage: "Engagement & Milestone Event Package",
      eventDate: "10 Jan 2027",
      location: "Coimbatore",
      guestCount: "90 – 120 Guests",
      budget: "₹18,000 – ₹25,000",
      snippet:
        "Evening birthday celebration coverage from 6:00 PM to 10:00 PM at Residency Towers banquet hall, including family portraits and short reel.",
    },
    {
      id: "ENQ-2026-108",
      defaultStatus: "Confirmed",
      submittedDate: "25 Nov 2026",
      title: "Evening Reception Multi-Cam & Drone Coverage",
      customerName: "vigneshwaran M.",
      customerPhone: "+91 99445 62019",
      occasion: "Reception",
      servicePackage: "Candid & Traditional Wedding Coverage",
      eventDate: "22 Dec 2026",
      location: "Tiruchirappalli",
      guestCount: "400 – 500 Guests",
      budget: "₹45,000 – ₹60,000",
      snippet:
        "Confirmed booking for evening reception coverage with 2 candid photographers, traditional video, and outdoor couple entrance shots.",
    },
    {
      id: "ENQ-2026-109",
      defaultStatus: "Closed",
      submittedDate: "18 Nov 2026",
      title: "Grihapravesam Morning Rituals Photography",
      customerName: "Meenakshi Sundaram",
      customerPhone: "+91 94861 20945",
      occasion: "Housewarming",
      servicePackage: "Engagement & Milestone Event Package",
      eventDate: "04 Dec 2026",
      location: "Coimbatore",
      guestCount: "60 – 80 Guests",
      budget: "₹15,000 – ₹20,000",
      snippet:
        "Early morning 5:30 AM Ganapathi Homam and housewarming family gathering photography in Saibaba Colony.",
    },
  ];

  const STATUS_CLASS_MAP = {
    "New Enquiry": "status-new",
    "Under Review": "status-review",
    "Quote Shared": "status-quoted",
    Confirmed: "status-confirmed",
    Closed: "status-closed",
  };

  const STATUS_OPTIONS = [
    "New Enquiry",
    "Under Review",
    "Quote Shared",
    "Confirmed",
    "Closed",
  ];

  let activeStatusFilter = "all";
  let activeOccasionFilter = "all";
  let searchQuery = "";

  function getEffectiveStatus(item) {
    try {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}${item.id}`);
      if (saved && STATUS_CLASS_MAP[saved]) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return item.defaultStatus;
  }

  function saveStatus(enquiryId, nextStatus) {
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${enquiryId}`, nextStatus);
    } catch {
      // Ignore storage access errors
    }
  }

  function updateMetrics() {
    const totalEl = document.getElementById("totalEnquiriesCount");
    const newEl = document.getElementById("newEnquiriesCount");
    const progressEl = document.getElementById("activeQuotesCount");
    const confirmedEl = document.getElementById("confirmedEnquiriesCount");

    const statuses = ENQUIRIES_LIST.map((item) => getEffectiveStatus(item));

    const newCount = statuses.filter((s) => s === "New Enquiry").length;
    const progressCount = statuses.filter(
      (s) => s === "Under Review" || s === "Quote Shared"
    ).length;
    const confirmedCount = statuses.filter((s) => s === "Confirmed").length;

    if (totalEl) totalEl.textContent = String(ENQUIRIES_LIST.length);
    if (newEl) newEl.textContent = String(newCount);
    if (progressEl) progressEl.textContent = String(progressCount);
    if (confirmedEl) confirmedEl.textContent = String(confirmedCount);
  }

  function renderEnquiries() {
    const listEl = document.getElementById("enquiriesCardsList");
    const emptyEl = document.getElementById("emptyEnquiriesState");
    if (!listEl) return;

    updateMetrics();

    const query = searchQuery.toLowerCase().trim();

    const filtered = ENQUIRIES_LIST.filter((item) => {
      const currentStatus = getEffectiveStatus(item);

      if (
        activeStatusFilter !== "all" &&
        currentStatus !== activeStatusFilter
      ) {
        return false;
      }

      if (
        activeOccasionFilter !== "all" &&
        item.occasion.toLowerCase() !== activeOccasionFilter.toLowerCase()
      ) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        item.id,
        item.title,
        item.customerName,
        item.location,
        item.occasion,
        item.servicePackage,
        item.snippet,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    listEl.innerHTML = filtered
      .map((item) => {
        const status = getEffectiveStatus(item);
        const statusClass = STATUS_CLASS_MAP[status] || "status-new";
        const detailsUrl = `enquiry-details.html?enquiry=${encodeURIComponent(
          item.id
        )}`;

        const optionsHtml = STATUS_OPTIONS.map(
          (opt) =>
            `<option value="${opt}" ${
              opt === status ? "selected" : ""
            }>${opt}</option>`
        ).join("");

        return `
          <article class="enquiry-row-card">
            <div class="enquiry-row-main">
              <div class="enquiry-row-badges">
                <span class="badge ref-badge">#${item.id}</span>
                <span class="badge status-badge ${statusClass}">${status}</span>
                <span class="badge">${item.occasion}</span>
                <span class="submitted-meta">Received ${item.submittedDate}</span>
              </div>

              <h3>
                <a href="${detailsUrl}">${item.title}</a>
              </h3>

              <p class="enquiry-snippet">${item.snippet}</p>

              <div class="enquiry-meta-strip">
                <span class="meta-pill-item">
                  <strong>Customer:</strong> ${item.customerName} (${item.customerPhone})
                </span>
                <span class="meta-pill-item">
                  <strong>Event Date:</strong> ${item.eventDate}
                </span>
                <span class="meta-pill-item">
                  <strong>City:</strong> ${item.location}
                </span>
                <span class="meta-pill-item">
                  <strong>Guests:</strong> ${item.guestCount}
                </span>
                <span class="meta-pill-item">
                  <strong>Budget:</strong> ${item.budget}
                </span>
              </div>
            </div>

            <div class="enquiry-row-actions">
              <div class="quick-status-group">
                <label for="status-${item.id}">Status</label>
                <select
                  id="status-${item.id}"
                  class="quick-status-select"
                  data-enquiry-id="${item.id}"
                  aria-label="Change status for ${item.id}"
                >
                  ${optionsHtml}
                </select>
              </div>

              <a href="${detailsUrl}" class="btn btn-primary view-details-link">
                View Full Details →
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderEnquiries();

    const listEl = document.getElementById("enquiriesCardsList");
    const statusTabs = document.getElementById("enquiryStatusTabs");
    const occasionSelect = document.getElementById("enquiryEventTypeFilter");
    const searchInput = document.getElementById("enquirySearchInput");
    const resetBtn = document.getElementById("resetEnquiryFiltersBtn");

    if (listEl) {
      listEl.addEventListener("change", (event) => {
        const select = event.target.closest(".quick-status-select");
        if (!select) return;

        const enquiryId = select.dataset.enquiryId;
        const nextStatus = select.value;
        if (!enquiryId) return;

        saveStatus(enquiryId, nextStatus);
        renderEnquiries();
      });
    }

    if (statusTabs) {
      statusTabs.addEventListener("click", (event) => {
        const tab = event.target.closest(".toolbar-tab");
        if (!tab) return;

        activeStatusFilter = tab.dataset.status || "all";
        statusTabs
          .querySelectorAll(".toolbar-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderEnquiries();
      });
    }

    if (occasionSelect) {
      occasionSelect.addEventListener("change", (event) => {
        activeOccasionFilter = event.target.value;
        renderEnquiries();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderEnquiries();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeStatusFilter = "all";
        activeOccasionFilter = "all";
        searchQuery = "";
        if (occasionSelect) occasionSelect.value = "all";
        if (searchInput) searchInput.value = "";
        if (statusTabs) {
          statusTabs
            .querySelectorAll(".toolbar-tab")
            .forEach((t) =>
              t.classList.toggle("active", t.dataset.status === "all")
            );
        }
        renderEnquiries();
      });
    }
  });
})();