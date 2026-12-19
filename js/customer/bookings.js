/* =========================================
   YAAVUM - MY BOOKINGS
   Demo records are local sample data. Replace
   with authenticated API data during integration.
========================================= */

(() => {
  "use strict";

  const bookings = [
    {
      id: "YAV-BK-2026-0142",
      vendor: "Sri Lakshmi Wedding Decorators",
      vendorId: "vendor-001",
      service: "Wedding Decoration",
      event: "Wedding",
      date: "2027-02-14",
      status: "confirmed",
      updated: "18 Dec 2026",
      amount: 45000,
      amountVerified: false,
      phone: "",
    },
    {
      id: "YAV-BK-2026-0138",
      vendor: "Anbu Catering Services",
      vendorId: "vendor-002",
      service: "Catering",
      event: "Engagement",
      date: "2027-01-20",
      status: "pending",
      updated: "17 Dec 2026",
      amount: null,
      amountVerified: false,
      phone: "",
    },
    {
      id: "YAV-BK-2026-0104",
      vendor: "Moments Photography",
      vendorId: "vendor-003",
      service: "Photography & Videography",
      event: "Birthday Celebration",
      date: "2026-11-28",
      status: "completed",
      updated: "30 Nov 2026",
      amount: 18000,
      amountVerified: true,
      phone: "",
    },
    {
      id: "YAV-BK-2026-0091",
      vendor: "Royal Flower & Events",
      vendorId: "vendor-004",
      service: "Floral Decoration",
      event: "Housewarming",
      date: "2026-10-10",
      status: "cancelled",
      updated: "02 Oct 2026",
      amount: null,
      amountVerified: false,
      phone: "",
    },
    {
      id: "YAV-BK-2026-0146",
      vendor: "Classic Bridal Makeup",
      vendorId: "vendor-005",
      service: "Bridal Makeup",
      event: "Wedding",
      date: "2027-03-08",
      status: "confirmed",
      updated: "18 Dec 2026",
      amount: null,
      amountVerified: false,
      phone: "",
    },
    {
      id: "YAV-BK-2026-0120",
      vendor: "Green Leaf Event Rentals",
      vendorId: "vendor-006",
      service: "Event Rental",
      event: "Family Function",
      date: "2027-01-05",
      status: "pending",
      updated: "15 Dec 2026",
      amount: null,
      amountVerified: false,
      phone: "",
    },
  ];

  const pageSize = 4;
  let activeFilter = "all";
  let currentPage = 1;
  let searchTerm = "";

  const list = document.getElementById("bookingList");
  const empty = document.getElementById("bookingEmpty");
  const pagination = document.getElementById("pagination");
  const searchInput = document.getElementById("bookingSearch");

  const formatDate = (value) =>
    new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  function getFilteredBookings() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return bookings.filter((booking) => {
      const matchesSearch = [
        booking.id,
        booking.vendor,
        booking.service,
        booking.event,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm);

      let matchesFilter =
        activeFilter === "all" || booking.status === activeFilter;
      if (activeFilter === "upcoming") {
        const eventDate = new Date(`${booking.date}T00:00:00`);
        matchesFilter = booking.status === "confirmed" && eventDate >= today;
      }
      return matchesSearch && matchesFilter;
    });
  }

  function statusLabel(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  function bookingCard(booking) {
    const isConfirmed = booking.status === "confirmed";
    const amountMarkup =
      booking.amountVerified && booking.amount
        ? `<div class="booking-amount">${formatAmount(booking.amount)}<small>Verified amount</small></div>`
        : "";

    const contactMarkup = booking.phone
      ? `<a class="btn btn-outline" href="tel:${booking.phone}">Contact Vendor</a>`
      : `<a class="btn btn-outline" href="../public/vendor-details.html?id=${encodeURIComponent(booking.vendorId)}">Vendor Details</a>`;

    return `
      <article class="booking-card">
        <div class="booking-main">
          <div class="booking-topline">
            <span class="booking-id">${booking.id}</span>
            <span class="booking-status status-${booking.status}">${statusLabel(booking.status)}</span>
          </div>
          <h3 class="booking-title">${booking.service} · ${booking.event}</h3>
          <p class="booking-vendor">Vendor: ${booking.vendor}</p>
          <div class="booking-meta">
            <span>▦ <strong>Event date:</strong> ${formatDate(booking.date)}</span>
            <span>♧ <strong>Service:</strong> ${booking.service}</span>
          </div>
          <span class="booking-type ${isConfirmed ? "confirmed-type" : ""}">
            ${isConfirmed ? "✓ CONFIRMED BOOKING" : booking.status === "pending" ? "◷ BOOKING REQUEST · AWAITING VENDOR" : statusLabel(booking.status).toUpperCase() + " BOOKING"}
          </span>
          <p class="booking-update">Last updated: ${booking.updated}</p>
        </div>
        <div class="booking-actions">
          ${amountMarkup}
          <a class="btn btn-primary" href="booking-details.html?id=${encodeURIComponent(booking.id)}">View Details</a>
          ${contactMarkup}
        </div>
      </article>
    `;
  }

  function render() {
    const filtered = getFilteredBookings();
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    list.innerHTML = visible.map(bookingCard).join("");
    empty.hidden = filtered.length !== 0;
    list.hidden = filtered.length === 0;
    pagination.hidden = filtered.length === 0;

    document.getElementById("pageInfo").textContent =
      `Page ${currentPage} of ${totalPages}`;
    document.getElementById("previousPage").disabled = currentPage === 1;
    document.getElementById("nextPage").disabled = currentPage === totalPages;

    document.getElementById("emptyTitle").textContent = searchTerm
      ? "No matching bookings"
      : "No bookings in this section";
    document.getElementById("emptyDescription").textContent = searchTerm
      ? "Try another booking ID, vendor name or service."
      : "Explore vendors and send an enquiry to get started. An enquiry is not a confirmed booking.";

    document.querySelectorAll(".booking-tab").forEach((tab) => {
      const selected = tab.dataset.filter === activeFilter;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }

  function updateSummary() {
    document.getElementById("totalCount").textContent = bookings.length;
    document.getElementById("allTabCount").textContent = bookings.length;
    document.getElementById("pendingCount").textContent = bookings.filter(
      (item) => item.status === "pending",
    ).length;
    document.getElementById("confirmedCount").textContent = bookings.filter(
      (item) => item.status === "confirmed",
    ).length;
    document.getElementById("completedCount").textContent = bookings.filter(
      (item) => item.status === "completed",
    ).length;
  }

  document.querySelectorAll(".booking-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.filter;
      currentPage = 1;
      render();
    });
  });

  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    currentPage = 1;
    render();
  });

  document.getElementById("previousPage").addEventListener("click", () => {
    if (currentPage > 1) currentPage -= 1;
    render();
  });

  document.getElementById("nextPage").addEventListener("click", () => {
    const totalPages = Math.ceil(getFilteredBookings().length / pageSize);
    if (currentPage < totalPages) currentPage += 1;
    render();
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Language buttons are wired to the site's existing language system, if present.
  ["languageToggle", "mobileLanguageToggle"].forEach((id) => {
    const button = document.getElementById(id);
    if (button)
      button.addEventListener("click", () => {
        if (typeof window.toggleLanguage === "function")
          window.toggleLanguage();
        else document.dispatchEvent(new CustomEvent("yaavum:language-toggle"));
      });
  });

  updateSummary();
  render();
})();
