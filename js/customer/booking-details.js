/* =========================================
   YAAVUM - CUSTOMER BOOKING DETAILS
   Demo data is used until the backend API is connected.
========================================= */

const BOOKING_API_BASE = ""; // Example: "https://api.yourdomain.com"
const DEMO_BOOKING = {
  id: "YV-2026-00125",
  customerId: "demo-customer-001",
  title: "Wedding Celebration",
  status: "confirmed",
  createdAt: "2026-12-10T10:30:00",
  vendor: {
    id: "vendor-001",
    name: "Sri Lakshmi Events",
    category: "Wedding Decoration & Event Services",
    location: "Chennai, Tamil Nadu",
    phone: "+91 98765 43210",
    email: "contact@example.com",
    verified: true,
    profileUrl: ""
  },
  service: "Wedding Decoration",
  package: "Traditional Premium Package",
  eventDate: "2027-02-14",
  eventTime: "6:00 PM – 10:00 PM",
  eventLocation: "Chennai, Tamil Nadu",
  notes: "Traditional flower decoration requested. Please coordinate with the family before the event.",
  agreedTerms: "Setup access from 2:00 PM. Final decoration details to be confirmed with the vendor.",
  price: 85000,
  deposit: 25000,
  currency: "INR",
  payment: {
    exists: true,
    status: "partially paid",
    paidAmount: 25000
  },
  timeline: [
    { title: "Booking requested", description: "Your booking request was submitted.", date: "2026-12-10T10:30:00", status: "complete" },
    { title: "Vendor confirmed", description: "The vendor accepted your booking.", date: "2026-12-11T14:15:00", status: "complete" },
    { title: "Event preparation", description: "Coordinate the final service requirements with your vendor.", date: "", status: "current" }
  ],
  policy: {
    canChange: true,
    canCancel: true,
    changeText: "Changes require vendor approval.",
    cancellationText: "Cancellation requests are reviewed according to the agreed terms."
  }
};

let currentBooking = null;
let activeRequestType = "change";

const $ = (selector) => document.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatDate(value, options = { day: "2-digit", month: "short", year: "numeric" }) {
  if (!value) return "Not specified";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", options).format(date);
}

function formatCurrency(value, currency = "INR") {
  if (value === null || value === undefined || value === "") return "Not recorded";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(Number(value));
}

function showMessage(message, type = "success") {
  const box = $("#pageMessage");
  box.textContent = message;
  box.className = `page-message${type === "error" ? " error" : ""}`;
  box.hidden = false;
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getBookingIdFromURL() {
  const parts = window.location.pathname.split("/").filter(Boolean);
  const routeIndex = parts.indexOf("bookings");
  if (routeIndex >= 0 && parts[routeIndex + 1]) {
    return decodeURIComponent(parts[routeIndex + 1]);
  }
  return new URLSearchParams(window.location.search).get("bookingId") || DEMO_BOOKING.id;
}

/*
  IMPORTANT:
  This client-side customer check is only a UI guard.
  The backend must authenticate the session and verify booking ownership
  on every GET/POST request. Never rely on localStorage for authorization.
*/
async function fetchBooking(bookingId) {
  if (BOOKING_API_BASE) {
    const response = await fetch(`${BOOKING_API_BASE}/customer/bookings/${encodeURIComponent(bookingId)}`, {
      method: "GET",
      credentials: "include",
      headers: { "Accept": "application/json" }
    });

    if (response.status === 401) {
      window.location.href = "../../pages/authentication/login.html";
      throw new Error("Please log in to view this booking.");
    }
    if (response.status === 403 || response.status === 404) {
      throw new Error("This booking could not be found or you do not have permission to view it.");
    }
    if (!response.ok) throw new Error("Unable to load booking details. Please try again.");
    return response.json();
  }

  // Front-end preview mode. Replace with the authenticated API before launch.
  const demoCustomerId = localStorage.getItem("yaavumDemoCustomerId") || DEMO_BOOKING.customerId;
  if (DEMO_BOOKING.customerId !== demoCustomerId || bookingId !== DEMO_BOOKING.id) {
    throw new Error("This demo booking is unavailable. Connect the booking details API to load real bookings.");
  }
  return DEMO_BOOKING;
}

function renderBooking(booking) {
  currentBooking = booking;
  const vendor = booking.vendor || {};
  const payment = booking.payment || {};
  const currency = booking.currency || "INR";

  $("#bookingReference").textContent = booking.reference || booking.id || "—";
  $("#bookingTitle").textContent = booking.title || "Event booking";
  $("#createdDate").textContent = `Booking date: ${formatDate(booking.createdAt)}`;

  const status = String(booking.status || "pending").replace(/[_-]/g, " ");
  const statusBadge = $("#statusBadge");
  statusBadge.textContent = status;
  statusBadge.className = `status-badge status-${status.toLowerCase().replace(/\s+/g, "-")}`;

  $("#vendorName").textContent = vendor.name || "Vendor details unavailable";
  $("#vendorCategory").textContent = vendor.category || "Service provider";
  $("#vendorLocation").textContent = vendor.location || "Location not provided";
  $("#vendorInitials").textContent = (vendor.name || "V").trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  $("#vendorPhone").textContent = vendor.phone || "Not provided";
  $("#vendorEmail").textContent = vendor.email || "Not provided";
  $("#vendorVerified").hidden = !vendor.verified;

  const contactButton = $("#contactVendorButton");
  if (vendor.phone) {
    contactButton.href = `tel:${String(vendor.phone).replace(/[^\d+]/g, "")}`;
    contactButton.textContent = "Call Vendor";
  } else if (vendor.email) {
    contactButton.href = `mailto:${vendor.email}`;
    contactButton.textContent = "Email Vendor";
  } else {
    contactButton.href = "../../pages/public/contact.html";
    contactButton.textContent = "Contact Support";
  }
  if (vendor.profileUrl) {
    $("#vendorProfileButton").href = vendor.profileUrl;
    $("#vendorProfileButton").hidden = false;
  }

  $("#serviceName").textContent = booking.service || "Not specified";
  $("#packageName").textContent = booking.package || "Not specified";
  $("#eventDate").textContent = formatDate(booking.eventDate);
  $("#eventTime").textContent = booking.eventTime || "Not specified";
  $("#eventLocation").textContent = booking.eventLocation || "Not specified";
  $("#customerNotes").textContent = booking.notes || "No additional notes.";
  $("#agreedTerms").textContent = booking.agreedTerms || "Terms not recorded.";

  const paymentPanel = $("#paymentPanel");
  if (payment.exists) {
    const total = Number(booking.price || 0);
    const deposit = Number(booking.deposit || 0);
    const paid = Number(payment.paidAmount || 0);
    $("#currencySymbol").textContent = currency === "INR" ? "₹" : currency;
    $("#agreedPrice").textContent = new Intl.NumberFormat("en-IN").format(total);
    $("#depositAmount").textContent = formatCurrency(deposit, currency);
    $("#balanceAmount").textContent = formatCurrency(Math.max(total - paid, 0), currency);
    $("#paymentStatus").textContent = payment.status || "Recorded";
    $("#paymentStatus").className = `payment-badge ${String(payment.status).toLowerCase().includes("paid") ? "paid" : ""}`;
    $("#paymentNote").textContent = `Amount received: ${formatCurrency(paid, currency)}.`;
  } else {
    paymentPanel.hidden = true;
  }

  renderTimeline(booking.timeline || []);
  renderNextSteps(booking);
  $("#requestChangeButton").disabled = booking.policy?.canChange === false;
  $("#requestCancelButton").disabled = booking.policy?.canCancel === false;
  if ($("#requestChangeButton").disabled) $("#requestChangeButton").title = "Change requests are not available for this booking.";
  if ($("#requestCancelButton").disabled) $("#requestCancelButton").title = "Cancellation requests are not available for this booking.";
}

function renderTimeline(items) {
  const timeline = $("#bookingTimeline");
  if (!items.length) {
    timeline.innerHTML = '<p class="timeline-empty">No status history is available yet.</p>';
    return;
  }

  timeline.innerHTML = items.map((item) => {
    const state = item.status || "pending";
    const marker = state === "complete" ? "✓" : state === "current" ? "•" : "";
    return `
      <article class="timeline-item ${state === "complete" ? "is-complete" : state === "current" ? "is-current" : ""}">
        <span class="timeline-marker" aria-hidden="true">${marker}</span>
        <div class="timeline-content">
          <h3>${escapeHTML(item.title || "Booking update")}</h3>
          <p>${escapeHTML(item.description || "")}</p>
          ${item.date ? `<time>${escapeHTML(formatDate(item.date, { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }))}</time>` : ""}
        </div>
      </article>`;
  }).join("");
}

function renderNextSteps(booking) {
  const status = String(booking.status || "").toLowerCase();
  let message = "Contact your vendor if you need to confirm any event arrangements.";
  if (status.includes("pending")) message = "Your request is awaiting vendor confirmation. You can contact the vendor if you need an update.";
  if (status.includes("confirmed")) message = "Your booking is confirmed. Coordinate final requirements and arrival or setup details with your vendor before the event.";
  if (status.includes("completed")) message = "This booking is marked as completed. You can contact YAAVUM Support if you need help with the booking record.";
  if (status.includes("cancel")) message = "This booking is cancelled. Review the agreed cancellation terms or contact support if you have questions.";
  $("#nextStepsText").textContent = message;
}

function openRequestDialog(type) {
  activeRequestType = type;
  const isCancel = type === "cancel";
  $("#dialogEyebrow").textContent = isCancel ? "CANCELLATION REQUEST" : "CHANGE REQUEST";
  $("#dialogTitle").textContent = isCancel ? "Request cancellation" : "Request a change";
  $("#dialogDescription").textContent = isCancel
    ? "Please explain why you would like to cancel this booking."
    : "Describe the details you would like the vendor to change.";
  $("#requestReason").value = "";
  $("#submitRequestButton").textContent = isCancel ? "Send Cancellation Request" : "Send Change Request";
  $("#requestDialog").showModal();
}

async function submitBookingRequest(message) {
  const payload = {
    bookingId: currentBooking.id,
    type: activeRequestType,
    message
  };

  if (BOOKING_API_BASE) {
    const response = await fetch(`${BOOKING_API_BASE}/customer/bookings/${encodeURIComponent(currentBooking.id)}/requests`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    });
    if (response.status === 401) {
      window.location.href = "../../pages/authentication/login.html";
      return;
    }
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || "Your request could not be submitted. Please try again.");
    }
    return response.json();
  }

  // Demo mode only: show the intended action without pretending it was sent to a vendor.
  console.info("Demo booking request (not sent to a server):", payload);
  throw new Error("Request workflow is not connected yet. Connect the booking request API to submit this request.");
}

function downloadBookingSummary() {
  if (!currentBooking) return;
  window.print();
}

function setupNavigation() {
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
  }

  const year = $("#currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Connect these buttons to your existing language-switcher implementation if present.
  ["languageToggle", "mobileLanguageToggle"].forEach((id) => {
    const button = document.getElementById(id);
    if (button) button.addEventListener("click", () => {
      if (typeof window.toggleLanguage === "function") window.toggleLanguage();
      else showMessage("Connect this button to your existing YAAVUM language switcher.");
    });
  });
}

function setupActions() {
  $("#requestChangeButton").addEventListener("click", () => openRequestDialog("change"));
  $("#requestCancelButton").addEventListener("click", () => openRequestDialog("cancel"));
  $("#downloadSummaryButton").addEventListener("click", downloadBookingSummary);

  const dialog = $("#requestDialog");
  $("#closeRequestDialog").addEventListener("click", () => dialog.close());
  $("#cancelDialogButton").addEventListener("click", () => dialog.close());

  $("#bookingRequestForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = $("#requestReason").value.trim();
    if (!message) {
      $("#requestReason").focus();
      return;
    }

    const submitButton = $("#submitRequestButton");
    submitButton.disabled = true;
    submitButton.textContent = "Submitting…";
    try {
      await submitBookingRequest(message);
      dialog.close();
      showMessage("Your request has been submitted successfully.");
    } catch (error) {
      dialog.close();
      showMessage(error.message, "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = activeRequestType === "cancel" ? "Send Cancellation Request" : "Send Change Request";
    }
  });
}

async function initBookingDetails() {
  setupNavigation();
  setupActions();

  try {
    const bookingId = getBookingIdFromURL();
    const booking = await fetchBooking(bookingId);
    renderBooking(booking);
  } catch (error) {
    showMessage(error.message || "Unable to load this booking.", "error");
    $("#bookingReference").textContent = "Unavailable";
    $("#bookingTitle").textContent = "Booking details could not be loaded";
    $("#bookingTimeline").innerHTML = '<p class="timeline-empty">Booking history is unavailable.</p>';
    $("#requestChangeButton").disabled = true;
    $("#requestCancelButton").disabled = true;
    $("#downloadSummaryButton").disabled = true;
  }
}

document.addEventListener("DOMContentLoaded", initBookingDetails);
