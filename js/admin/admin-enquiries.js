// YAAVUM ADMIN - MANAGE ENQUIRIES

const enquiries = [
  {
    id: "ENQ-2026-001",
    customer: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "+91 98765 43210",
    vendor: "Dream Events",
    category: "Events",
    date: "12 Dec 2026",
    status: "Pending",
    message:
      "I would like to enquire about event decoration and arrangements for a birthday party.",
    response: "Awaiting vendor response.",
  },
  {
    id: "ENQ-2026-002",
    customer: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    vendor: "Royal Catering",
    category: "Catering",
    date: "11 Dec 2026",
    status: "Responded",
    message:
      "Please share the catering packages available for a wedding reception.",
    response: "Vendor shared the catering packages and pricing details.",
  },
  {
    id: "ENQ-2026-003",
    customer: "Karthik Raj",
    email: "karthik@gmail.com",
    phone: "+91 98765 67890",
    vendor: "Pixel Photography",
    category: "Photography",
    date: "10 Dec 2026",
    status: "Pending",
    message: "I need a professional photographer for a family function.",
    response: "Awaiting vendor response.",
  },
  {
    id: "ENQ-2026-004",
    customer: "Divya Lakshmi",
    email: "divya@gmail.com",
    phone: "+91 98765 11111",
    vendor: "Elite Services",
    category: "Services",
    date: "09 Dec 2026",
    status: "Responded",
    message: "I would like to know more about your available services.",
    response: "Vendor contacted the customer with service details.",
  },
  {
    id: "ENQ-2026-005",
    customer: "Rahul Kumar",
    email: "rahul@gmail.com",
    phone: "+91 98765 22222",
    vendor: "Dream Events",
    category: "Events",
    date: "08 Dec 2026",
    status: "Closed",
    message: "Enquiry regarding birthday event planning.",
    response: "Customer confirmed the booking. Enquiry successfully closed.",
  },
  {
    id: "ENQ-2026-006",
    customer: "Sneha Priya",
    email: "sneha@gmail.com",
    phone: "+91 98765 33333",
    vendor: "Royal Catering",
    category: "Catering",
    date: "07 Dec 2026",
    status: "Responded",
    message: "Please provide vegetarian catering options.",
    response: "Vendor shared the vegetarian menu and quotation.",
  },
  {
    id: "ENQ-2026-007",
    customer: "Vishnu Raj",
    email: "vishnu@gmail.com",
    phone: "+91 98765 44444",
    vendor: "Pixel Photography",
    category: "Photography",
    date: "06 Dec 2026",
    status: "Pending",
    message: "Enquiry about wedding photography packages.",
    response: "Awaiting vendor response.",
  },
  {
    id: "ENQ-2026-008",
    customer: "Meena Devi",
    email: "meena@gmail.com",
    phone: "+91 98765 55555",
    vendor: "Elite Services",
    category: "Services",
    date: "05 Dec 2026",
    status: "Closed",
    message: "Enquiry about home decoration services.",
    response: "Service completed and enquiry closed.",
  },
];

// ELEMENT REFERENCES

const tableBody = document.getElementById("enquiryTableBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("enquiryModal");
const modalContent = document.getElementById("modalContent");

const closeModal = document.getElementById("closeModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const markRespondedBtn = document.getElementById("markRespondedBtn");

const refreshBtn = document.getElementById("refreshBtn");
const exportBtn = document.getElementById("exportBtn");

let currentPage = 1;
const rowsPerPage = 5;
let selectedEnquiryId = null;

// DISPLAY ENQUIRIES

function displayEnquiries() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedStatus = statusFilter.value;
  const selectedCategory = categoryFilter.value;

  const filteredEnquiries = enquiries.filter((enquiry) => {
    const matchesSearch =
      enquiry.id.toLowerCase().includes(searchValue) ||
      enquiry.customer.toLowerCase().includes(searchValue) ||
      enquiry.vendor.toLowerCase().includes(searchValue) ||
      enquiry.email.toLowerCase().includes(searchValue);

    const matchesStatus =
      selectedStatus === "all" || enquiry.status === selectedStatus;

    const matchesCategory =
      selectedCategory === "all" || enquiry.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEnquiries.length / rowsPerPage),
  );

  currentPage = Math.min(currentPage, totalPages);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentEnquiries = filteredEnquiries.slice(
    startIndex,
    startIndex + rowsPerPage,
  );

  tableBody.innerHTML = "";

  emptyMessage.style.display =
    filteredEnquiries.length === 0 ? "block" : "none";

  currentEnquiries.forEach((enquiry) => {
    const initials = enquiry.customer
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    let statusClass = "";

    if (enquiry.status === "Pending") {
      statusClass = "status-pending";
    } else if (enquiry.status === "Responded") {
      statusClass = "status-responded";
    } else {
      statusClass = "status-closed";
    }

    const row = document.createElement("tr");

    row.innerHTML = `
            <td>
                <span class="enquiry-id">${enquiry.id}</span>
            </td>

            <td>
                <div class="customer-name">
                    <div class="customer-avatar">${initials}</div>

                    <div class="customer-info">
                        <strong>${enquiry.customer}</strong>
                        <span>${enquiry.email}</span>
                    </div>
                </div>
            </td>

            <td>${enquiry.vendor}</td>

            <td>${enquiry.category}</td>

            <td>${enquiry.date}</td>

            <td>
                <span class="status-badge ${statusClass}">
                    ${enquiry.status}
                </span>
            </td>

            <td>
                <button class="action-btn" data-id="${enquiry.id}">
                    View Details
                </button>
            </td>
        `;

    tableBody.appendChild(row);
  });

  updatePagination(filteredEnquiries.length, totalPages);
}

// PAGINATION

function updatePagination(totalItems, totalPages) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;

  const end = Math.min(currentPage * rowsPerPage, totalItems);

  document.getElementById("resultCount").textContent =
    `Showing ${start}–${end} of ${totalItems} enquiries`;

  document.getElementById("prevPage").disabled = currentPage === 1;

  document.getElementById("nextPage").disabled = currentPage === totalPages;

  const pagination = document.querySelector(".pagination");

  pagination.querySelectorAll(".page-number").forEach((button) => {
    button.classList.toggle(
      "active",
      Number(button.textContent) === currentPage,
    );
  });

  pagination.querySelectorAll(".page-number").forEach((button) => {
    const page = Number(button.textContent);

    button.style.display = page <= totalPages ? "block" : "none";
  });
}

// VIEW ENQUIRY DETAILS

function viewEnquiry(id) {
  const enquiry = enquiries.find((item) => item.id === id);

  if (!enquiry) return;

  selectedEnquiryId = id;

  modalContent.innerHTML = `
        <div class="detail-item">
            <span>Enquiry ID</span>
            <strong>${enquiry.id}</strong>
        </div>

        <div class="detail-item">
            <span>Customer Name</span>
            <strong>${enquiry.customer}</strong>
        </div>

        <div class="detail-item">
            <span>Email Address</span>
            <strong>${enquiry.email}</strong>
        </div>

        <div class="detail-item">
            <span>Phone Number</span>
            <strong>${enquiry.phone}</strong>
        </div>

        <div class="detail-item">
            <span>Vendor Name</span>
            <strong>${enquiry.vendor}</strong>
        </div>

        <div class="detail-item">
            <span>Category</span>
            <strong>${enquiry.category}</strong>
        </div>

        <div class="detail-item">
            <span>Enquiry Date</span>
            <strong>${enquiry.date}</strong>
        </div>

        <div class="detail-item">
            <span>Customer Message</span>
            <strong>${enquiry.message}</strong>
        </div>

        <div class="detail-item">
            <span>Vendor Response</span>
            <strong>${enquiry.response}</strong>
        </div>

        <div class="detail-item">
            <span>Current Status</span>
            <strong>
                <span class="status-badge ${
                  enquiry.status === "Pending"
                    ? "status-pending"
                    : enquiry.status === "Responded"
                      ? "status-responded"
                      : "status-closed"
                }">${enquiry.status}</span>
            </strong>
        </div>
    `;

  markRespondedBtn.style.display =
    enquiry.status === "Pending" ? "block" : "none";

  modal.classList.add("show");
}

// CLOSE MODAL

function hideModal() {
  modal.classList.remove("show");
  selectedEnquiryId = null;
}

closeModal.addEventListener("click", hideModal);
modalCloseBtn.addEventListener("click", hideModal);

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    hideModal();
  }
});

// TABLE VIEW BUTTON

tableBody.addEventListener("click", function (event) {
  const button = event.target.closest(".action-btn");

  if (button) {
    viewEnquiry(button.dataset.id);
  }
});

// MARK AS RESPONDED

markRespondedBtn.addEventListener("click", function () {
  const enquiry = enquiries.find((item) => item.id === selectedEnquiryId);

  if (!enquiry || enquiry.status !== "Pending") return;

  enquiry.status = "Responded";
  enquiry.response = "Response marked as received by administrator.";

  alert("Enquiry status updated successfully!");

  hideModal();
  displayEnquiries();
});

// SEARCH

searchInput.addEventListener("input", function () {
  currentPage = 1;
  displayEnquiries();
});

// STATUS FILTER

statusFilter.addEventListener("change", function () {
  currentPage = 1;
  displayEnquiries();
});

// CATEGORY FILTER

categoryFilter.addEventListener("change", function () {
  currentPage = 1;
  displayEnquiries();
});

// PREVIOUS PAGE

document.getElementById("prevPage").addEventListener("click", function () {
  if (currentPage > 1) {
    currentPage--;
    displayEnquiries();
  }
});

// NEXT PAGE

document.getElementById("nextPage").addEventListener("click", function () {
  const searchValue = searchInput.value.toLowerCase().trim();

  const filtered = enquiries.filter((enquiry) => {
    return (
      (enquiry.id.toLowerCase().includes(searchValue) ||
        enquiry.customer.toLowerCase().includes(searchValue) ||
        enquiry.vendor.toLowerCase().includes(searchValue) ||
        enquiry.email.toLowerCase().includes(searchValue)) &&
      (statusFilter.value === "all" || enquiry.status === statusFilter.value) &&
      (categoryFilter.value === "all" ||
        enquiry.category === categoryFilter.value)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));

  if (currentPage < totalPages) {
    currentPage++;
    displayEnquiries();
  }
});

// PAGE NUMBER BUTTONS

document.querySelectorAll(".page-number").forEach((button) => {
  button.addEventListener("click", function () {
    currentPage = Number(this.textContent);
    displayEnquiries();
  });
});

// REFRESH

refreshBtn.addEventListener("click", function () {
  searchInput.value = "";
  statusFilter.value = "all";
  categoryFilter.value = "all";

  currentPage = 1;

  displayEnquiries();
});

// EXPORT CSV

exportBtn.addEventListener("click", function () {
  const headers = [
    "Enquiry ID",
    "Customer",
    "Email",
    "Phone",
    "Vendor",
    "Category",
    "Date",
    "Status",
    "Customer Message",
    "Vendor Response",
  ];

  const rows = enquiries.map((enquiry) => [
    enquiry.id,
    enquiry.customer,
    enquiry.email,
    enquiry.phone,
    enquiry.vendor,
    enquiry.category,
    enquiry.date,
    enquiry.status,
    enquiry.message,
    enquiry.response,
  ]);

  function escapeCSV(value) {
    return `"${String(value).replace(/"/g, '""')}"`;
  }

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "YAAVUM_Enquiries.csv";

  link.click();

  URL.revokeObjectURL(url);
});

// INITIAL LOAD

displayEnquiries();
