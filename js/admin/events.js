/* =====================================================
   YAAVUM ADMIN — MANAGE EVENTS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "yaavum_admin_events";
  const ITEMS_PER_PAGE = 6;

  const defaultEvents = [
    {
      id: 1,
      name: "Wedding Celebration",
      type: "Wedding",
      description:
        "Traditional and modern wedding celebrations, including complete wedding arrangements.",
      status: "Active",
      createdAt: "2026-11-01",
    },
    {
      id: 2,
      name: "Engagement Ceremony",
      type: "Wedding",
      description:
        "Engagement functions, ring ceremonies and pre-wedding celebrations.",
      status: "Active",
      createdAt: "2026-11-03",
    },
    {
      id: 3,
      name: "Birthday Party",
      type: "Personal",
      description:
        "Birthday parties for children and adults with decoration and entertainment.",
      status: "Active",
      createdAt: "2026-11-05",
    },
    {
      id: 4,
      name: "Corporate Events",
      type: "Corporate",
      description:
        "Corporate meetings, conferences, business events and company celebrations.",
      status: "Active",
      createdAt: "2026-11-07",
    },
    {
      id: 5,
      name: "Baby Shower",
      type: "Personal",
      description:
        "Baby shower functions, traditional celebrations and family gatherings.",
      status: "Active",
      createdAt: "2026-11-09",
    },
    {
      id: 6,
      name: "Cultural Festival",
      type: "Cultural",
      description:
        "Cultural programs, traditional festivals and community celebrations.",
      status: "Inactive",
      createdAt: "2026-11-11",
    },
    {
      id: 7,
      name: "Housewarming Ceremony",
      type: "Personal",
      description:
        "Housewarming functions, grihapravesam and new home celebrations.",
      status: "Active",
      createdAt: "2026-11-13",
    },
    {
      id: 8,
      name: "Reception",
      type: "Wedding",
      description:
        "Wedding receptions, guest hospitality and reception arrangements.",
      status: "Inactive",
      createdAt: "2026-11-15",
    },
  ];

  // DOM ELEMENTS
  const tableBody = document.getElementById("eventTableBody");
  const eventSearch = document.getElementById("eventSearch");
  const topSearch = document.getElementById("topSearch");
  const statusFilter = document.getElementById("statusFilter");
  const typeFilter = document.getElementById("typeFilter");

  const eventModal = document.getElementById("eventModal");
  const deleteModal = document.getElementById("deleteModal");
  const eventForm = document.getElementById("eventForm");

  const eventEmpty = document.getElementById("eventEmpty");
  const pagination = document.getElementById("eventPagination");

  let events = loadEvents();
  let currentPage = 1;
  let deleteTargetId = null;
  let toastTimer = null;

  // STORAGE
  function loadEvents() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.error("Could not load event data:", error);
    }

    return [...defaultEvents];
  }

  function saveEvents() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch (error) {
      console.error("Could not save event data:", error);
      showToast("Unable to save data in this browser.");
    }
  }

  // SECURITY: ESCAPE USER-ENTERED HTML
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

  function formatDate(dateString) {
    if (!dateString) return "—";

    const date = new Date(dateString + "T00:00:00");

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function getEventIcon(type) {
    const icons = {
      Wedding: "♥",
      Personal: "✧",
      Corporate: "▣",
      Cultural: "❖",
    };

    return icons[type] || "▣";
  }

  // STATISTICS
  function updateStatistics() {
    const total = events.length;
    const active = events.filter((event) => event.status === "Active").length;
    const inactive = events.filter(
      (event) => event.status === "Inactive",
    ).length;
    const types = new Set(events.map((event) => event.type)).size;

    document.getElementById("totalEvents").textContent = total;
    document.getElementById("activeEvents").textContent = active;
    document.getElementById("inactiveEvents").textContent = inactive;
    document.getElementById("eventTypes").textContent = types;
  }

  // FILTERING
  function getFilteredEvents() {
    const searchTerm = eventSearch.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedType = typeFilter.value;

    return events.filter((event) => {
      const matchesSearch =
        event.name.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.type.toLowerCase().includes(searchTerm);

      const matchesStatus =
        selectedStatus === "all" || event.status === selectedStatus;

      const matchesType = selectedType === "all" || event.type === selectedType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }

  // RENDER TABLE
  function renderEvents() {
    updateStatistics();

    const filteredEvents = getFilteredEvents();

    const totalPages = Math.max(
      1,
      Math.ceil(filteredEvents.length / ITEMS_PER_PAGE),
    );

    if (currentPage > totalPages) {
      currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const visibleEvents = filteredEvents.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );

    tableBody.innerHTML = visibleEvents
      .map(
        (event) => `
            <tr>
                <td>
                    <div class="event-name-cell">
                        <div class="event-category-icon">
                            ${getEventIcon(event.type)}
                        </div>
                        <div class="event-name-copy">
                            <strong>${escapeHTML(event.name)}</strong>
                            <small>ID: YEV-${String(event.id).padStart(3, "0")}</small>
                        </div>
                    </div>
                </td>

                <td>
                    <span class="event-type-label">
                        ${escapeHTML(event.type)}
                    </span>
                </td>

                <td class="event-description-cell">
                    ${escapeHTML(event.description)}
                </td>

                <td>
                    <span class="event-status ${event.status === "Active" ? "active" : "inactive"}">
                        ${escapeHTML(event.status)}
                    </span>
                </td>

                <td>${formatDate(event.createdAt)}</td>

                <td>
                    <div class="event-actions">
                        <button class="event-action-btn"
                                data-action="edit"
                                data-id="${event.id}"
                                title="Edit event"
                                aria-label="Edit ${escapeHTML(event.name)}">
                            ✎
                        </button>

                        <button class="event-action-btn"
                                data-action="toggle"
                                data-id="${event.id}"
                                title="${event.status === "Active" ? "Deactivate" : "Activate"} event"
                                aria-label="${event.status === "Active" ? "Deactivate" : "Activate"} ${escapeHTML(event.name)}">
                            ${event.status === "Active" ? "◷" : "✓"}
                        </button>

                        <button class="event-action-btn delete"
                                data-action="delete"
                                data-id="${event.id}"
                                title="Delete event"
                                aria-label="Delete ${escapeHTML(event.name)}">
                            ×
                        </button>
                    </div>
                </td>
            </tr>
        `,
      )
      .join("");

    eventEmpty.hidden = filteredEvents.length !== 0;

    document.querySelector(".event-table-wrap").style.display =
      filteredEvents.length ? "block" : "none";

    document.querySelector(".event-table-footer").style.display =
      filteredEvents.length ? "flex" : "none";

    document.getElementById("eventResultCount").textContent =
      `${filteredEvents.length} ${filteredEvents.length === 1 ? "category" : "categories"}`;

    document.getElementById("eventShowing").textContent = filteredEvents.length
      ? `Showing ${startIndex + 1}–${Math.min(startIndex + ITEMS_PER_PAGE, filteredEvents.length)} of ${filteredEvents.length} categories`
      : "Showing 0 categories";

    renderPagination(totalPages);
  }

  // PAGINATION
  function renderPagination(totalPages) {
    let html = `
            <button class="event-page-btn"
                    data-page="${currentPage - 1}"
                    ${currentPage === 1 ? "disabled" : ""}>
                ‹
            </button>
        `;

    for (let page = 1; page <= totalPages; page++) {
      html += `
                <button class="event-page-btn ${page === currentPage ? "active" : ""}"
                        data-page="${page}">
                    ${page}
                </button>
            `;
    }

    html += `
            <button class="event-page-btn"
                    data-page="${currentPage + 1}"
                    ${currentPage === totalPages ? "disabled" : ""}>
                ›
            </button>
        `;

    pagination.innerHTML = html;
  }

  pagination.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");

    if (!button || button.disabled) return;

    const page = Number(button.dataset.page);

    if (page < 1) return;

    currentPage = page;
    renderEvents();
  });

  // OPEN ADD MODAL
  function openAddModal() {
    eventForm.reset();

    document.getElementById("eventId").value = "";
    document.getElementById("eventModalTitle").textContent =
      "Add Event Category";
    document.getElementById("saveEventBtn").textContent = "Save Event Category";
    document.getElementById("eventStatus").value = "Active";

    updateDescriptionCount();
    openModal(eventModal);
    document.getElementById("eventName").focus();
  }

  // OPEN EDIT MODAL
  function openEditModal(id) {
    const event = events.find((item) => item.id === id);

    if (!event) return;

    document.getElementById("eventId").value = event.id;
    document.getElementById("eventName").value = event.name;
    document.getElementById("eventType").value = event.type;
    document.getElementById("eventDescription").value = event.description;
    document.getElementById("eventStatus").value = event.status;

    document.getElementById("eventModalTitle").textContent =
      "Edit Event Category";
    document.getElementById("saveEventBtn").textContent =
      "Update Event Category";

    updateDescriptionCount();
    openModal(eventModal);
    document.getElementById("eventName").focus();
  }

  // MODAL HELPERS
  function openModal(modal) {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".event-modal-backdrop.show")) {
      document.body.style.overflow = "";
    }
  }

  // SAVE EVENT
  eventForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const idValue = document.getElementById("eventId").value;
    const name = document.getElementById("eventName").value.trim();
    const type = document.getElementById("eventType").value;
    const description = document
      .getElementById("eventDescription")
      .value.trim();
    const status = document.getElementById("eventStatus").value;

    if (!name || !type || !description) {
      showToast("Please complete all required fields.");
      return;
    }

    const duplicate = events.find(
      (item) =>
        item.name.toLowerCase() === name.toLowerCase() &&
        String(item.id) !== idValue,
    );

    if (duplicate) {
      showToast("An event category with this name already exists.");
      document.getElementById("eventName").focus();
      return;
    }

    if (idValue) {
      const existingEvent = events.find((item) => item.id === Number(idValue));

      if (!existingEvent) return;

      existingEvent.name = name;
      existingEvent.type = type;
      existingEvent.description = description;
      existingEvent.status = status;

      showToast("Event category updated successfully.");
    } else {
      const newEvent = {
        id: Date.now(),
        name,
        type,
        description,
        status,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      events.unshift(newEvent);
      currentPage = 1;

      showToast("New event category added successfully.");
    }

    saveEvents();
    renderEvents();
    closeModal(eventModal);
  });

  // DELETE EVENT
  function openDeleteModal(id) {
    const event = events.find((item) => item.id === id);

    if (!event) return;

    deleteTargetId = id;

    document.getElementById("deleteMessage").textContent =
      `Are you sure you want to delete "${event.name}"? This action cannot be undone.`;

    openModal(deleteModal);
  }

  document.getElementById("confirmDelete").addEventListener("click", () => {
    if (deleteTargetId === null) return;

    events = events.filter((event) => event.id !== deleteTargetId);

    saveEvents();
    renderEvents();

    deleteTargetId = null;
    closeModal(deleteModal);

    showToast("Event category deleted successfully.");
  });

  // ACTIVATE / DEACTIVATE EVENT
  function toggleEventStatus(id) {
    const event = events.find((item) => item.id === id);

    if (!event) return;

    event.status = event.status === "Active" ? "Inactive" : "Active";

    saveEvents();
    renderEvents();

    showToast(
      event.status === "Active"
        ? "Event category activated."
        : "Event category deactivated.",
    );
  }

  // TABLE ACTIONS
  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit") {
      openEditModal(id);
    }

    if (action === "delete") {
      openDeleteModal(id);
    }

    if (action === "toggle") {
      toggleEventStatus(id);
    }
  });

  // SEARCH AND FILTERS
  function applyFilters() {
    currentPage = 1;
    renderEvents();
  }

  eventSearch.addEventListener("input", applyFilters);
  statusFilter.addEventListener("change", applyFilters);
  typeFilter.addEventListener("change", applyFilters);

  topSearch.addEventListener("input", () => {
    eventSearch.value = topSearch.value;
    applyFilters();
  });

  // DESCRIPTION CHARACTER COUNT
  const descriptionInput = document.getElementById("eventDescription");

  function updateDescriptionCount() {
    document.getElementById("descriptionCount").textContent =
      descriptionInput.value.length;
  }

  descriptionInput.addEventListener("input", updateDescriptionCount);

  // BUTTON EVENTS
  document
    .getElementById("addEventBtn")
    .addEventListener("click", openAddModal);

  document
    .getElementById("emptyAddBtn")
    .addEventListener("click", openAddModal);

  document
    .getElementById("closeEventModal")
    .addEventListener("click", () => closeModal(eventModal));

  document
    .getElementById("cancelEvent")
    .addEventListener("click", () => closeModal(eventModal));

  document.getElementById("cancelDelete").addEventListener("click", () => {
    deleteTargetId = null;
    closeModal(deleteModal);
  });

  // CLOSE MODALS WHEN CLICKING OUTSIDE
  [eventModal, deleteModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal);
        deleteTargetId = null;
      }
    });
  });

  // ESCAPE KEY
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(eventModal);
      closeModal(deleteModal);
      deleteTargetId = null;
    }
  });

  // CSV EXPORT
  document.getElementById("exportEvents").addEventListener("click", () => {
    if (!events.length) {
      showToast("There are no event categories to export.");
      return;
    }

    const headers = [
      "Event ID",
      "Event Name",
      "Event Type",
      "Description",
      "Status",
      "Created Date",
    ];

    const rows = events.map((event) => [
      event.id,
      event.name,
      event.type,
      event.description,
      event.status,
      event.createdAt,
    ]);

    const csvCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(csvCell).join(","),
      ...rows.map((row) => row.map(csvCell).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "yaavum-event-categories.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast("Event categories exported successfully.");
  });

  // MOBILE SIDEBAR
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

  // TOAST MESSAGE
  function showToast(message) {
    const toast = document.getElementById("eventToast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // INITIAL PAGE LOAD
  renderEvents();
});
