/* YAAVUM vendor status page. Replace the demo/localStorage source with an API when backend is ready. */
(function () {
  "use strict";

  const STATUS_STORAGE_KEY = "yaavumVendorApplication";
  const elements = {
    symbol: document.getElementById("statusSymbol"),
    title: document.getElementById("statusTitle"),
    subtitle: document.getElementById("statusSubtitle"),
    badge: document.getElementById("statusBadge"),
    applicationId: document.getElementById("applicationId"),
    businessName: document.getElementById("businessName"),
    submittedDate: document.getElementById("submittedDate"),
    progressLabel: document.getElementById("progressLabel"),
    progressBar: document.getElementById("progressBar"),
    progressFill: document.getElementById("progressFill"),
    timeline: document.getElementById("statusTimeline"),
    message: document.getElementById("statusMessage"),
  };

  const statusConfig = {
    pending: {
      title: "Under review",
      subtitle:
        "Your registration has been received and is waiting for verification.",
      badge: "Pending approval",
      icon: "fa-hourglass-half",
      progress: 50,
      progressText: "2 of 4 steps",
      messageTitle: "What happens next?",
      message:
        "Please allow the YAAVUM team time to review your registration. You may be contacted if additional information is required.",
      messageIcon: "fa-circle-info",
      timeline: ["complete", "current", "upcoming", "upcoming"],
    },
    approved: {
      title: "Registration approved",
      subtitle:
        "Your vendor registration has been approved by the YAAVUM team.",
      badge: "Approved",
      icon: "fa-circle-check",
      progress: 100,
      progressText: "4 of 4 steps",
      messageTitle: "Congratulations!",
      message:
        "Your registration is approved. Follow the next steps shared by YAAVUM to complete or activate your vendor profile.",
      messageIcon: "fa-circle-check",
      timeline: ["complete", "complete", "complete", "complete"],
    },
    rejected: {
      title: "Changes required",
      subtitle: "Your application could not be approved in its current form.",
      badge: "Not approved",
      icon: "fa-circle-xmark",
      progress: 75,
      progressText: "Review completed",
      messageTitle: "Please contact the YAAVUM team",
      message:
        "Check any communication sent to your registered contact details for the reason and next steps. Contact support if you need clarification before submitting an updated application.",
      messageIcon: "fa-circle-exclamation",
      timeline: ["complete", "complete", "current", "upcoming"],
    },
  };

  function readApplicationData() {
    try {
      const stored = localStorage.getItem(STATUS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.warn("Unable to read saved YAAVUM application status:", error);
      return {};
    }
  }

  function getStatus(data) {
    const queryStatus = new URLSearchParams(window.location.search).get(
      "status",
    );
    const requested = (queryStatus || data.status || "pending").toLowerCase();
    return Object.prototype.hasOwnProperty.call(statusConfig, requested)
      ? requested
      : "pending";
  }

  function setTimeline(states) {
    const steps = elements.timeline.querySelectorAll(".timeline-step");
    const markerIcons = {
      complete: "fa-solid fa-check",
      current: "fa-solid fa-clock",
      upcoming: "fa-regular fa-circle",
    };

    steps.forEach((step, index) => {
      const state = states[index] || "upcoming";
      step.classList.remove("is-complete", "is-current");
      if (state === "complete") step.classList.add("is-complete");
      if (state === "current") step.classList.add("is-current");
      const marker = step.querySelector(".timeline-marker i");
      if (marker) marker.className = markerIcons[state];
    });
  }

  function renderStatus() {
    const data = readApplicationData();
    const status = getStatus(data);
    const config = statusConfig[status];

    elements.symbol.innerHTML = '<i class="fa-solid ' + config.icon + '"></i>';
    elements.title.textContent = config.title;
    elements.subtitle.textContent = config.subtitle;
    elements.badge.textContent = config.badge;
    elements.badge.className = "status-badge status-badge-" + status;
    elements.applicationId.textContent = data.applicationId || "Not assigned";
    elements.businessName.textContent = data.businessName || "Not available";

    if (data.submittedAt) {
      const date = new Date(data.submittedAt);
      elements.submittedDate.textContent = Number.isNaN(date.getTime())
        ? String(data.submittedAt)
        : date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
    } else {
      elements.submittedDate.textContent = "Not available";
    }

    elements.progressLabel.textContent = config.progressText;
    elements.progressFill.style.width = config.progress + "%";
    elements.progressBar.setAttribute("aria-valuenow", String(config.progress));
    setTimeline(config.timeline);

    elements.message.className = "status-message status-message-" + status;
    elements.message.innerHTML =
      '<i class="fa-solid ' +
      config.messageIcon +
      '"></i><div><strong></strong><p></p></div>';
    elements.message.querySelector("strong").textContent = config.messageTitle;
    elements.message.querySelector("p").textContent =
      data.reviewNote || config.message;

    if (status === "rejected" && data.reviewNote) {
      elements.message.querySelector("p").textContent =
        data.reviewNote + " " + config.message;
    }
  }

  renderStatus();
})();
