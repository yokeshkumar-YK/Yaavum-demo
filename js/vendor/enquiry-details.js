(() => {
  const ENQUIRIES = {
    "ENQ-2026-104": {
      id: "ENQ-2026-104",
      status: "New Enquiry",
      submittedDate: "Submitted on 08 Dec 2026",
      title: "Traditional Wedding Photography & Candid Coverage",
      subtitle:
        "Customer enquiry for a two-day wedding celebration in Coimbatore, Tamil Nadu.",
      eventDate: "14 Feb 2027",
      location: "Coimbatore, Tamil Nadu",
      guestCount: "350 – 450 Guests",
      budget: "₹50,000 – ₹75,000",
      customerName: "Priyadharshini Sundaram",
      customerPhone: "+91 98422 41908",
      customerEmail: "priya.sundaram@example.com",
      contactMode: "Phone Call / WhatsApp (Evening)",
      eventType: "Wedding (Muhurtham & Reception)",
      serviceCategory: "Photography & Videography",
      venue: "Sri Lakshmi Mahal, Avinashi Road, Coimbatore",
      timing: "13 Feb (Evening Reception) & 14 Feb (Morning Muhurtham)",
      preferredPackage: "Candid & Traditional Wedding Package",
      vendorName: "Kaveri Frames & Stories",
      vendorSlug: "kaveri-frames",
      requirementsText:
        "Looking for a two-member candid team alongside traditional photography and video coverage for both the evening reception and next-morning Muhurtham. We would also like a 3-minute highlight reel and a printed hardcover album of around 40 sheets. Please share sample full-wedding galleries and availability for the February dates.",
      deliverables: [
        "Candid + Traditional Photography (2 Days)",
        "Full Ceremony Video & 3-Min Highlight Film",
        "40-Sheet Printed Hardcover Wedding Album",
        "Outdoor Couple Portrait Session Before Reception",
      ],
    },

    "ENQ-2026-105": {
      id: "ENQ-2026-105",
      status: "Under Review",
      submittedDate: "Submitted on 06 Dec 2026",
      title: "Traditional Banana-Leaf Wedding Feast & Morning Tiffin",
      subtitle:
        "Customer enquiry for authentic South Indian vegetarian catering in Madurai.",
      eventDate: "28 Jan 2027",
      location: "Madurai, Tamil Nadu",
      guestCount: "500 – 600 Guests",
      budget: "₹2,10,000 – ₹2,60,000",
      customerName: "Senthilnathan R.",
      customerPhone: "+91 94431 78210",
      customerEmail: "senthil.r@example.com",
      contactMode: "Phone Call (10 AM – 6 PM)",
      eventType: "Wedding (Muhurtham Feast)",
      serviceCategory: "Catering & Banquet Feasts",
      venue: "Meenakshi Kalyana Mandapam, KK Nagar, Madurai",
      timing: "28 Jan (6:30 AM Breakfast & 11:30 AM Muhurtham Lunch)",
      preferredPackage: "Traditional Banana Leaf Wedding Menu",
      vendorName: "Annapoorna Traditional Catering",
      vendorSlug: "annapoorna-feasts",
      requirementsText:
        "We need complete vegetarian catering for 250 guests for morning breakfast and around 550 guests across two lunch batches. Menu should include traditional sweets (ashoka halwa & laddu), three poriyals, kootu, sambar, rasam, appalam, and filter coffee counter.",
      deliverables: [
        "Morning Tiffin & Filter Coffee Counter (250 Guests)",
        "Traditional Banana-Leaf Muhurtham Lunch (550 Guests)",
        "Uniformed Dining Hall Serving Staff",
        "Leaf Disposal & Dining Area Cleanup",
      ],
    },

    "ENQ-2026-106": {
      id: "ENQ-2026-106",
      status: "Quote Shared",
      submittedDate: "Submitted on 03 Dec 2026",
      title: "Intimate Engagement Stage & Fresh Floral Backdrop",
      subtitle:
        "Customer enquiry for pastel floral stage decor and entrance arch in Chennai.",
      eventDate: "19 Jan 2027",
      location: "Chennai, Tamil Nadu",
      guestCount: "120 – 150 Guests",
      budget: "₹25,000 – ₹40,000",
      customerName: "Divya Karthikeyan",
      customerPhone: "+91 98409 65321",
      customerEmail: "divya.k@example.com",
      contactMode: "WhatsApp / Email",
      eventType: "Engagement / Nichayathartham",
      serviceCategory: "Stage & Floral Decoration",
      venue: "Bayview Banquet Hall, ECR, Chennai",
      timing: "19 Jan (9:00 AM – 2:00 PM)",
      preferredPackage: "Intimate Stage & Floral Decor",
      vendorName: "Mullai & Marigold Decor Studio",
      vendorSlug: "kaveri-frames",
      requirementsText:
        "Seeking a soft peach, ivory, and jasmine fresh-flower backdrop for a 16-foot indoor stage, plus a traditional brass-lamp welcome arrangement at the hall entrance. Setup needs to be completed by 7:30 AM on the event day.",
      deliverables: [
        "16-ft Fresh Flower Stage Backdrop & Couple Sofa",
        "Entrance Floral Arch & Welcome Name Board",
        "Warm Stage Uplighting",
        "Early Morning Setup Completion by 7:30 AM",
      ],
    },
  };

  const STATUS_CLASS_MAP = {
    "New Enquiry": "status-new",
    "Under Review": "status-review",
    "Quote Shared": "status-quoted",
    Confirmed: "status-confirmed",
    Closed: "status-closed",
  };

  const STORAGE_PREFIX = "yaavum_enquiry_status_";

  function getEnquiryId() {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("enquiry") || "").toUpperCase().trim();
    return ENQUIRIES[id] ? id : "ENQ-2026-104";
  }

  function applyStatusBadge(status) {
    const badge = document.getElementById("enquiryStatusBadge");
    if (!badge) return;

    badge.textContent = status;
    badge.className = "badge status-badge";
    const modifier = STATUS_CLASS_MAP[status] || "status-new";
    badge.classList.add(modifier);
  }

  function renderEnquiry(id) {
    const item = ENQUIRIES[id];
    if (!item) return;

    document.title = `${item.id} – ${item.title} | YAAVUM`;

    const setText = (elId, value) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = value;
    };

    setText("breadcrumbEnquiryId", item.id);
    setText("enquiryRefBadge", `#${item.id}`);
    setText("enquirySubmittedDate", item.submittedDate);
    setText("enquiryTitle", item.title);
    setText("enquirySubtitle", item.subtitle);
    setText("stripEventDate", item.eventDate);
    setText("stripLocation", item.location);
    setText("stripGuestCount", item.guestCount);
    setText("stripBudget", item.budget);

    setText("customerName", item.customerName);
    setText("customerPhone", item.customerPhone);
    setText("customerEmail", item.customerEmail);
    setText("customerContactMode", item.contactMode);

    setText("specEventType", item.eventType);
    setText("specServiceCategory", item.serviceCategory);
    setText("specVenue", item.venue);
    setText("specTiming", item.timing);
    setText("specPackage", item.preferredPackage);
    setText("customerRequirementsText", item.requirementsText);

    const vendorLink = document.getElementById("specVendorLink");
    if (vendorLink) {
      vendorLink.textContent = item.vendorName;
      vendorLink.href = `vendor-details.html?vendor=${encodeURIComponent(
        item.vendorSlug
      )}`;
    }

    const listEl = document.getElementById("requestedDeliverablesList");
    if (listEl && Array.isArray(item.deliverables)) {
      listEl.innerHTML = item.deliverables
        .map((entry) => `<li>${entry}</li>`)
        .join("");
    }

    let savedStatus = item.status;
    try {
      const stored = localStorage.getItem(`${STORAGE_PREFIX}${id}`);
      if (stored && STATUS_CLASS_MAP[stored]) {
        savedStatus = stored;
      }
    } catch {
      // Ignore storage access errors
    }

    applyStatusBadge(savedStatus);

    const statusSelect = document.getElementById("enquiryStatusSelect");
    if (statusSelect) {
      statusSelect.value = savedStatus;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const enquiryId = getEnquiryId();
    renderEnquiry(enquiryId);

    const statusSelect = document.getElementById("enquiryStatusSelect");
    const saveNote = document.getElementById("statusSaveNote");

    if (statusSelect) {
      statusSelect.addEventListener("change", (event) => {
        const nextStatus = event.target.value;
        applyStatusBadge(nextStatus);
        try {
          localStorage.setItem(`${STORAGE_PREFIX}${enquiryId}`, nextStatus);
        } catch {
          // Ignore storage access errors
        }
        if (saveNote) {
          saveNote.textContent = `Status updated to "${nextStatus}".`;
        }
      });
    }
  });
})();