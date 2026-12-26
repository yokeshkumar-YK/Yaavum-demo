/* =========================================================
   YAAVUM — CUSTOMER BOOKING MANAGEMENT
   Single JS File for:
   1. My Bookings
   2. Booking Details

   Shared Data | Search | Filters | Pagination
   Vendor Details | Payment | Timeline
   Change Request | Cancellation | Print
========================================================= */

(() => {
  "use strict";

  /* =====================================================
       CONFIGURATION
    ===================================================== */

  const API_BASE = "";
  // Example: "https://api.yaavum.in"

  const DEMO_KEY = "yaavumCustomerBookings";

  const LOGIN_URL = "../../authentication/login.html";

  const $ = (id) => document.getElementById(id);

  const qs = (selector) => document.querySelector(selector);

  /* =====================================================
       SHARED BOOKING DATABASE
       Both pages use these same records.
    ===================================================== */

  const DEMO_BOOKINGS = [
    {
      id: "YAV-BK-2026-0142",
      customerId: "demo-customer-001",

      title: "Wedding Celebration",

      status: "confirmed",

      createdAt: "2026-12-10T10:30:00",

      updated: "18 Dec 2026",

      vendor: {
        id: "vendor-001",
        name: "Sri Lakshmi Wedding Decorators",
        category: "Wedding Decoration & Event Services",
        location: "Chennai, Tamil Nadu",
        phone: "+91 98765 43210",
        email: "contact@example.com",
        verified: true,
        profileUrl: "",
      },

      service: "Wedding Decoration",

      event: "Wedding",

      package: "Traditional Premium Package",

      eventDate: "2027-02-14",

      eventTime: "6:00 PM – 10:00 PM",

      eventLocation: "Chennai, Tamil Nadu",

      notes:
        "Traditional flower decoration requested. Please coordinate with the family before the event.",

      agreedTerms:
        "Setup access from 2:00 PM. Final decoration details to be confirmed with the vendor.",

      price: 45000,

      deposit: 25000,

      currency: "INR",

      payment: {
        exists: true,
        status: "Partially Paid",
        paidAmount: 25000,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Your booking request was submitted.",
          date: "2026-12-10T10:30:00",
          status: "complete",
        },

        {
          title: "Vendor confirmed",
          description: "The vendor accepted your booking.",
          date: "2026-12-11T14:15:00",
          status: "complete",
        },

        {
          title: "Event preparation",
          description:
            "Coordinate the final service requirements with your vendor.",
          date: "",
          status: "current",
        },
      ],

      policy: {
        canChange: true,
        canCancel: true,
        changeText: "Changes require vendor approval.",
        cancellationText:
          "Cancellation requests are reviewed according to the agreed terms.",
      },
    },

    {
      id: "YAV-BK-2026-0138",
      customerId: "demo-customer-001",

      title: "Engagement Celebration",
      status: "pending",

      createdAt: "2026-12-08T11:00:00",
      updated: "17 Dec 2026",

      vendor: {
        id: "vendor-002",
        name: "Anbu Catering Services",
        category: "Catering Services",
        location: "Chennai, Tamil Nadu",
        phone: "",
        email: "anbu@example.com",
        verified: true,
        profileUrl: "",
      },

      service: "Catering",
      event: "Engagement",
      package: "Premium Catering Package",

      eventDate: "2027-01-20",
      eventTime: "11:00 AM – 3:00 PM",
      eventLocation: "Chennai, Tamil Nadu",

      notes: "Vegetarian menu requested.",
      agreedTerms: "Menu confirmation pending.",

      price: 0,
      deposit: 0,
      currency: "INR",

      payment: {
        exists: false,
        status: "Not Paid",
        paidAmount: 0,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Your catering enquiry was submitted.",
          date: "2026-12-08T11:00:00",
          status: "complete",
        },
        {
          title: "Vendor confirmation",
          description: "Waiting for vendor confirmation.",
          date: "",
          status: "current",
        },
      ],

      policy: {
        canChange: true,
        canCancel: true,
      },
    },

    {
      id: "YAV-BK-2026-0104",
      customerId: "demo-customer-001",

      title: "Birthday Celebration",
      status: "completed",

      createdAt: "2026-10-15T10:00:00",
      updated: "30 Nov 2026",

      vendor: {
        id: "vendor-003",
        name: "Moments Photography",
        category: "Photography & Videography",
        location: "Chennai, Tamil Nadu",
        phone: "",
        email: "moments@example.com",
        verified: true,
        profileUrl: "",
      },

      service: "Photography & Videography",
      event: "Birthday Celebration",
      package: "Premium Photography Package",

      eventDate: "2026-11-28",
      eventTime: "5:00 PM – 9:00 PM",
      eventLocation: "Chennai, Tamil Nadu",

      notes: "Birthday photography.",
      agreedTerms: "Photography service completed.",

      price: 18000,
      deposit: 18000,
      currency: "INR",

      payment: {
        exists: true,
        status: "Paid",
        paidAmount: 18000,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Booking submitted.",
          date: "2026-10-15T10:00:00",
          status: "complete",
        },
        {
          title: "Vendor confirmed",
          description: "Vendor accepted.",
          date: "2026-10-16T10:00:00",
          status: "complete",
        },
        {
          title: "Service completed",
          description: "Photography service completed successfully.",
          date: "2026-11-28T21:00:00",
          status: "complete",
        },
      ],

      policy: {
        canChange: false,
        canCancel: false,
      },
    },

    {
      id: "YAV-BK-2026-0091",
      customerId: "demo-customer-001",

      title: "Housewarming Celebration",
      status: "cancelled",

      createdAt: "2026-09-20T10:00:00",
      updated: "02 Oct 2026",

      vendor: {
        id: "vendor-004",
        name: "Royal Flower & Events",
        category: "Floral Decoration",
        location: "Chennai, Tamil Nadu",
        phone: "",
        email: "royal@example.com",
        verified: false,
        profileUrl: "",
      },

      service: "Floral Decoration",
      event: "Housewarming",
      package: "Traditional Floral Package",

      eventDate: "2026-10-10",
      eventTime: "9:00 AM – 1:00 PM",
      eventLocation: "Chennai, Tamil Nadu",

      notes: "",
      agreedTerms: "Booking cancelled.",

      price: 0,
      deposit: 0,
      currency: "INR",

      payment: {
        exists: false,
        status: "Not Paid",
        paidAmount: 0,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Booking submitted.",
          date: "2026-09-20T10:00:00",
          status: "complete",
        },
        {
          title: "Booking cancelled",
          description: "Booking cancellation recorded.",
          date: "2026-10-02T10:00:00",
          status: "complete",
        },
      ],

      policy: {
        canChange: false,
        canCancel: false,
      },
    },

    {
      id: "YAV-BK-2026-0146",
      customerId: "demo-customer-001",

      title: "Wedding Makeup",
      status: "confirmed",

      createdAt: "2026-12-12T10:00:00",
      updated: "18 Dec 2026",

      vendor: {
        id: "vendor-005",
        name: "Classic Bridal Makeup",
        category: "Bridal Makeup",
        location: "Chennai, Tamil Nadu",
        phone: "",
        email: "classic@example.com",
        verified: true,
        profileUrl: "",
      },

      service: "Bridal Makeup",
      event: "Wedding",
      package: "Bridal Premium Package",

      eventDate: "2027-03-08",
      eventTime: "6:00 AM – 10:00 AM",
      eventLocation: "Chennai, Tamil Nadu",

      notes: "Bridal makeup and hair styling.",
      agreedTerms: "Final requirements to be discussed.",

      price: 0,
      deposit: 0,
      currency: "INR",

      payment: {
        exists: false,
        status: "Not Paid",
        paidAmount: 0,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Booking submitted.",
          date: "2026-12-12T10:00:00",
          status: "complete",
        },
        {
          title: "Vendor confirmed",
          description: "Booking confirmed.",
          date: "2026-12-13T10:00:00",
          status: "complete",
        },
      ],

      policy: {
        canChange: true,
        canCancel: true,
      },
    },

    {
      id: "YAV-BK-2026-0120",
      customerId: "demo-customer-001",

      title: "Family Function",
      status: "pending",

      createdAt: "2026-12-05T10:00:00",
      updated: "15 Dec 2026",

      vendor: {
        id: "vendor-006",
        name: "Green Leaf Event Rentals",
        category: "Event Rental Services",
        location: "Chennai, Tamil Nadu",
        phone: "",
        email: "greenleaf@example.com",
        verified: true,
        profileUrl: "",
      },

      service: "Event Rental",
      event: "Family Function",
      package: "Standard Rental Package",

      eventDate: "2027-01-05",
      eventTime: "5:00 PM – 10:00 PM",
      eventLocation: "Chennai, Tamil Nadu",

      notes: "Seating and stage arrangements.",
      agreedTerms: "Vendor confirmation pending.",

      price: 0,
      deposit: 0,
      currency: "INR",

      payment: {
        exists: false,
        status: "Not Paid",
        paidAmount: 0,
      },

      timeline: [
        {
          title: "Booking requested",
          description: "Booking submitted.",
          date: "2026-12-05T10:00:00",
          status: "complete",
        },
        {
          title: "Vendor confirmation",
          description: "Waiting for vendor.",
          date: "",
          status: "current",
        },
      ],

      policy: {
        canChange: true,
        canCancel: true,
      },
    },
  ];

  /* =====================================================
       SHARED STATE
    ===================================================== */

  let bookings = [];
  let currentBooking = null;

  let activeFilter = "all";
  let currentPage = 1;
  let searchTerm = "";

  let activeRequestType = "change";

  const PAGE_SIZE = 4;

  /* =====================================================
       HELPERS
    ===================================================== */

  function escapeHTML(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[character],
    );
  }

  function formatDate(
    value,
    options = {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  ) {
    if (!value) return "Not specified";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("en-IN", options).format(date);
  }

  function formatCurrency(value, currency = "INR") {
    if (value === null || value === undefined || value === "") {
      return "Not recorded";
    }

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(value));
  }

  function showMessage(message, type = "success") {
    const box = $("pageMessage");

    if (!box) {
      console[type === "error" ? "error" : "log"](message);
      return;
    }

    box.textContent = message;

    box.className = `page-message${type === "error" ? " error" : ""}`;

    box.hidden = false;

    box.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }

  function getBookingIdFromURL() {
    const params = new URLSearchParams(window.location.search);

    const pathParts = window.location.pathname.split("/").filter(Boolean);

    const routeIndex = pathParts.indexOf("bookings");

    if (routeIndex >= 0 && pathParts[routeIndex + 1]) {
      return decodeURIComponent(pathParts[routeIndex + 1]);
    }

    return params.get("id") || params.get("bookingId") || DEMO_BOOKINGS[0].id;
  }

  /* =====================================================
       DATA STORAGE
    ===================================================== */

  function loadDemoBookings() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_KEY) || "null");

      if (Array.isArray(saved)) {
        return saved;
      }
    } catch (error) {
      console.warn("Unable to read demo bookings.", error);
    }

    return DEMO_BOOKINGS.map((booking) => ({
      ...booking,
      vendor: { ...booking.vendor },
      payment: { ...booking.payment },
      timeline: booking.timeline.map((item) => ({ ...item })),
      policy: { ...booking.policy },
    }));
  }

  function saveDemoBookings() {
    localStorage.setItem(DEMO_KEY, JSON.stringify(bookings));
  }

  /* =====================================================
       BACKEND API
    ===================================================== */

  async function apiRequest(path, options = {}) {
    const response = await fetch(API_BASE + path, {
      credentials: "include",

      ...options,

      headers: {
        Accept: "application/json",
        ...(options.body
          ? {
              "Content-Type": "application/json",
            }
          : {}),
        ...(options.headers || {}),
      },
    });

    if (response.status === 401) {
      window.location.href = LOGIN_URL;

      throw new Error("Please log in to continue.");
    }

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));

      throw new Error(body.message || `Request failed (${response.status})`);
    }

    return response.status === 204 ? null : response.json();
  }

  async function loadBookings() {
    if (!API_BASE) {
      bookings = loadDemoBookings();
      return;
    }

    const result = await apiRequest("/customer/bookings");

    bookings = Array.isArray(result) ? result : result.bookings || [];
  }

  /* =====================================================
       PAGE DETECTION
    ===================================================== */

  function isDetailsPage() {
    return Boolean($("bookingReference") || $("bookingTimeline"));
  }

  function isBookingsPage() {
    return Boolean($("bookingList") || $("bookingSearch"));
  }

  /* =====================================================
       MY BOOKINGS — FILTERING
    ===================================================== */

  function getFilteredBookings() {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return bookings.filter((booking) => {
      const matchesSearch = [
        booking.id,
        booking.vendor?.name,
        booking.service,
        booking.event,
        booking.title,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm);

      let matchesFilter =
        activeFilter === "all" || booking.status === activeFilter;

      if (activeFilter === "upcoming") {
        const eventDate = new Date(`${booking.eventDate}T00:00:00`);

        matchesFilter = booking.status === "confirmed" && eventDate >= today;
      }

      return matchesSearch && matchesFilter;
    });
  }

  function statusLabel(status) {
    return (
      String(status || "pending")
        .charAt(0)
        .toUpperCase() + String(status || "pending").slice(1)
    );
  }

  /* =====================================================
       MY BOOKINGS — BOOKING CARD
    ===================================================== */

  function bookingCard(booking) {
    const confirmed = booking.status === "confirmed";

    const amountMarkup =
      booking.payment?.exists && booking.price
        ? `
                    <div class="booking-amount">
                        ${formatCurrency(booking.price, booking.currency)}
                        <small>Agreed amount</small>
                    </div>
                `
        : "";

    const vendorId = booking.vendor?.id || "";

    const vendorProfileUrl = vendorId
      ? `../public/vendor-details.html?id=${encodeURIComponent(vendorId)}`
      : "../public/vendors.html";

    const contactMarkup = `
  <a class="btn btn-outline"
     href="${vendorProfileUrl}">
     View Vendor
  </a>
`;

    return `

            <article class="booking-card">

                <div class="booking-main">

                    <div class="booking-topline">

                        <span class="booking-id">
                            ${escapeHTML(booking.id)}
                        </span>

                        <span class="booking-status status-${escapeHTML(booking.status)}">
                            ${escapeHTML(statusLabel(booking.status))}
                        </span>

                    </div>

                    <h3 class="booking-title">
                        ${escapeHTML(booking.service)} ·
                        ${escapeHTML(booking.event)}
                    </h3>

                    <p class="booking-vendor">
                        Vendor: ${escapeHTML(booking.vendor?.name)}
                    </p>

                    <div class="booking-meta">

                        <span>
                            ▦ <strong>Event date:</strong>
                            ${formatDate(booking.eventDate)}
                        </span>

                        <span>
                            ♧ <strong>Service:</strong>
                            ${escapeHTML(booking.service)}
                        </span>

                    </div>

                    <span class="booking-type ${confirmed ? "confirmed-type" : ""}">

                        ${
                          confirmed
                            ? "✓ CONFIRMED BOOKING"
                            : booking.status === "pending"
                              ? "◷ BOOKING REQUEST · AWAITING VENDOR"
                              : statusLabel(booking.status).toUpperCase() +
                                " BOOKING"
                        }

                    </span>

                    <p class="booking-update">
                        Last updated: ${escapeHTML(booking.updated || "—")}
                    </p>

                </div>

                <div class="booking-actions">

                    ${amountMarkup}

                    <a class="btn btn-primary"
                       href="booking-details.html?id=${encodeURIComponent(booking.id)}">

                        View Details

                    </a>

                    ${contactMarkup}

                </div>

            </article>

        `;
  }

  /* =====================================================
       MY BOOKINGS — SUMMARY COUNTS
    ===================================================== */

  function updateSummary() {
    const count = (status) =>
      bookings.filter((item) => item.status === status).length;

    const total = $("totalCount");
    const all = $("allTabCount");
    const pending = $("pendingCount");
    const confirmed = $("confirmedCount");
    const completed = $("completedCount");

    if (total) total.textContent = bookings.length;

    if (all) all.textContent = bookings.length;

    if (pending) pending.textContent = count("pending");

    if (confirmed) confirmed.textContent = count("confirmed");

    if (completed) completed.textContent = count("completed");
  }

  /* =====================================================
       MY BOOKINGS — RENDER
    ===================================================== */

  function renderMyBookings() {
    const list = $("bookingList");

    if (!list) return;

    const empty = $("bookingEmpty");
    const pagination = $("pagination");

    const filtered = getFilteredBookings();

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

    currentPage = Math.min(currentPage, totalPages);

    const start = (currentPage - 1) * PAGE_SIZE;

    const visible = filtered.slice(start, start + PAGE_SIZE);

    list.innerHTML = visible.map(bookingCard).join("");

    if (empty) {
      empty.hidden = filtered.length !== 0;
    }

    list.hidden = filtered.length === 0;

    if (pagination) {
      pagination.hidden = filtered.length === 0;
    }

    const pageInfo = $("pageInfo");

    if (pageInfo) {
      pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }

    const previous = $("previousPage");
    const next = $("nextPage");

    if (previous) previous.disabled = currentPage === 1;

    if (next) next.disabled = currentPage === totalPages;

    const emptyTitle = $("emptyTitle");

    if (emptyTitle) {
      emptyTitle.textContent = searchTerm
        ? "No matching bookings"
        : "No bookings in this section";
    }

    const emptyDescription = $("emptyDescription");

    if (emptyDescription) {
      emptyDescription.textContent = searchTerm
        ? "Try another booking ID, vendor name or service."
        : "Explore vendors and send an enquiry to get started.";
    }

    document.querySelectorAll(".booking-tab").forEach((tab) => {
      const selected = tab.dataset.filter === activeFilter;

      tab.classList.toggle("active", selected);

      tab.setAttribute("aria-selected", String(selected));
    });
  }

  /* =====================================================
       MY BOOKINGS — EVENTS
    ===================================================== */

  function setupMyBookings() {
    const searchInput = $("bookingSearch");

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchTerm = event.target.value.trim().toLowerCase();

        currentPage = 1;

        renderMyBookings();
      });
    }

    document.querySelectorAll(".booking-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeFilter = tab.dataset.filter;

        currentPage = 1;

        renderMyBookings();
      });
    });

    if ($("previousPage")) {
      $("previousPage").addEventListener("click", () => {
        if (currentPage > 1) currentPage--;

        renderMyBookings();
      });
    }

    if ($("nextPage")) {
      $("nextPage").addEventListener("click", () => {
        const totalPages = Math.ceil(getFilteredBookings().length / PAGE_SIZE);

        if (currentPage < totalPages) currentPage++;

        renderMyBookings();
      });
    }

    updateSummary();

    renderMyBookings();
  }

  /* =====================================================
       BOOKING DETAILS — LOAD SELECTED RECORD
    ===================================================== */

  async function loadSelectedBooking() {
    const bookingId = getBookingIdFromURL();

    if (API_BASE) {
      currentBooking = await apiRequest(
        `/customer/bookings/${encodeURIComponent(bookingId)}`,
      );
    } else {
      currentBooking = bookings.find((booking) => booking.id === bookingId);
    }

    if (!currentBooking) {
      throw new Error("This booking could not be found.");
    }

    renderBookingDetails(currentBooking);
  }

  /* =====================================================
       BOOKING DETAILS — RENDER
    ===================================================== */

  function renderBookingDetails(booking) {
    const vendor = booking.vendor || {};
    const payment = booking.payment || {};
    const currency = booking.currency || "INR";

    if ($("bookingReference")) {
      $("bookingReference").textContent =
        booking.reference || booking.id || "—";
    }

    if ($("bookingTitle")) {
      $("bookingTitle").textContent = booking.title || "Event booking";
    }

    if ($("createdDate")) {
      $("createdDate").textContent =
        `Booking date: ${formatDate(booking.createdAt)}`;
    }

    /* Status */

    const status = String(booking.status || "pending").replace(/[_-]/g, " ");

    const statusBadge = $("statusBadge");

    if (statusBadge) {
      statusBadge.textContent = status;

      statusBadge.className = `status-badge status-${status.toLowerCase().replace(/\s+/g, "-")}`;
    }

    /* Vendor */

    const vendorFields = {
      vendorName: vendor.name || "Vendor details unavailable",

      vendorCategory: vendor.category || "Service provider",

      vendorLocation: vendor.location || "Location not provided",

      vendorPhone: vendor.phone || "Not provided",

      vendorEmail: vendor.email || "Not provided",
    };

    Object.entries(vendorFields).forEach(([id, value]) => {
      if ($(id)) $(id).textContent = value;
    });

    if ($("vendorInitials")) {
      $("vendorInitials").textContent = (vendor.name || "V")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
    }

    if ($("vendorVerified")) {
      $("vendorVerified").hidden = !vendor.verified;
    }

    /* Vendor contact */

    const contactButton = $("contactVendorButton");

    if (contactButton) {
      if (vendor.phone) {
        contactButton.href = `tel:${String(vendor.phone).replace(/[^\d+]/g, "")}`;

        contactButton.textContent = "Call Vendor";
      } else if (vendor.email) {
        contactButton.href = `mailto:${vendor.email}`;

        contactButton.textContent = "Email Vendor";
      } else {
        contactButton.href = "../public/contact.html";

        contactButton.textContent = "Contact Support";
      }
    }

    /* Vendor profile */

    const profileButton = $("vendorProfileButton");

    if (profileButton) {
      if (vendor.id) {
        profileButton.href = `../public/vendor-details.html?id=${encodeURIComponent(vendor.id)}`;

        profileButton.hidden = false;

        profileButton.textContent = "View Vendor Profile";
      } else {
        profileButton.hidden = true;
      }
    }

    /* Service details */

    const serviceFields = {
      serviceName: booking.service || "Not specified",

      packageName: booking.package || "Not specified",

      eventDate: formatDate(booking.eventDate),

      eventTime: booking.eventTime || "Not specified",

      eventLocation: booking.eventLocation || "Not specified",

      customerNotes: booking.notes || "No additional notes.",

      agreedTerms: booking.agreedTerms || "Terms not recorded.",
    };

    Object.entries(serviceFields).forEach(([id, value]) => {
      if ($(id)) $(id).textContent = value;
    });

    /* Payment */

    const paymentPanel = $("paymentPanel");

    if (payment.exists) {
      const total = Number(booking.price || 0);

      const deposit = Number(booking.deposit || 0);

      const paid = Number(payment.paidAmount || 0);

      if ($("currencySymbol")) {
        $("currencySymbol").textContent = currency === "INR" ? "₹" : currency;
      }

      if ($("agreedPrice")) {
        $("agreedPrice").textContent = new Intl.NumberFormat("en-IN").format(
          total,
        );
      }

      if ($("depositAmount")) {
        $("depositAmount").textContent = formatCurrency(deposit, currency);
      }

      if ($("balanceAmount")) {
        $("balanceAmount").textContent = formatCurrency(
          Math.max(total - paid, 0),
          currency,
        );
      }

      if ($("paymentStatus")) {
        $("paymentStatus").textContent = payment.status || "Recorded";

        $("paymentStatus").className = `payment-badge ${
          String(payment.status).toLowerCase() === "paid" ? "paid" : ""
        }`;
      }

      if ($("paymentNote")) {
        $("paymentNote").textContent =
          `Amount received: ${formatCurrency(paid, currency)}.`;
      }
    } else if (paymentPanel) {
      paymentPanel.hidden = true;
    }

    /* Timeline */

    renderTimeline(booking.timeline || []);

    renderNextSteps(booking);

    /* Booking actions */

    if ($("requestChangeButton")) {
      $("requestChangeButton").disabled = booking.policy?.canChange === false;
    }

    if ($("requestCancelButton")) {
      $("requestCancelButton").disabled = booking.policy?.canCancel === false;
    }
  }

  /* =====================================================
       TIMELINE
    ===================================================== */

  function renderTimeline(items) {
    const timeline = $("bookingTimeline");

    if (!timeline) return;

    if (!items.length) {
      timeline.innerHTML =
        '<p class="timeline-empty">No status history is available yet.</p>';

      return;
    }

    timeline.innerHTML = items
      .map((item) => {
        const state = item.status || "pending";

        const marker =
          state === "complete" ? "✓" : state === "current" ? "•" : "";

        return `

                <article class="timeline-item ${
                  state === "complete"
                    ? "is-complete"
                    : state === "current"
                      ? "is-current"
                      : ""
                }">

                    <span class="timeline-marker" aria-hidden="true">
                        ${marker}
                    </span>

                    <div class="timeline-content">

                        <h3>${escapeHTML(item.title || "Booking update")}</h3>

                        <p>${escapeHTML(item.description || "")}</p>

                        ${
                          item.date
                            ? `<time>${escapeHTML(
                                formatDate(item.date, {
                                  day: "2-digit",
                                  month: "long",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }),
                              )}</time>`
                            : ""
                        }

                    </div>

                </article>

            `;
      })
      .join("");
  }

  /* =====================================================
       NEXT STEPS
    ===================================================== */

  function renderNextSteps(booking) {
    const status = String(booking.status || "").toLowerCase();

    let message =
      "Contact your vendor if you need to confirm event arrangements.";

    if (status.includes("pending")) {
      message = "Your request is awaiting vendor confirmation.";
    } else if (status.includes("confirmed")) {
      message =
        "Your booking is confirmed. Coordinate final requirements with your vendor.";
    } else if (status.includes("completed")) {
      message = "This booking is marked as completed.";
    } else if (status.includes("cancel")) {
      message =
        "This booking is cancelled. Review the agreed cancellation terms.";
    }

    if ($("nextStepsText")) {
      $("nextStepsText").textContent = message;
    }
  }

  /* =====================================================
       CHANGE / CANCEL DIALOG
    ===================================================== */

  function openRequestDialog(type) {
    activeRequestType = type;

    const isCancel = type === "cancel";

    if ($("dialogEyebrow")) {
      $("dialogEyebrow").textContent = isCancel
        ? "CANCELLATION REQUEST"
        : "CHANGE REQUEST";
    }

    if ($("dialogTitle")) {
      $("dialogTitle").textContent = isCancel
        ? "Request cancellation"
        : "Request a change";
    }

    if ($("dialogDescription")) {
      $("dialogDescription").textContent = isCancel
        ? "Please explain why you would like to cancel this booking."
        : "Describe the details you would like the vendor to change.";
    }

    if ($("requestReason")) {
      $("requestReason").value = "";
    }

    if ($("submitRequestButton")) {
      $("submitRequestButton").textContent = isCancel
        ? "Send Cancellation Request"
        : "Send Change Request";
    }

    const dialog = $("requestDialog");

    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  /* =====================================================
       SUBMIT BOOKING REQUEST
    ===================================================== */

  async function submitBookingRequest(message) {
    if (!currentBooking) {
      throw new Error("Booking information is unavailable.");
    }

    const payload = {
      bookingId: currentBooking.id,

      type: activeRequestType,

      message,
    };

    if (API_BASE) {
      return await apiRequest(
        `/customer/bookings/${encodeURIComponent(currentBooking.id)}/requests`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
      );
    }

    /* Demo mode: Save locally, not sent to a vendor */

    currentBooking.requests = currentBooking.requests || [];

    currentBooking.requests.push({
      ...payload,

      createdAt: new Date().toISOString(),

      status: "demo_pending",
    });

    saveDemoBookings();

    throw new Error(
      "Demo mode: Request saved locally only. Connect the booking request API to send it to your vendor.",
    );
  }

  function setupBookingActions() {
    if ($("requestChangeButton")) {
      $("requestChangeButton").addEventListener("click", () =>
        openRequestDialog("change"),
      );
    }

    if ($("requestCancelButton")) {
      $("requestCancelButton").addEventListener("click", () =>
        openRequestDialog("cancel"),
      );
    }

    const dialog = $("requestDialog");

    if ($("closeRequestDialog")) {
      $("closeRequestDialog").addEventListener("click", () => dialog?.close());
    }

    if ($("cancelDialogButton")) {
      $("cancelDialogButton").addEventListener("click", () => dialog?.close());
    }

    const requestForm = $("bookingRequestForm");

    if (requestForm) {
      requestForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const message = $("requestReason")?.value.trim();

        if (!message) {
          $("requestReason")?.focus();

          return;
        }

        const button = $("submitRequestButton");

        if (button) {
          button.disabled = true;
          button.textContent = "Submitting...";
        }

        try {
          await submitBookingRequest(message);

          dialog?.close();

          showMessage("Your request has been submitted successfully.");
        } catch (error) {
          dialog?.close();

          showMessage(error.message, "error");
        } finally {
          if (button) {
            button.disabled = false;

            button.textContent =
              activeRequestType === "cancel"
                ? "Send Cancellation Request"
                : "Send Change Request";
          }
        }
      });
    }

    /* Print */

    if ($("downloadSummaryButton")) {
      $("downloadSummaryButton").addEventListener("click", () =>
        window.print(),
      );
    }
  }

  /* =====================================================
       NAVIGATION
    ===================================================== */

  function setupNavigation() {
    const menuToggle = $("menuToggle");

    const navLinks = $("navLinks");

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation" : "Open navigation",
        );
      });
    }

    if ($("currentYear")) {
      $("currentYear").textContent = new Date().getFullYear();
    }

    ["languageToggle", "mobileLanguageToggle"].forEach((id) => {
      const button = $(id);

      if (button) {
        button.addEventListener("click", () => {
          if (typeof window.toggleLanguage === "function") {
            window.toggleLanguage();
          } else {
            document.dispatchEvent(new CustomEvent("yaavum:language-toggle"));
          }
        });
      }
    });
  }

  /* =====================================================
       INITIALIZATION
    ===================================================== */

  async function init() {
    setupNavigation();

    try {
      await loadBookings();

      if (isDetailsPage()) {
        await loadSelectedBooking();

        setupBookingActions();
      } else if (isBookingsPage()) {
        setupMyBookings();
      }
    } catch (error) {
      console.error("YAAVUM Booking Error:", error);

      showMessage(error.message || "Unable to load bookings.", "error");

      if (isDetailsPage()) {
        if ($("bookingReference")) {
          $("bookingReference").textContent = "Unavailable";
        }

        if ($("bookingTitle")) {
          $("bookingTitle").textContent = "Booking details could not be loaded";
        }

        if ($("requestChangeButton")) {
          $("requestChangeButton").disabled = true;
        }

        if ($("requestCancelButton")) {
          $("requestCancelButton").disabled = true;
        }
      }
    }
  }

  /* =====================================================
       START APPLICATION
    ===================================================== */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
