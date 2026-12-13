/* ==========================================
   YAAVUM ADMIN SETTINGS & SUPPORT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const tabs = document.querySelectorAll(".settings-tab");
    const panels = document.querySelectorAll(".settings-panel");

    const toast = document.getElementById("settings-toast");
    const toastMessage = document.getElementById("toast-message");

    const ticketModal = document.getElementById("ticket-modal");
    const confirmationModal = document.getElementById("confirmation-modal");

    const STORAGE_KEY = "yaavum_admin_settings";
    const AUDIT_KEY = "yaavum_admin_audit";
    const TICKET_KEY = "yaavum_support_tickets";

    let currentTicketId = null;
    let confirmationCallback = null;
    let toastTimer = null;

    const DEFAULT_SETTINGS = {

        general: {
            platformName: "YAAVUM",
            tagline: "Every Celebration Finds Its Experts.",
            supportEmail: "support@yaavum.in",
            supportPhone: "",
            website: "https://yaavum.in",
            timezone: "Asia/Kolkata",
            primaryColor: "#65005B",
            accentColor: "#F28A24"
        },

        languages: {
            englishEnabled: true,
            tamilEnabled: true,
            defaultLanguage: "en"
        },

        notifications: {
            emailEnabled: true,
            smsEnabled: true,
            adminAlerts: true,
            enquiryTemplate:
                "Hello {{customer_name}}, your enquiry has been received successfully. Our team will get back to you shortly.",
            vendorTemplate:
                "Congratulations {{vendor_name}}! Your YAAVUM vendor account has been approved."
        },

        categories: {
            vendorApproval: "manual",
            listingStatus: "pending",
            categoryVisibility: "hidden",
            listingLimit: 10
        },

        support: {
            responseTarget: "4",
            defaultPriority: "normal",
            supportEnabled: true
        },

        maintenance: {
            maintenanceMode: false,
            maintenanceMessage:
                "YAAVUM is temporarily unavailable while we improve your experience. Please check back shortly.",
            maintenanceStart: "",
            maintenanceEnd: ""
        }

    };


    /* ==========================================
       LOAD SETTINGS
    ========================================== */

    function getSavedSettings() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return structuredClone(DEFAULT_SETTINGS);
            }

            const parsed = JSON.parse(saved);

            return {
                ...structuredClone(DEFAULT_SETTINGS),
                ...parsed,

                general: {
                    ...DEFAULT_SETTINGS.general,
                    ...parsed.general
                },

                languages: {
                    ...DEFAULT_SETTINGS.languages,
                    ...parsed.languages
                },

                notifications: {
                    ...DEFAULT_SETTINGS.notifications,
                    ...parsed.notifications
                },

                categories: {
                    ...DEFAULT_SETTINGS.categories,
                    ...parsed.categories
                },

                support: {
                    ...DEFAULT_SETTINGS.support,
                    ...parsed.support
                },

                maintenance: {
                    ...DEFAULT_SETTINGS.maintenance,
                    ...parsed.maintenance
                }
            };

        } catch (error) {

            console.error("Unable to load settings:", error);

            return structuredClone(DEFAULT_SETTINGS);

        }

    }


    let settings = getSavedSettings();


    /* ==========================================
       TOAST
    ========================================== */

    function showToast(message) {

        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);

    }


    /* ==========================================
       AUDIT HISTORY
    ========================================== */

    function getAuditHistory() {

        try {

            return JSON.parse(
                localStorage.getItem(AUDIT_KEY)
            ) || [];

        } catch {

            return [];

        }

    }


    function addAudit(activity) {

        const history = getAuditHistory();

        history.unshift({

            activity,

            administrator: "Administrator",

            date: new Date().toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short"
            }),

            status: "Recorded"

        });

        localStorage.setItem(
            AUDIT_KEY,
            JSON.stringify(history.slice(0, 50))
        );

        renderAuditHistory();

    }


    function renderAuditHistory() {

        const tableBody = document.getElementById("audit-table-body");
        const auditCount = document.getElementById("audit-count");

        if (!tableBody) return;

        const history = getAuditHistory();

        if (history.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="4">
                        No activity recorded yet.
                    </td>
                </tr>
            `;

            if (auditCount) {
                auditCount.textContent = "No recorded activity";
            }

            return;

        }

        tableBody.innerHTML = history.map(item => `

            <tr>

                <td>
                    <strong>${escapeHTML(item.activity)}</strong>
                    <small>Admin settings</small>
                </td>

                <td>${escapeHTML(item.administrator)}</td>

                <td>${escapeHTML(item.date)}</td>

                <td>
                    <span class="audit-success">
                        ${escapeHTML(item.status)}
                    </span>
                </td>

            </tr>

        `).join("");

        if (auditCount) {
            auditCount.textContent =
                `Showing ${history.length} recorded activities`;
        }

    }


    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];

        });

    }


    /* ==========================================
       SAVE SETTINGS TO LOCAL STORAGE
    ========================================== */

    function saveSettings() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(settings)
        );

    }


    /* ==========================================
       FORM DATA HELPERS
    ========================================== */

    function getFormData(form) {

        const data = {};

        const elements = form.querySelectorAll(
            "input, select, textarea"
        );

        elements.forEach(element => {

            if (!element.name) return;

            if (element.type === "checkbox") {

                data[element.name] = element.checked;

            } else {

                data[element.name] = element.value;

            }

        });

        return data;

    }


    function populateForm(form, data) {

        Object.entries(data).forEach(([name, value]) => {

            const element = form.elements.namedItem(name);

            if (!element) return;

            if (element.type === "checkbox") {

                element.checked = Boolean(value);

            } else {

                element.value = value ?? "";

            }

        });

    }


    /* ==========================================
       INITIALIZE FORMS
    ========================================== */

    function initializeForms() {

        document.querySelectorAll("[data-form]").forEach(form => {

            const section = form.dataset.form;

            if (settings[section]) {
                populateForm(form, settings[section]);
            }

        });

        updateColorLabels();
        updateLanguageCount();
        updateMaintenanceStatus();

    }


    /* ==========================================
       FORM SUBMISSION
    ========================================== */

    document.querySelectorAll(".settings-form").forEach(form => {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const section = form.dataset.form;

            if (!section || !settings[section]) return;

            if (!form.reportValidity()) return;

            const formData = getFormData(form);

            if (
                section === "languages" &&
                !formData.englishEnabled &&
                !formData.tamilEnabled
            ) {

                showToast("Enable at least one language.");

                return;

            }

            if (
                section === "languages" &&
                (
                    formData.defaultLanguage === "en" &&
                    !formData.englishEnabled
                )
            ) {

                showToast("The default language must be enabled.");

                return;

            }

            if (
                section === "languages" &&
                (
                    formData.defaultLanguage === "ta" &&
                    !formData.tamilEnabled
                )
            ) {

                showToast("The default language must be enabled.");

                return;

            }

            if (
                section === "maintenance" &&
                formData.maintenanceStart &&
                formData.maintenanceEnd &&
                new Date(formData.maintenanceEnd) <=
                new Date(formData.maintenanceStart)
            ) {

                showToast("Maintenance end must be after its start.");

                return;

            }

            if (
                section === "categories" &&
                (
                    Number(formData.listingLimit) < 1 ||
                    Number(formData.listingLimit) > 100
                )
            ) {

                showToast("Listing limit must be between 1 and 100.");

                return;

            }

            const performSave = () => {

                settings[section] = formData;

                saveSettings();

                addAudit(`${getSectionName(section)} updated`);

                updateColorLabels();
                updateLanguageCount();
                updateMaintenanceStatus();

                showToast(
                    `${getSectionName(section)} saved successfully.`
                );

            };

            if (
                section === "maintenance" &&
                formData.maintenanceMode !==
                settings.maintenance.maintenanceMode
            ) {

                openConfirmation(
                    formData.maintenanceMode
                        ? "Activate Maintenance Mode?"
                        : "Deactivate Maintenance Mode?",

                    formData.maintenanceMode
                        ? "This setting will be saved locally. A backend integration is required to affect the live website."
                        : "The maintenance preference will be disabled.",

                    performSave
                );

                return;

            }

            performSave();

        });

    });


    function getSectionName(section) {

        const names = {

            general: "General settings",
            languages: "Language settings",
            notifications: "Notification settings",
            categories: "Category defaults",
            support: "Support settings",
            maintenance: "Maintenance settings"

        };

        return names[section] || "Settings";

    }


    /* ==========================================
       RESET SETTINGS
    ========================================== */

    document.querySelectorAll("[data-reset]").forEach(button => {

        button.addEventListener("click", () => {

            const section = button.dataset.reset;

            if (!DEFAULT_SETTINGS[section]) return;

            openConfirmation(
                "Reset Settings?",
                `This will restore the ${getSectionName(section).toLowerCase()} to its default values.`,

                () => {

                    settings[section] =
                        structuredClone(DEFAULT_SETTINGS[section]);

                    saveSettings();

                    const form = document.querySelector(
                        `[data-form="${section}"]`
                    );

                    if (form) {
                        populateForm(form, settings[section]);
                    }

                    updateColorLabels();
                    updateLanguageCount();
                    updateMaintenanceStatus();

                    addAudit(`${getSectionName(section)} reset`);

                    showToast("Settings restored to default values.");

                }
            );

        });

    });


    /* ==========================================
       SETTINGS TABS
    ========================================== */

    function activateTab(tabName) {

        tabs.forEach(tab => {

            const isActive = tab.dataset.tab === tabName;

            tab.classList.toggle("active", isActive);

            tab.setAttribute(
                "aria-selected",
                String(isActive)
            );

        });

        panels.forEach(panel => {

            panel.classList.toggle(
                "active",
                panel.id === `${tabName}-panel`
            );

        });

        history.replaceState(
            null,
            "",
            `#${tabName}`
        );

    }


    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            activateTab(tab.dataset.tab);

        });

    });


    const initialTab = window.location.hash.replace("#", "");

    if (
        initialTab &&
        document.getElementById(`${initialTab}-panel`)
    ) {

        activateTab(initialTab);

    }


    /* ==========================================
       COLOR INPUT LABELS
    ========================================== */

    function updateColorLabels() {

        const primary = document.getElementById("primary-color");
        const accent = document.getElementById("accent-color");

        const primaryLabel = document.getElementById(
            "primary-color-value"
        );

        const accentLabel = document.getElementById(
            "accent-color-value"
        );

        if (primary && primaryLabel) {
            primaryLabel.textContent = primary.value.toUpperCase();
        }

        if (accent && accentLabel) {
            accentLabel.textContent = accent.value.toUpperCase();
        }

    }


    document.querySelectorAll('input[type="color"]').forEach(input => {

        input.addEventListener("input", updateColorLabels);

    });


    /* ==========================================
       LANGUAGE COUNT
    ========================================== */

    function updateLanguageCount() {

        const countElement = document.getElementById(
            "active-language-count"
        );

        if (!countElement) return;

        const languageSettings = settings.languages;

        let count = 0;

        if (languageSettings.englishEnabled) count++;
        if (languageSettings.tamilEnabled) count++;

        countElement.textContent = count;

    }


    /* ==========================================
       MAINTENANCE STATUS
    ========================================== */

    function updateMaintenanceStatus() {

        const heading = document.getElementById(
            "maintenance-heading"
        );

        const description = document.getElementById(
            "maintenance-description"
        );

        const status = document.getElementById(
            "platform-status"
        );

        const maintenanceInput = document.getElementById(
            "maintenance-mode"
        );

        const enabled = settings.maintenance.maintenanceMode;

        if (heading) {

            heading.textContent = enabled
                ? "Maintenance Mode Enabled"
                : "Platform is Operational";

        }

        if (description) {

            description.textContent = enabled
                ? "Maintenance mode is enabled in the saved local configuration."
                : "Customers and vendors can currently access the platform.";

        }

        if (status) {

            status.textContent = enabled
                ? "Maintenance"
                : "Active";

        }

        if (maintenanceInput) {
            maintenanceInput.checked = enabled;
        }

    }


    /* ==========================================
       CONFIRMATION MODAL
    ========================================== */

    function openConfirmation(title, message, callback) {

        const titleElement = document.getElementById(
            "confirmation-title"
        );

        const messageElement = document.getElementById(
            "confirmation-message"
        );

        if (!confirmationModal) return;

        titleElement.textContent = title;
        messageElement.textContent = message;

        confirmationCallback = callback;

        confirmationModal.classList.add("show");

    }


    function closeConfirmation() {

        confirmationModal.classList.remove("show");

        confirmationCallback = null;

    }


    document.getElementById("cancel-confirmation")
        ?.addEventListener("click", closeConfirmation);


    document.querySelectorAll("[data-close-confirmation]")
        .forEach(element => {

            element.addEventListener("click", closeConfirmation);

        });


    document.getElementById("confirm-action")
        ?.addEventListener("click", () => {

            if (typeof confirmationCallback === "function") {
                confirmationCallback();
            }

            closeConfirmation();

        });


    /* ==========================================
       SUPPORT TICKETS
    ========================================== */

    const DEFAULT_TICKETS = [

        {
            id: "YSP1024",
            customer: "Arun Kumar",
            subject: "Booking Assistance",
            priority: "Urgent",
            status: "Pending"
        },

        {
            id: "YSP1023",
            customer: "Priya S",
            subject: "Vendor Enquiry",
            priority: "High",
            status: "In Progress"
        },

        {
            id: "YSP1022",
            customer: "Mohammed R",
            subject: "Account Assistance",
            priority: "Normal",
            status: "Pending"
        }

    ];


    function getTickets() {

        try {

            const saved = localStorage.getItem(TICKET_KEY);

            return saved
                ? JSON.parse(saved)
                : structuredClone(DEFAULT_TICKETS);

        } catch {

            return structuredClone(DEFAULT_TICKETS);

        }

    }


    let tickets = getTickets();


    function saveTickets() {

        localStorage.setItem(
            TICKET_KEY,
            JSON.stringify(tickets)
        );

    }


    function updateTicketCount() {

        const countElement = document.getElementById(
            "open-ticket-count"
        );

        if (!countElement) return;

        const openCount = tickets.filter(ticket => {

            return ticket.status !== "Resolved";

        }).length;

        countElement.textContent = openCount;

        const queueCount = document.querySelector(".queue-count");

        if (queueCount) {

            queueCount.innerHTML = `
                <i data-lucide="circle-dot"></i>
                ${openCount} Open Tickets
            `;

            refreshIcons();

        }

    }


    function openTicket(ticketId) {

        const ticket = tickets.find(
            item => item.id === ticketId
        );

        if (!ticket) return;

        currentTicketId = ticketId;

        document.getElementById(
            "ticket-modal-title"
        ).textContent = `Ticket #${ticket.id}`;

        document.getElementById(
            "ticket-modal-description"
        ).textContent =
            `${ticket.customer} — ${ticket.subject}. Priority: ${ticket.priority}. Current status: ${ticket.status}.`;

        document.getElementById(
            "ticket-status-select"
        ).value = ticket.status;

        ticketModal.classList.add("show");

    }


    document.querySelectorAll("[data-ticket]").forEach(button => {

        button.addEventListener("click", () => {

            openTicket(button.dataset.ticket);

        });

    });


    document.getElementById("update-ticket")
        ?.addEventListener("click", () => {

            if (!currentTicketId) return;

            const ticket = tickets.find(
                item => item.id === currentTicketId
            );

            if (!ticket) return;

            const newStatus = document.getElementById(
                "ticket-status-select"
            ).value;

            ticket.status = newStatus;

            saveTickets();

            renderTickets();

            updateTicketCount();

            addAudit(`Support ticket #${ticket.id} updated`);

            closeTicketModal();

            showToast("Support ticket updated successfully.");

        });


    function renderTickets() {

        const tbody = document.querySelector(".support-table tbody");

        if (!tbody) return;

        tbody.innerHTML = tickets.map(ticket => {

            const priorityClass = ticket.priority.toLowerCase();

            const statusClass = ticket.status === "In Progress"
                ? "progress"
                : ticket.status === "Resolved"
                    ? "resolved"
                    : "pending";

            return `

                <tr>

                    <td>#${escapeHTML(ticket.id)}</td>

                    <td>${escapeHTML(ticket.customer)}</td>

                    <td>${escapeHTML(ticket.subject)}</td>

                    <td>
                        <span class="priority ${priorityClass}">
                            ${escapeHTML(ticket.priority)}
                        </span>
                    </td>

                    <td>
                        <span class="ticket-status ${statusClass}">
                            ${escapeHTML(ticket.status)}
                        </span>
                    </td>

                    <td>
                        <button
                            class="ticket-view-btn"
                            data-ticket="${escapeHTML(ticket.id)}"
                            type="button"
                        >
                            View
                        </button>
                    </td>

                </tr>

            `;

        }).join("");

        tbody.querySelectorAll("[data-ticket]").forEach(button => {

            button.addEventListener("click", () => {
                openTicket(button.dataset.ticket);
            });

        });

    }


    function closeTicketModal() {

        ticketModal.classList.remove("show");

        currentTicketId = null;

    }


    document.querySelectorAll("[data-close-modal]")
        .forEach(element => {

            element.addEventListener("click", closeTicketModal);

        });


    /* ==========================================
       CLEAR AUDIT HISTORY
    ========================================== */

    document.getElementById("clear-audit")
        ?.addEventListener("click", () => {

            openConfirmation(
                "Clear Audit History?",
                "This will delete locally stored audit entries from this browser.",

                () => {

                    localStorage.removeItem(AUDIT_KEY);

                    renderAuditHistory();

                    showToast("Local audit history cleared.");

                }
            );

        });


    /* ==========================================
       SIDEBAR MOBILE TOGGLE
    ========================================== */

    const sidebar = document.getElementById("sidebar");

    const menuToggle = document.getElementById("menu-toggle");

    const sidebarOverlay = document.getElementById(
        "sidebar-overlay"
    );


    function closeSidebar() {

        sidebar?.classList.remove("active");

        sidebarOverlay?.classList.remove("active");

    }


    menuToggle?.addEventListener("click", () => {

        sidebar?.classList.toggle("active");

        sidebarOverlay?.classList.toggle("active");

    });


    sidebarOverlay?.addEventListener("click", closeSidebar);


    /* ==========================================
       GLOBAL SEARCH
    ========================================== */

    const searchInput = document.getElementById("global-search");

    searchInput?.addEventListener("input", () => {

        const query = searchInput.value.trim().toLowerCase();

        if (!query) return;

        const matchingTab = [...tabs].find(tab => {

            return tab.textContent.toLowerCase().includes(query);

        });

        if (matchingTab) {

            activateTab(matchingTab.dataset.tab);

        }

    });


    /* ==========================================
       KEYBOARD SHORTCUT
    ========================================== */

    document.addEventListener("keydown", event => {

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            searchInput?.focus();

        }

        if (event.key === "Escape") {

            closeTicketModal();
            closeConfirmation();
            closeSidebar();

        }

    });


    /* ==========================================
       CURRENT YEAR
    ========================================== */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ==========================================
       LUCIDE ICONS
    ========================================== */

    function refreshIcons() {

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }


    /* ==========================================
       INITIALIZE PAGE
    ========================================== */

    initializeForms();

    renderTickets();

    updateTicketCount();

    renderAuditHistory();

    refreshIcons();

    addAudit("Admin settings page accessed");

});