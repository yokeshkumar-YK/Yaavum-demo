/* =====================================================
   YAAVUM ADMIN - MANAGE CUSTOMERS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "yaavum_admin_customers";

  const sampleCustomers = [
    {
      id: "YC-1001",
      name: "Arun Kumar",
      email: "arun@gmail.com",
      phone: "9876543210",
      location: "Chennai",
      registered: "2026-11-28",
      status: "Active",
    },
    {
      id: "YC-1002",
      name: "Priya Devi",
      email: "priya@gmail.com",
      phone: "9876543211",
      location: "Coimbatore",
      registered: "2026-11-25",
      status: "Active",
    },
    {
      id: "YC-1003",
      name: "Karthik Raj",
      email: "karthik@gmail.com",
      phone: "9876543212",
      location: "Madurai",
      registered: "2026-11-22",
      status: "Blocked",
    },
    {
      id: "YC-1004",
      name: "Divya Lakshmi",
      email: "divya@gmail.com",
      phone: "9876543213",
      location: "Salem",
      registered: "2026-11-20",
      status: "Active",
    },
    {
      id: "YC-1005",
      name: "Vijay Anand",
      email: "vijay@gmail.com",
      phone: "9876543214",
      location: "Trichy",
      registered: "2026-11-18",
      status: "Active",
    },
    {
      id: "YC-1006",
      name: "Meena S",
      email: "meena@gmail.com",
      phone: "9876543215",
      location: "Erode",
      registered: "2026-11-15",
      status: "Blocked",
    },
    {
      id: "YC-1007",
      name: "Sanjay Kumar",
      email: "sanjay@gmail.com",
      phone: "9876543216",
      location: "Chennai",
      registered: "2026-11-10",
      status: "Active",
    },
    {
      id: "YC-1008",
      name: "Nithya Raj",
      email: "nithya@gmail.com",
      phone: "9876543217",
      location: "Tiruppur",
      registered: "2026-11-05",
      status: "Active",
    },
  ];

  let customers = loadCustomers();
  let currentPage = 1;
  const pageSize = 6;

  let currentCustomerId = null;

  /* ELEMENTS */

  const tableBody = document.getElementById("customerTableBody");
  const searchInput = document.getElementById("customerSearch");
  const globalSearch = document.getElementById("globalSearch");
  const statusFilter = document.getElementById("statusFilter");
  const sortFilter = document.getElementById("sortFilter");

  const modal = document.getElementById("customerModal");
  const form = document.getElementById("customerForm");
  const toast = document.getElementById("customerToast");

  /* LOAD AND SAVE */

  function loadCustomers() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored !== null) {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [...sampleCustomers];
      }
    } catch (error) {
      console.error("Could not load customer data:", error);
    }

    return [...sampleCustomers];
  }

  function saveCustomers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    } catch (error) {
      console.error("Could not save customer data:", error);
      showToast("Unable to save customer data.");
    }
  }

  /* SAFE HTML */

  function escapeHTML(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );
  }

  function getInitials(name) {
    return String(name || "Customer")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0] || "")
      .join("")
      .toUpperCase();
  }

  function formatDate(date) {
    if (!date) return "—";

    const parsed = new Date(date + "T00:00:00");

    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  /* TOAST */

  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* STATISTICS */

  function updateStats() {
    const now = new Date();

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const active = customers.filter(
      (customer) => customer.status === "Active",
    ).length;

    const blocked = customers.filter(
      (customer) => customer.status === "Blocked",
    ).length;

    const newCustomers = customers.filter((customer) => {
      const registered = new Date(customer.registered + "T00:00:00");

      return (
        !Number.isNaN(registered.getTime()) &&
        registered >= monthStart &&
        registered <= now
      );
    }).length;

    document.getElementById("totalCustomers").textContent = customers.length;

    document.getElementById("activeCustomers").textContent = active;

    document.getElementById("newCustomers").textContent = newCustomers;

    document.getElementById("blockedCustomers").textContent = blocked;
  }

  /* FILTER AND SORT */

  function getFilteredCustomers() {
    const keyword = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;
    const sort = sortFilter.value;

    let result = customers.filter((customer) => {
      const searchable = [
        customer.id,
        customer.name,
        customer.email,
        customer.phone,
        customer.location,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchable.includes(keyword);

      const matchesStatus = status === "all" || customer.status === status;

      return matchesSearch && matchesStatus;
    });

    if (sort === "newest") {
      result.sort((a, b) => b.registered.localeCompare(a.registered));
    }

    if (sort === "oldest") {
      result.sort((a, b) => a.registered.localeCompare(b.registered));
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }

  /* RENDER TABLE */

  function renderCustomers() {
    updateStats();

    const filtered = getFilteredCustomers();

    const totalPages = Math.ceil(filtered.length / pageSize);

    if (currentPage > Math.max(1, totalPages)) {
      currentPage = Math.max(1, totalPages);
    }

    const startIndex = (currentPage - 1) * pageSize;

    const visibleCustomers = filtered.slice(startIndex, startIndex + pageSize);

    if (!visibleCustomers.length) {
      tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="customer-empty">
                        No customers found.
                    </td>
                </tr>
            `;
    } else {
      tableBody.innerHTML = visibleCustomers
        .map((customer) => {
          const statusClass =
            customer.status === "Active" ? "active" : "blocked";

          return `
                    <tr>

                        <td>
                            <div class="customer-identity">

                                <div class="customer-avatar">
                                    ${escapeHTML(getInitials(customer.name))}
                                </div>

                                <div>
                                    <strong>${escapeHTML(customer.name)}</strong>
                                    <small>${escapeHTML(customer.email)}</small>
                                </div>

                            </div>
                        </td>

                        <td>${escapeHTML(customer.id)}</td>

                        <td>${escapeHTML(customer.phone)}</td>

                        <td>${escapeHTML(customer.location || "—")}</td>

                        <td>${formatDate(customer.registered)}</td>

                        <td>
                            <span class="customer-status ${statusClass}">
                                ${escapeHTML(customer.status)}
                            </span>
                        </td>

                        <td>
                            <div class="customer-actions">

                                <button class="customer-action-btn"
                                    data-action="view"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="View customer">
                                    <i data-lucide="eye"></i>
                                </button>

                                <button class="customer-action-btn"
                                    data-action="edit"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="Edit customer">
                                    <i data-lucide="pencil"></i>
                                </button>

                                <button class="customer-action-btn"
                                    data-action="toggle"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="${customer.status === "Active" ? "Block customer" : "Activate customer"}">
                                    <i data-lucide="${customer.status === "Active" ? "user-x" : "user-check"}"></i>
                                </button>

                                <button class="customer-action-btn danger"
                                    data-action="delete"
                                    data-id="${escapeHTML(customer.id)}"
                                    title="Delete customer">
                                    <i data-lucide="trash-2"></i>
                                </button>

                            </div>
                        </td>

                    </tr>
                `;
        })
        .join("");
    }

    const showing = filtered.length
      ? `${startIndex + 1}-${Math.min(startIndex + pageSize, filtered.length)}`
      : "0";

    document.getElementById("customerResultCount").textContent =
      `Showing ${showing} of ${filtered.length} customers`;

    renderPagination(totalPages);

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  /* PAGINATION */

  function renderPagination(totalPages) {
    const pagination = document.getElementById("customerPagination");

    if (totalPages <= 1) {
      pagination.innerHTML = "";
      return;
    }

    let html = `
            <button data-page="${currentPage - 1}"
                ${currentPage === 1 ? "disabled" : ""}>
                &lsaquo;
            </button>
        `;

    for (let page = 1; page <= totalPages; page++) {
      html += `
                <button data-page="${page}"
                    class="${currentPage === page ? "active" : ""}">
                    ${page}
                </button>
            `;
    }

    html += `
            <button data-page="${currentPage + 1}"
                ${currentPage === totalPages ? "disabled" : ""}>
                &rsaquo;
            </button>
        `;

    pagination.innerHTML = html;
  }

  /* MODAL */

  function openModal(customer = null, mode = "edit") {
    form.reset();

    currentCustomerId = customer ? customer.id : null;

    document.getElementById("customerId").value = customer?.id || "";

    document.getElementById("customerName").value = customer?.name || "";

    document.getElementById("customerEmail").value = customer?.email || "";

    document.getElementById("customerPhone").value = customer?.phone || "";

    document.getElementById("customerLocation").value =
      customer?.location || "";

    document.getElementById("customerStatus").value =
      customer?.status || "Active";

    const isView = mode === "view";

    document.getElementById("modalTitle").textContent = isView
      ? "Customer Details"
      : customer
        ? "Edit Customer"
        : "Add New Customer";

    document.getElementById("saveCustomerBtn").style.display = isView
      ? "none"
      : "flex";

    form
      .querySelectorAll("input:not([type=hidden]), select")
      .forEach((input) => {
        input.disabled = isView;
      });

    modal.classList.add("show");

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function closeModal() {
    modal.classList.remove("show");
    currentCustomerId = null;
    form.querySelectorAll("input, select").forEach((input) => {
      input.disabled = false;
    });
  }

  /* ADD / EDIT CUSTOMER */

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const id = document.getElementById("customerId").value;

    const customerData = {
      name: document.getElementById("customerName").value.trim(),
      email: document.getElementById("customerEmail").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      location: document.getElementById("customerLocation").value.trim(),
      status: document.getElementById("customerStatus").value,
    };

    if (!customerData.name || !customerData.email || !customerData.phone) {
      showToast("Please fill all required fields.");
      return;
    }

    const duplicateEmail = customers.some(
      (customer) =>
        customer.email.toLowerCase() === customerData.email.toLowerCase() &&
        customer.id !== id,
    );

    if (duplicateEmail) {
      showToast("This email is already registered.");
      return;
    }

    if (id) {
      const index = customers.findIndex((customer) => customer.id === id);

      if (index === -1) return;

      customers[index] = {
        ...customers[index],
        ...customerData,
      };

      showToast("Customer details updated.");
    } else {
      const nextNumber =
        Math.max(
          1000,
          ...customers.map((customer) => {
            const match = customer.id.match(/\d+$/);
            return match ? Number(match[0]) : 1000;
          }),
        ) + 1;

      customers.unshift({
        id: `YC-${nextNumber}`,
        ...customerData,
        registered: new Date().toISOString().slice(0, 10),
      });

      showToast("New customer added.");
    }

    saveCustomers();
    closeModal();
    currentPage = 1;
    renderCustomers();
  });

  /* TABLE ACTIONS */

  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const customer = customers.find((item) => item.id === id);

    if (!customer) return;

    if (action === "view") {
      openModal(customer, "view");
    }

    if (action === "edit") {
      openModal(customer, "edit");
    }

    if (action === "toggle") {
      const nextStatus = customer.status === "Active" ? "Blocked" : "Active";

      const confirmed = confirm(
        `Are you sure you want to ${nextStatus === "Blocked" ? "block" : "activate"} ${customer.name}?`,
      );

      if (!confirmed) return;

      customer.status = nextStatus;

      saveCustomers();
      renderCustomers();

      showToast(`Customer account ${nextStatus.toLowerCase()}.`);
    }

    if (action === "delete") {
      const confirmed = confirm(
        `Delete customer ${customer.name}? This cannot be undone.`,
      );

      if (!confirmed) return;

      customers = customers.filter((item) => item.id !== id);

      saveCustomers();
      renderCustomers();

      showToast("Customer deleted.");
    }
  });

  /* SEARCH AND FILTER */

  searchInput.addEventListener("input", () => {
    currentPage = 1;
    renderCustomers();
  });

  globalSearch.addEventListener("input", () => {
    searchInput.value = globalSearch.value;
    currentPage = 1;
    renderCustomers();
  });

  statusFilter.addEventListener("change", () => {
    currentPage = 1;
    renderCustomers();
  });

  sortFilter.addEventListener("change", () => {
    currentPage = 1;
    renderCustomers();
  });

  /* PAGINATION ACTION */

  document
    .getElementById("customerPagination")
    .addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");

      if (!button || button.disabled) return;

      currentPage = Number(button.dataset.page);

      renderCustomers();
    });

  /* ADD CUSTOMER */

  document.getElementById("addCustomerBtn").addEventListener("click", () => {
    openModal(null, "edit");
  });

  /* CLOSE MODAL */

  document
    .getElementById("closeCustomerModal")
    .addEventListener("click", closeModal);

  document
    .getElementById("cancelCustomer")
    .addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  /* REFRESH */

  document.getElementById("refreshCustomers").addEventListener("click", () => {
    customers = loadCustomers();
    currentPage = 1;
    renderCustomers();
    showToast("Customer list refreshed.");
  });

  /* EXPORT CSV */

  document.getElementById("exportCustomers").addEventListener("click", () => {
    if (!customers.length) {
      showToast("No customer records to export.");
      return;
    }

    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Phone",
      "Location",
      "Registration Date",
      "Status",
    ];

    const rows = customers.map((customer) => [
      customer.id,
      customer.name,
      customer.email,
      customer.phone,
      customer.location,
      customer.registered,
      customer.status,
    ]);

    const csvCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map(csvCell).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "YAAVUM-Customers.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast("Customer CSV exported.");
  });

  /* MOBILE SIDEBAR */

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
  });

  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  });

  /* LOGOUT */

  document.getElementById("logoutBtn").addEventListener("click", () => {
    const confirmed = confirm("Are you sure you want to log out?");

    if (confirmed) {
      // Connect this to your real admin authentication flow.
      showToast("Connect your admin logout authentication here.");
    }
  });

  /* INITIAL LOAD */

  renderCustomers();

  if (window.lucide) {
    lucide.createIcons();
  }
});
