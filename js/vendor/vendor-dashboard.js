// =====================================
// YAAVUM VENDOR DASHBOARD
// =====================================

document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // FOOTER CURRENT YEAR
  // =====================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // =====================================
  // DASHBOARD ELEMENTS
  // =====================================

  const enquiryTableBody = document.getElementById("enquiryTableBody");

  const enquiryFilter = document.getElementById("enquiryFilter");

  const noEnquiries = document.getElementById("noEnquiries");

  // =====================================
  // ENQUIRY FILTER
  // =====================================

  function filterEnquiries() {
    const selectedStatus = enquiryFilter.value;

    const rows = enquiryTableBody.querySelectorAll("tr");

    let visibleCount = 0;

    rows.forEach(function (row) {
      const rowStatus = row.getAttribute("data-status");

      if (selectedStatus === "all" || selectedStatus === rowStatus) {
        row.style.display = "";

        visibleCount++;
      } else {
        row.style.display = "none";
      }
    });

    // Show message when no enquiries match
    if (visibleCount === 0) {
      noEnquiries.style.display = "block";
    } else {
      noEnquiries.style.display = "none";
    }
  }

  if (enquiryFilter && enquiryTableBody) {
    enquiryFilter.addEventListener("change", filterEnquiries);
  }

  // =====================================
  // UPDATE DASHBOARD COUNTERS
  // =====================================

  function updateCounter(elementId, change) {
    const element = document.getElementById(elementId);

    if (!element) {
      return;
    }

    const currentValue = parseInt(element.textContent, 10) || 0;

    const newValue = Math.max(0, currentValue + change);

    element.textContent = String(newValue).padStart(2, "0");
  }

  // =====================================
  // ACCEPT AND REJECT ENQUIRIES
  // =====================================

  if (enquiryTableBody) {
    enquiryTableBody.addEventListener("click", function (event) {
      const clickedButton = event.target;

      const isAccept = clickedButton.classList.contains("accept-btn");

      const isReject = clickedButton.classList.contains("reject-btn");

      if (!isAccept && !isReject) {
        return;
      }

      const row = clickedButton.closest("tr");

      if (!row || row.getAttribute("data-status") !== "Pending") {
        return;
      }

      const statusCell = row.querySelector(".status-badge");

      const actionCell = row.querySelector(".action-cell");

      if (!statusCell || !actionCell) {
        return;
      }

      if (isAccept) {
        // Change enquiry status to accepted
        row.setAttribute("data-status", "Accepted");

        statusCell.textContent = "Accepted";

        statusCell.className = "status-badge accepted";

        // Update dashboard counters
        updateCounter("pendingEnquiries", -1);

        updateCounter("acceptedEnquiries", 1);
      }

      if (isReject) {
        // Change enquiry status to rejected
        row.setAttribute("data-status", "Rejected");

        statusCell.textContent = "Rejected";

        statusCell.className = "status-badge rejected";

        // Update pending counter
        updateCounter("pendingEnquiries", -1);
      }

      // Remove action buttons after responding
      actionCell.innerHTML = '<span class="action-completed">Responded</span>';

      // Refresh the selected filter
      filterEnquiries();
    });
  }
});
