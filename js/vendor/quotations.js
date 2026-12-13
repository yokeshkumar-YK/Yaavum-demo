/* ==========================================
   YAAVUM - MANAGE QUOTATIONS
   Front-end demonstration using localStorage.
   Replace demo persistence with API calls in backend integration.
========================================== */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [
    ...scope.querySelectorAll(selector),
  ];
  const STORAGE_KEY = "yaavum_vendor_quotations_v1";
  const ENQUIRIES = [
    {
      id: "ENQ-2026-1042",
      customer: "Ananya Raman",
      event: "Wedding Photography",
      date: "2027-01-18",
      location: "Chennai",
    },
    {
      id: "ENQ-2026-1038",
      customer: "Karthik S",
      event: "Birthday Decoration",
      date: "2027-01-05",
      location: "Chengalpattu",
    },
    {
      id: "ENQ-2026-1029",
      customer: "Meena Lakshmi",
      event: "Engagement Catering",
      date: "2027-02-02",
      location: "Coimbatore",
    },
    {
      id: "ENQ-2026-1016",
      customer: "Arun Kumar",
      event: "Housewarming Photography",
      date: "2027-01-28",
      location: "Tirunelveli",
    },
  ];

  const today = new Date();
  const dateISO = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const addDays = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return dateISO(d);
  };
  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));
  const escapeHTML = (value = "") =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const uid = () => `q-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

  const sample = [
    {
      id: "q-sample-1",
      number: "YQ-2026-0018",
      version: 1,
      enquiryId: ENQUIRIES[0].id,
      date: addDays(-3),
      validUntil: addDays(12),
      status: "sent",
      items: [
        {
          description: "Wedding photography - full day",
          quantity: 1,
          price: 28000,
        },
        { description: "Candid photography", quantity: 1, price: 12000 },
      ],
      discount: 5,
      tax: 18,
      inclusions:
        "Full-day coverage, edited digital photographs and online gallery.",
      exclusions: "Printed albums and outstation travel.",
      paymentTerms: "40% advance to confirm. Balance payable after delivery.",
      notes: "Thank you for considering our services.",
      history: [
        { status: "draft", date: addDays(-4), note: "Quotation created." },
        {
          status: "sent",
          date: addDays(-3),
          note: "Quotation sent to customer.",
        },
      ],
    },
    {
      id: "q-sample-2",
      number: "YQ-2026-0017",
      version: 2,
      enquiryId: ENQUIRIES[1].id,
      date: addDays(-5),
      validUntil: addDays(8),
      status: "accepted",
      items: [
        { description: "Birthday stage decoration", quantity: 1, price: 14500 },
        { description: "Balloon arrangements", quantity: 3, price: 1200 },
      ],
      discount: 0,
      tax: 5,
      inclusions: "Stage backdrop, balloon decor and setup.",
      exclusions: "Venue charges and electrical supply.",
      paymentTerms: "50% advance; remaining amount after setup.",
      notes: "",
      history: [
        {
          status: "draft",
          date: addDays(-8),
          note: "Initial quotation created.",
        },
        { status: "sent", date: addDays(-7), note: "Quotation sent." },
        {
          status: "revised",
          date: addDays(-6),
          note: "Revision 2 shared with customer.",
        },
        {
          status: "accepted",
          date: addDays(-5),
          note: "Customer accepted the quotation.",
        },
      ],
    },
    {
      id: "q-sample-3",
      number: "YQ-2026-0016",
      version: 1,
      enquiryId: ENQUIRIES[2].id,
      date: addDays(-2),
      validUntil: addDays(20),
      status: "draft",
      items: [
        {
          description: "Vegetarian lunch - per plate",
          quantity: 150,
          price: 220,
        },
      ],
      discount: 0,
      tax: 5,
      inclusions: "Menu, serving staff and standard buffet setup.",
      exclusions: "Venue rental and additional beverages.",
      paymentTerms: "30% advance on confirmation.",
      notes: "",
      history: [
        { status: "draft", date: addDays(-2), note: "Draft quotation saved." },
      ],
    },
  ];

  let quotations = loadQuotations();
  let activeFilter = "all";
  let previewingId = null;
  let toastTimer;

  function loadQuotations() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : sample;
    } catch {
      return sample;
    }
  }
  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotations));
    render();
  }
  function getEnquiry(id) {
    return (
      ENQUIRIES.find((item) => item.id === id) || {
        id,
        customer: "Customer",
        event: "Enquiry",
      }
    );
  }
  function totals(quotation) {
    const subtotal = (quotation.items || []).reduce(
      (sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0),
      0,
    );
    const discount = (subtotal * Number(quotation.discount || 0)) / 100;
    const taxable = Math.max(0, subtotal - discount);
    const tax = (taxable * Number(quotation.tax || 0)) / 100;
    return { subtotal, discount, tax, total: taxable + tax };
  }
  function statusLabel(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
  function statusClass(status) {
    return `status-${status}`;
  }
  function nextNumber() {
    const year = new Date().getFullYear();
    const max = quotations.reduce((maxValue, q) => {
      const match = q.number && q.number.match(/YQ-\d{4}-(\d+)/);
      return match ? Math.max(maxValue, Number(match[1])) : maxValue;
    }, 0);
    return `YQ-${year}-${String(max + 1).padStart(4, "0")}`;
  }
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function recordHistory(q, status, note) {
    q.history = q.history || [];
    q.history.push({ status, date: dateISO(new Date()), note });
  }

  function renderStats() {
    $("#statTotal").textContent = quotations.length;
    $("#statPending").textContent = quotations.filter(
      (q) => q.status === "sent",
    ).length;
    $("#statAccepted").textContent = quotations.filter(
      (q) => q.status === "accepted",
    ).length;
    const draftValue = quotations
      .filter((q) => q.status === "draft")
      .reduce((sum, q) => sum + totals(q).total, 0);
    $("#statDraftValue").textContent = money(draftValue);
    $("#countAll").textContent = quotations.length;
  }

  function render() {
    renderStats();
    const query = $("#quotationSearch").value.trim().toLowerCase();
    const sort = $("#sortQuotations").value;
    let rows = quotations.filter((q) => {
      const enquiry = getEnquiry(q.enquiryId);
      const matchesFilter = activeFilter === "all" || q.status === activeFilter;
      const matchesSearch = [
        q.number,
        enquiry.customer,
        enquiry.id,
        enquiry.event,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
      return matchesFilter && matchesSearch;
    });
    rows.sort((a, b) => {
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      if (sort === "amount-high") return totals(b).total - totals(a).total;
      if (sort === "amount-low") return totals(a).total - totals(b).total;
      return new Date(b.date) - new Date(a.date);
    });

    $("#quotationTableBody").innerHTML = rows
      .map((q) => {
        const enquiry = getEnquiry(q.enquiryId);
        return `<tr>
        <td><span class="quote-id">${escapeHTML(q.number)}</span><span class="quote-version">Version ${q.version || 1}</span></td>
        <td><span class="customer-name">${escapeHTML(enquiry.customer)}</span><span class="enquiry-ref">${escapeHTML(enquiry.id)} · ${escapeHTML(enquiry.event)}</span></td>
        <td>${formatDate(q.date)}</td><td>${formatDate(q.validUntil)}</td>
        <td class="amount-cell">${money(totals(q).total)}</td>
        <td><span class="status-badge ${statusClass(q.status)}">${statusLabel(q.status)}</span></td>
        <td><div class="row-actions"><button class="action-btn" data-action="view" data-id="${q.id}" type="button">View</button>${q.status === "draft" ? `<button class="action-btn" data-action="edit" data-id="${q.id}" type="button">Edit</button>` : ""}</div></td>
      </tr>`;
      })
      .join("");
    $("#emptyState").hidden = rows.length > 0;
    $("#resultCount").textContent =
      `Showing ${rows.length} of ${quotations.length} quotations`;
    $$(".filter-tab").forEach((button) =>
      button.classList.toggle("active", button.dataset.filter === activeFilter),
    );
  }
  function formatDate(value) {
    if (!value) return "—";
    return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function populateEnquiries(selected = "") {
    $("#enquirySelect").innerHTML =
      `<option value="">Select an enquiry</option>` +
      ENQUIRIES.map(
        (e) =>
          `<option value="${e.id}" ${e.id === selected ? "selected" : ""}>${escapeHTML(e.id)} — ${escapeHTML(e.customer)} (${escapeHTML(e.event)})</option>`,
      ).join("");
  }
  function openEditor(quotation = null, enquiryId = "") {
    $("#quotationForm").reset();
    $("#editingId").value = quotation?.id || "";
    $("#editorTitle").textContent = quotation
      ? quotation.status === "draft"
        ? "Edit Quotation"
        : "Revise Quotation"
      : "Create Quotation";
    $("#quotationNumber").value = quotation?.number || nextNumber();
    populateEnquiries(quotation?.enquiryId || enquiryId);
    $("#quotationDate").value = quotation?.date || dateISO(new Date());
    $("#validUntil").value = quotation?.validUntil || addDays(15);
    $("#discountPercent").value = quotation?.discount ?? 0;
    $("#taxPercent").value = quotation?.tax ?? 0;
    $("#inclusions").value = quotation?.inclusions || "";
    $("#exclusions").value = quotation?.exclusions || "";
    $("#paymentTerms").value = quotation?.paymentTerms || "";
    $("#quotationNotes").value = quotation?.notes || "";
    $("#formMessage").textContent = "";
    $("#itemsBody").innerHTML = "";
    (quotation?.items?.length
      ? quotation.items
      : [{ description: "", quantity: 1, price: 0 }]
    ).forEach(addItemRow);
    $("#quotationModal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeEditor() {
    $("#quotationModal").hidden = true;
    document.body.style.overflow = "";
  }
  function addItemRow(item = { description: "", quantity: 1, price: 0 }) {
    const row = document.createElement("tr");
    row.innerHTML = `<td><input class="item-description" type="text" placeholder="Service or item description" maxlength="120" value="${escapeHTML(item.description)}" required /></td>
      <td><input class="item-quantity" type="number" min="0.01" step="0.01" value="${Number(item.quantity) || 1}" required /></td>
      <td><input class="item-price" type="number" min="0" step="0.01" value="${Number(item.price) || 0}" required /></td>
      <td class="item-amount">${money(Number(item.quantity || 0) * Number(item.price || 0))}</td>
      <td><button class="remove-item" type="button" aria-label="Remove item">×</button></td>`;
    $("#itemsBody").appendChild(row);
    updateTotals();
  }
  function collectItems() {
    return $$("#itemsBody tr").map((row) => ({
      description: $(".item-description", row).value.trim(),
      quantity: Number($(".item-quantity", row).value),
      price: Number($(".item-price", row).value),
    }));
  }
  function updateTotals() {
    let subtotal = 0;
    $$("#itemsBody tr").forEach((row) => {
      const qty = Number($(".item-quantity", row).value || 0);
      const price = Number($(".item-price", row).value || 0);
      const amount = qty * price;
      subtotal += amount;
      $(".item-amount", row).textContent = money(amount);
    });
    const discount =
      (subtotal * Number($("#discountPercent").value || 0)) / 100;
    const taxable = Math.max(0, subtotal - discount);
    const tax = (taxable * Number($("#taxPercent").value || 0)) / 100;
    $("#subtotalValue").textContent = money(subtotal);
    $("#discountValue").textContent = `− ${money(discount)}`;
    $("#taxValue").textContent = money(tax);
    $("#grandTotalValue").textContent = money(taxable + tax);
  }

  function formData() {
    const items = collectItems();
    if (
      !items.length ||
      items.some(
        (item) => !item.description || item.quantity <= 0 || item.price < 0,
      )
    ) {
      throw new Error(
        "Add a description, a quantity above zero and a valid unit price for every item.",
      );
    }
    const discount = Number($("#discountPercent").value);
    const tax = Number($("#taxPercent").value);
    if (discount < 0 || discount > 100 || tax < 0 || tax > 100)
      throw new Error("Discount and tax must be between 0 and 100.");
    if ($("#validUntil").value < $("#quotationDate").value)
      throw new Error(
        "Validity date cannot be earlier than the quotation date.",
      );
    return {
      number: $("#quotationNumber").value,
      enquiryId: $("#enquirySelect").value,
      date: $("#quotationDate").value,
      validUntil: $("#validUntil").value,
      items,
      discount,
      tax,
      inclusions: $("#inclusions").value.trim(),
      exclusions: $("#exclusions").value.trim(),
      paymentTerms: $("#paymentTerms").value.trim(),
      notes: $("#quotationNotes").value.trim(),
    };
  }
  function saveQuotation(send = false) {
    try {
      const data = formData();
      if (!data.enquiryId)
        throw new Error("Please link this quotation to a customer enquiry.");
      const editingId = $("#editingId").value;
      let quotation = quotations.find((q) => q.id === editingId);
      if (quotation) {
        Object.assign(quotation, data);
        if (send && quotation.status === "draft") {
          quotation.status = "sent";
          recordHistory(quotation, "sent", "Quotation sent to customer.");
        } else {
          recordHistory(quotation, "draft", "Quotation draft updated.");
        }
      } else {
        quotation = {
          id: uid(),
          ...data,
          version: 1,
          status: send ? "sent" : "draft",
          history: [],
        };
        recordHistory(
          quotation,
          quotation.status,
          send ? "Quotation sent to customer." : "Draft quotation saved.",
        );
        quotations.unshift(quotation);
      }
      persist();
      closeEditor();
      showToast(
        send ? "Quotation saved and marked as sent." : "Quotation draft saved.",
      );
    } catch (error) {
      $("#formMessage").textContent = error.message;
    }
  }

  function openPreview(id) {
    const q = quotations.find((item) => item.id === id);
    if (!q) return;
    previewingId = id;
    const enquiry = getEnquiry(q.enquiryId);
    const t = totals(q);
    $("#previewTitle").textContent = q.number;
    $("#previewSubtitle").textContent =
      `Version ${q.version || 1} · ${statusLabel(q.status)}`;
    $("#previewContent").innerHTML = `
      <div class="preview-banner"><div><h3>YAAVUM Vendor Quotation</h3><p>Prepared for ${escapeHTML(enquiry.customer)}</p><p>${escapeHTML(enquiry.location || "")}</p></div><div><span class="status-badge ${statusClass(q.status)}">${statusLabel(q.status)}</span></div></div>
      <div class="preview-meta"><p>Enquiry<strong>${escapeHTML(enquiry.id)} · ${escapeHTML(enquiry.event)}</strong></p><p>Quotation date<strong>${formatDate(q.date)}</strong></p><p>Valid until<strong>${formatDate(q.validUntil)}</strong></p><p>Quotation number<strong>${escapeHTML(q.number)} / v${q.version || 1}</strong></p></div>
      <table class="preview-items"><thead><tr><th>DESCRIPTION</th><th>QTY</th><th>UNIT PRICE</th><th>AMOUNT</th></tr></thead><tbody>${q.items.map((item) => `<tr><td>${escapeHTML(item.description)}</td><td>${item.quantity}</td><td>${money(item.price)}</td><td>${money(item.quantity * item.price)}</td></tr>`).join("")}</tbody></table>
      <div class="totals-box preview-total"><div><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div><div><span>Discount (${q.discount}%)</span><strong>− ${money(t.discount)}</strong></div><div><span>Tax (${q.tax}%)</span><strong>${money(t.tax)}</strong></div><div class="grand-total"><span>Total</span><strong>${money(t.total)}</strong></div></div>
      ${q.inclusions ? `<div class="preview-copy"><h4>INCLUSIONS</h4><p>${escapeHTML(q.inclusions)}</p></div>` : ""}
      ${q.exclusions ? `<div class="preview-copy"><h4>EXCLUSIONS</h4><p>${escapeHTML(q.exclusions)}</p></div>` : ""}
      ${q.paymentTerms ? `<div class="preview-copy"><h4>PAYMENT TERMS</h4><p>${escapeHTML(q.paymentTerms)}</p></div>` : ""}
      ${q.notes ? `<div class="preview-copy"><h4>ADDITIONAL NOTES</h4><p>${escapeHTML(q.notes)}</p></div>` : ""}`;
    $("#historyList").innerHTML =
      (q.history || [])
        .slice()
        .reverse()
        .map(
          (entry) =>
            `<div class="history-entry"><div><strong>${escapeHTML(statusLabel(entry.status))}</strong> · ${formatDate(entry.date)}<br>${escapeHTML(entry.note)}</div></div>`,
        )
        .join("") || `<p class="preview-copy">No history available.</p>`;

    const actions = [];
    actions.push(
      `<a class="btn btn-outline" href="enquiry-details.html?id=${encodeURIComponent(q.enquiryId)}">View Enquiry</a>`,
    );
    if (q.status === "draft") {
      actions.push(
        `<button class="btn btn-light" data-preview-action="edit" type="button">Edit Draft</button>`,
      );
      actions.push(
        `<button class="btn btn-primary" data-preview-action="send" type="button">Send to Customer</button>`,
      );
    } else if (q.status === "sent") {
      actions.push(
        `<button class="btn btn-light" data-preview-action="revise" type="button">Create Revision</button>`,
      );
      actions.push(
        `<button class="btn btn-outline" data-preview-action="withdraw" type="button">Withdraw</button>`,
      );
    } else if (q.status === "rejected") {
      actions.push(
        `<button class="btn btn-light" data-preview-action="revise" type="button">Create Revision</button>`,
      );
    }
    $("#previewActions").innerHTML = actions.join("");
    $("#previewModal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closePreview() {
    $("#previewModal").hidden = true;
    document.body.style.overflow = "";
  }
  function reviseQuotation(q) {
    const copy = JSON.parse(JSON.stringify(q));
    copy.id = "";
    copy.version = (q.version || 1) + 1;
    copy.number = q.number;
    copy.status = "draft";
    copy.history = [...(q.history || [])];
    openEditor(copy);
    $("#editingId").value = "";
    $("#quotationNumber").value = `${q.number}-R${copy.version}`;
  }
  function handlePreviewAction(action) {
    const q = quotations.find((item) => item.id === previewingId);
    if (!q) return;
    if (action === "edit") {
      closePreview();
      openEditor(q);
      return;
    }
    if (action === "revise") {
      closePreview();
      reviseQuotation(q);
      return;
    }
    if (action === "send") {
      q.status = "sent";
      recordHistory(q, "sent", "Quotation sent to customer.");
      persist();
      closePreview();
      showToast("Quotation marked as sent.");
      return;
    }
    if (action === "withdraw") {
      if (q.status !== "sent") {
        showToast("Only a sent, unaccepted quotation can be withdrawn.");
        return;
      }
      if (
        !window.confirm(
          "Withdraw this quotation? The customer will no longer be able to accept this version.",
        )
      )
        return;
      q.status = "withdrawn";
      recordHistory(q, "withdrawn", "Quotation withdrawn by vendor.");
      persist();
      closePreview();
      showToast("Quotation withdrawn.");
    }
  }

  // Event listeners
  $("#createQuotationBtn").addEventListener("click", () => openEditor());
  $("#emptyCreateBtn").addEventListener("click", () => openEditor());
  $("#closeModalBtn").addEventListener("click", closeEditor);
  $("#cancelEditorBtn").addEventListener("click", closeEditor);
  $("#closePreviewBtn").addEventListener("click", closePreview);
  $("#saveDraftBtn").addEventListener("click", () => saveQuotation(false));
  $("#saveSendBtn").addEventListener("click", (event) => {
    event.preventDefault();
    saveQuotation(true);
  });
  $("#quotationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    saveQuotation(true);
  });
  $("#addItemBtn").addEventListener("click", () => addItemRow());
  $("#itemsBody").addEventListener("input", updateTotals);
  $("#itemsBody").addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-item")) {
      if ($("#itemsBody").children.length === 1) {
        showToast("A quotation must contain at least one item.");
        return;
      }
      event.target.closest("tr").remove();
      updateTotals();
    }
  });
  $("#discountPercent").addEventListener("input", updateTotals);
  $("#taxPercent").addEventListener("input", updateTotals);
  $("#quotationSearch").addEventListener("input", render);
  $("#sortQuotations").addEventListener("change", render);
  $$(".filter-tab").forEach((button) =>
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      render();
    }),
  );
  $("#quotationTableBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const q = quotations.find((item) => item.id === button.dataset.id);
    if (!q) return;
    if (button.dataset.action === "view") openPreview(q.id);
    if (button.dataset.action === "edit") openEditor(q);
  });
  $("#previewActions").addEventListener("click", (event) => {
    const button = event.target.closest("[data-preview-action]");
    if (button) handlePreviewAction(button.dataset.previewAction);
  });
  [$("#quotationModal"), $("#previewModal")].forEach((modal) =>
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.hidden = true;
        document.body.style.overflow = "";
      }
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeEditor();
      closePreview();
    }
  });

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });
  $("#currentYear").textContent = new Date().getFullYear();

  // Optional deep-link: manage-quotations.html?enquiry=ENQ-...
  const requestedEnquiry = new URLSearchParams(window.location.search).get(
    "enquiry",
  );
  render();
  if (requestedEnquiry) openEditor(null, requestedEnquiry);
})();
