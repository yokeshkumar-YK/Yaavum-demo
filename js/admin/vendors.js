
/* =====================================================
   YAAVUM — MANAGE VENDORS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Sample vendor records
    // Replace this sample data with backend API data later.

    const defaultVendors = [
        {
            id: "YV-001",
            name: "Dream Frame Photography",
            email: "dreamframe@gmail.com",
            phone: "9876543210",
            category: "Photography",
            location: "Chennai",
            registered: "2026-11-20",
            status: "Approved",
            owner: "Arun Kumar",
            description: "Professional wedding and event photography."
        },
        {
            id: "YV-002",
            name: "Royal Feast Catering",
            email: "royalfeast@gmail.com",
            phone: "9876543211",
            category: "Catering",
            location: "Coimbatore",
            registered: "2026-11-22",
            status: "Pending",
            owner: "Suresh",
            description: "Wedding and corporate catering services."
        },
        {
            id: "YV-003",
            name: "Golden Petals Decor",
            email: "goldenpetals@gmail.com",
            phone: "9876543212",
            category: "Decoration",
            location: "Madurai",
            registered: "2026-11-23",
            status: "Approved",
            owner: "Priya",
            description: "Wedding stage and event decoration."
        },
        {
            id: "YV-004",
            name: "Melody Events",
            email: "melodyevents@gmail.com",
            phone: "9876543213",
            category: "Music & Entertainment",
            location: "Trichy",
            registered: "2026-11-24",
            status: "Pending",
            owner: "Karthik",
            description: "Live music and entertainment services."
        },
        {
            id: "YV-005",
            name: "Grand Palace Hall",
            email: "grandpalace@gmail.com",
            phone: "9876543214",
            category: "Venue",
            location: "Salem",
            registered: "2026-11-25",
            status: "Rejected",
            owner: "Ramesh",
            description: "Marriage hall and event venue."
        },
        {
            id: "YV-006",
            name: "Beauty Bloom Studio",
            email: "beautybloom@gmail.com",
            phone: "9876543215",
            category: "Makeup & Beauty",
            location: "Chennai",
            registered: "2026-11-26",
            status: "Pending",
            owner: "Divya",
            description: "Bridal makeup and beauty services."
        },
        {
            id: "YV-007",
            name: "Click Moments",
            email: "clickmoments@gmail.com",
            phone: "9876543216",
            category: "Photography",
            location: "Erode",
            registered: "2026-11-27",
            status: "Suspended",
            owner: "Vijay",
            description: "Event photography and videography."
        },
        {
            id: "YV-008",
            name: "Taste Makers",
            email: "tastemakers@gmail.com",
            phone: "9876543217",
            category: "Catering",
            location: "Chennai",
            registered: "2026-11-28",
            status: "Approved",
            owner: "Manoj",
            description: "Traditional and modern catering services."
        }
    ];

    const STORAGE_KEY = "yaavum_admin_vendors";

    let vendors;

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        vendors = saved ? JSON.parse(saved) : defaultVendors;

        if (!Array.isArray(vendors)) {
            vendors = defaultVendors;
        }
    } catch (error) {
        vendors = defaultVendors;
    }

    let currentPage = 1;
    const pageSize = 5;

    let searchText = "";
    let selectedCategory = "all";
    let selectedStatus = "all";

    // Elements

    const tableBody = document.getElementById("vendorTableBody");
    const emptyState = document.getElementById("emptyState");

    const vendorSearch = document.getElementById("vendorSearch");
    const globalSearch = document.getElementById("globalSearch");

    const categoryFilter = document.getElementById("categoryFilter");
    const statusFilter = document.getElementById("statusFilter");

    const totalVendors = document.getElementById("totalVendors");
    const approvedVendors = document.getElementById("approvedVendors");
    const pendingVendors = document.getElementById("pendingVendors");
    const rejectedVendors = document.getElementById("rejectedVendors");

    const sidebarPending = document.getElementById("sidebarPending");

    const recordCount = document.getElementById("recordCount");
    const paginationInfo = document.getElementById("paginationInfo");
    const pageNumber = document.getElementById("pageNumber");

    const prevPage = document.getElementById("prevPage");
    const nextPage = document.getElementById("nextPage");

    const modal = document.getElementById("vendorModal");
    const modalName = document.getElementById("modalVendorName");
    const modalContent = document.getElementById("vendorModalContent");

    const toast = document.getElementById("vendorToast");

    // Helpers

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function saveVendors() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(vendors));
        } catch (error) {
            showToast("Unable to save vendor data in this browser.");
        }
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    function formatDate(date) {
        if (!date) return "—";

        const parsed = new Date(date + "T00:00:00");

        if (Number.isNaN(parsed.getTime())) return "—";

        return parsed.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function getInitials(name) {
        return String(name || "V")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase();
    }

    // Dashboard statistics

    function updateStatistics() {

        const approved = vendors.filter(v => v.status === "Approved").length;
        const pending = vendors.filter(v => v.status === "Pending").length;
        const rejected = vendors.filter(v => v.status === "Rejected").length;

        totalVendors.textContent = vendors.length;
        approvedVendors.textContent = approved;
        pendingVendors.textContent = pending;
        rejectedVendors.textContent = rejected;

        sidebarPending.textContent = pending;
    }

    // Filtering

    function getFilteredVendors() {

        return vendors.filter(vendor => {

            const searchContent = [
                vendor.name,
                vendor.id,
                vendor.email,
                vendor.phone,
                vendor.location,
                vendor.owner
            ].join(" ").toLowerCase();

            const matchesSearch = searchContent.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                vendor.category === selectedCategory;

            const matchesStatus =
                selectedStatus === "all" ||
                vendor.status === selectedStatus;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }

    // Vendor status badge

    function getStatusBadge(status) {

        const className = String(status).toLowerCase();

        return `
            <span class="vendor-status ${escapeHTML(className)}">
                ${escapeHTML(status)}
            </span>
        `;
    }

    // Render vendor table

    function renderVendors() {

        const filtered = getFilteredVendors();

        const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

        currentPage = Math.min(currentPage, totalPages);

        const startIndex = (currentPage - 1) * pageSize;

        const visibleVendors = filtered.slice(
            startIndex,
            startIndex + pageSize
        );

        tableBody.innerHTML = "";

        emptyState.hidden = filtered.length !== 0;

        visibleVendors.forEach(vendor => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>
                    <div class="vendor-identity">
                        <div class="vendor-avatar">
                            ${escapeHTML(getInitials(vendor.name))}
                        </div>

                        <div>
                            <strong>${escapeHTML(vendor.name)}</strong>
                            <small>${escapeHTML(vendor.email)}</small>
                        </div>
                    </div>
                </td>

                <td>${escapeHTML(vendor.id)}</td>

                <td>${escapeHTML(vendor.category)}</td>

                <td>${escapeHTML(vendor.location)}</td>

                <td>${formatDate(vendor.registered)}</td>

                <td>${getStatusBadge(vendor.status)}</td>

                <td>
                    <div class="vendor-actions">

                        <button class="vendor-action-btn"
                            data-action="view"
                            data-id="${escapeHTML(vendor.id)}"
                            title="View details">
                            View
                        </button>

                        ${
                            vendor.status === "Pending"
                            ? `
                                <button class="vendor-action-btn approve"
                                    data-action="approve"
                                    data-id="${escapeHTML(vendor.id)}"
                                    title="Approve vendor">
                                    ✓
                                </button>

                                <button class="vendor-action-btn reject"
                                    data-action="reject"
                                    data-id="${escapeHTML(vendor.id)}"
                                    title="Reject vendor">
                                    ✕
                                </button>
                            `
                            : vendor.status === "Approved"
                            ? `
                                <button class="vendor-action-btn reject"
                                    data-action="suspend"
                                    data-id="${escapeHTML(vendor.id)}"
                                    title="Suspend vendor">
                                    Suspend
                                </button>
                            `
                            : vendor.status === "Suspended"
                            ? `
                                <button class="vendor-action-btn approve"
                                    data-action="activate"
                                    data-id="${escapeHTML(vendor.id)}"
                                    title="Reactivate vendor">
                                    Activate
                                </button>
                            `
                            : `
                                <button class="vendor-action-btn approve"
                                    data-action="approve"
                                    data-id="${escapeHTML(vendor.id)}">
                                    Reconsider
                                </button>
                            `
                        }

                    </div>
                </td>
            `;

            tableBody.appendChild(row);
        });

        const first = filtered.length ? startIndex + 1 : 0;
        const last = Math.min(startIndex + pageSize, filtered.length);

        recordCount.textContent = `${filtered.length} vendors`;

        paginationInfo.textContent =
            `Showing ${first}–${last} of ${filtered.length} vendors`;

        pageNumber.textContent = `${currentPage} / ${totalPages}`;

        prevPage.disabled = currentPage === 1;
        nextPage.disabled = currentPage === totalPages;

        updateStatistics();
    }

    // Search and filter events

    function applySearch(value) {

        searchText = value.trim().toLowerCase();

        if (vendorSearch.value !== value) {
            vendorSearch.value = value;
        }

        if (globalSearch.value !== value) {
            globalSearch.value = value;
        }

        currentPage = 1;
        renderVendors();
    }

    vendorSearch.addEventListener("input", () => {
        applySearch(vendorSearch.value);
    });

    globalSearch.addEventListener("input", () => {
        applySearch(globalSearch.value);
    });

    categoryFilter.addEventListener("change", () => {
        selectedCategory = categoryFilter.value;
        currentPage = 1;
        renderVendors();
    });

    statusFilter.addEventListener("change", () => {
        selectedStatus = statusFilter.value;
        currentPage = 1;
        renderVendors();
    });

    document.getElementById("resetFilters").addEventListener("click", () => {

        vendorSearch.value = "";
        globalSearch.value = "";

        categoryFilter.value = "all";
        statusFilter.value = "all";

        searchText = "";
        selectedCategory = "all";
        selectedStatus = "all";

        currentPage = 1;

        renderVendors();

        showToast("Filters have been reset.");
    });

    // Pagination

    prevPage.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderVendors();
        }
    });

    nextPage.addEventListener("click", () => {
        const totalPages = Math.max(
            1,
            Math.ceil(getFilteredVendors().length / pageSize)
        );

        if (currentPage < totalPages) {
            currentPage++;
            renderVendors();
        }
    });

    // Vendor actions

    tableBody.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        const vendor = vendors.find(v => v.id === id);

        if (!vendor) return;

        if (action === "view") {
            openVendorModal(vendor);
            return;
        }

        if (action === "approve") {

            if (!confirm(`Approve ${vendor.name}?`)) return;

            vendor.status = "Approved";

            saveVendors();
            renderVendors();

            showToast("Vendor approved successfully.");
        }

        if (action === "reject") {

            if (!confirm(`Reject the application of ${vendor.name}?`)) return;

            vendor.status = "Rejected";

            saveVendors();
            renderVendors();

            showToast("Vendor application rejected.");
        }

        if (action === "suspend") {

            if (!confirm(`Suspend ${vendor.name}'s account?`)) return;

            vendor.status = "Suspended";

            saveVendors();
            renderVendors();

            showToast("Vendor account suspended.");
        }

        if (action === "activate") {

            if (!confirm(`Reactivate ${vendor.name}'s account?`)) return;

            vendor.status = "Approved";

            saveVendors();
            renderVendors();

            showToast("Vendor account activated.");
        }

    });

    // Vendor details modal

    function openVendorModal(vendor) {

        modalName.textContent = vendor.name;

        modalContent.innerHTML = `

            <div class="vendor-detail-grid">

                <div class="vendor-detail-item">
                    <small>Vendor ID</small>
                    <strong>${escapeHTML(vendor.id)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Account Status</small>
                    <strong>${getStatusBadge(vendor.status)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Business Name</small>
                    <strong>${escapeHTML(vendor.name)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Owner Name</small>
                    <strong>${escapeHTML(vendor.owner)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Email Address</small>
                    <strong>${escapeHTML(vendor.email)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Phone Number</small>
                    <strong>${escapeHTML(vendor.phone)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Service Category</small>
                    <strong>${escapeHTML(vendor.category)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Location</small>
                    <strong>${escapeHTML(vendor.location)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Registration Date</small>
                    <strong>${formatDate(vendor.registered)}</strong>
                </div>

                <div class="vendor-detail-item">
                    <small>Business Description</small>
                    <strong>${escapeHTML(vendor.description)}</strong>
                </div>

            </div>
        `;

        modal.hidden = false;
    }

    function closeModal() {
        modal.hidden = true;
    }

    document.getElementById("closeVendorModal")
        .addEventListener("click", closeModal);

    document.getElementById("closeModalButton")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeModal();
    });

    // Export vendor records as CSV

    document.getElementById("exportVendors")
        .addEventListener("click", () => {

            const headers = [
                "Vendor ID",
                "Vendor Name",
                "Owner",
                "Email",
                "Phone",
                "Category",
                "Location",
                "Registration Date",
                "Status"
            ];

            const rows = vendors.map(v => [
                v.id,
                v.name,
                v.owner,
                v.email,
                v.phone,
                v.category,
                v.location,
                v.registered,
                v.status
            ]);

            const csvCell = value =>
                '"' + String(value ?? "").replace(/"/g, '""') + '"';

            const csv = [headers, ...rows]
                .map(row => row.map(csvCell).join(","))
                .join("\r\n");

            const blob = new Blob(
                ["\uFEFF" + csv],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "YAAVUM-Vendor-Records.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

            showToast("Vendor records exported.");
        });

    // Mobile sidebar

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

    // Initial page rendering

    renderVendors();

});
