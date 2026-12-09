/* YAAVUM Vendor Registration form interactions and front-end validation. */
(() => {
  "use strict";
  const form = document.getElementById("vendorRegistrationForm");
  if (!form) return;

  const feedback = document.getElementById("formFeedback");
  const description = document.getElementById("businessDescription");
  const descriptionCount = document.getElementById("descriptionCount");
  const otherServiceWrap = document.getElementById("otherServiceWrap");
  const otherService = document.getElementById("otherService");
  const otherServiceCheckbox = [
    ...form.querySelectorAll('input[name="services"]'),
  ].find((item) => item.value === "Other Celebration Services");

  const setError = (field, message) => {
    const holder = field.closest(".form-field");
    const error = holder && holder.querySelector(".field-error");
    if (error) error.textContent = message || "";
    field.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validatePhone = (field, required = false) => {
    const value = field.value.trim();
    if (!value && !required) {
      setError(field, "");
      return true;
    }
    if (!/^\d{10}$/.test(value)) {
      setError(field, "Enter a valid 10-digit mobile number.");
      return false;
    }
    setError(field, "");
    return true;
  };

  const validateField = (field) => {
    const value = field.value.trim();
    if (field.required && !value) {
      setError(field, "This field is required.");
      return false;
    }
    if (
      field.type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      setError(field, "Enter a valid email address.");
      return false;
    }
    if (field.type === "url" && value) {
      try {
        const parsed = new URL(value);
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
      } catch (_) {
        setError(field, "Enter a valid link beginning with https://");
        return false;
      }
    }
    if (field.id === "pincode" && value && !/^\d{6}$/.test(value)) {
      setError(field, "Enter a valid 6-digit PIN code.");
      return false;
    }
    if (field.id === "phone") return validatePhone(field, true);
    if (["alternatePhone", "whatsapp"].includes(field.id))
      return validatePhone(field, false);
    setError(field, "");
    return true;
  };

  const updateOtherService = () => {
    const active = Boolean(
      otherServiceCheckbox && otherServiceCheckbox.checked,
    );
    otherServiceWrap.hidden = !active;
    otherService.required = active;
    if (!active) setError(otherService, "");
  };

  const updateDescriptionCount = () => {
    descriptionCount.textContent = `${description.value.length} / 1000`;
  };
  description.addEventListener("input", updateDescriptionCount);
  updateDescriptionCount();
  otherServiceCheckbox.addEventListener("change", updateOtherService);
  updateOtherService();

  form
    .querySelectorAll('input:not([type="checkbox"]), select, textarea')
    .forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("change", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = true;
    feedback.className = "form-feedback";
    const fields = [
      ...form.querySelectorAll(
        "input[required], select[required], textarea[required]",
      ),
    ];
    let valid = fields.reduce(
      (result, field) => validateField(field) && result,
      true,
    );

    const services = form.querySelectorAll('input[name="services"]:checked');
    const events = form.querySelectorAll('input[name="events"]:checked');
    const servicesError = document.getElementById("servicesError");
    const eventsError = document.getElementById("eventsError");
    const termsError = document.getElementById("termsError");
    servicesError.textContent = services.length
      ? ""
      : "Select at least one service.";
    eventsError.textContent = events.length
      ? ""
      : "Select at least one event category.";
    termsError.textContent = document.getElementById("agreeTerms").checked
      ? ""
      : "Please accept the terms to continue.";
    if (
      !services.length ||
      !events.length ||
      !document.getElementById("agreeTerms").checked
    )
      valid = false;

    if (otherServiceCheckbox.checked && !otherService.value.trim()) {
      setError(otherService, "Please specify your other service.");
      valid = false;
    }

    if (!valid) {
      const firstInvalid =
        form.querySelector('[aria-invalid="true"]') ||
        (!services.length
          ? document.getElementById("serviceChoices")
          : !events.length
            ? document.getElementById("eventChoices")
            : document.getElementById("agreeTerms"));
      if (firstInvalid)
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      feedback.hidden = false;
      feedback.classList.add("error");
      feedback.textContent =
        "Please review the highlighted fields and complete all required selections.";
      return;
    }

    // Front-end demonstration only: connect this form to your backend/API to persist registrations.
    const formData = new FormData(form);
    const selectedServices = formData.getAll("services");
    const selectedEvents = formData.getAll("events");
    console.info("YAAVUM vendor registration form is valid.", {
      businessName: formData.get("businessName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      district: formData.get("district"),
      services: selectedServices,
      eventCategories: selectedEvents,
    });
    feedback.hidden = false;
    feedback.classList.add("success");
    feedback.textContent =
      "Your details passed the form checks. This page is currently a front-end form only, so your registration has not been saved or sent for verification yet. Connect the form to your backend/API to complete submission.";
    feedback.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Keep the registration link highlighted in the shared navigation.
  document
    .querySelectorAll(".nav-links a, .nav-actions a, .mobile-auth a")
    .forEach((link) => {
      if (link.getAttribute("href") === "vendor-register.html")
        link.classList.add("active");
    });
})();
// =====================================
// BUSINESS LOGO UPLOAD
// =====================================

const logoUploadBox = document.getElementById("logoUploadBox");
const businessLogo = document.getElementById("businessLogo");
const logoUploadContent = document.getElementById("logoUploadContent");
const logoPreviewContainer = document.getElementById("logoPreviewContainer");
const logoPreview = document.getElementById("logoPreview");
const logoFileName = document.getElementById("logoFileName");
const removeLogo = document.getElementById("removeLogo");
const logoError = document.getElementById("logoError");

let selectedLogoFile = null;

// Open file browser
logoUploadBox.addEventListener("click", (event) => {
  if (event.target.closest("#removeLogo")) return;

  businessLogo.click();
});

// File selection
businessLogo.addEventListener("change", function () {
  if (this.files.length > 0) {
    handleLogoUpload(this.files[0]);
  }
});

// Drag over
logoUploadBox.addEventListener("dragover", function (event) {
  event.preventDefault();
  this.classList.add("drag-over");
});

// Drag leave
logoUploadBox.addEventListener("dragleave", function () {
  this.classList.remove("drag-over");
});

// Drop file
logoUploadBox.addEventListener("drop", function (event) {
  event.preventDefault();
  this.classList.remove("drag-over");

  const file = event.dataTransfer.files[0];

  if (file) {
    handleLogoUpload(file);
  }
});

// Validate and preview
function handleLogoUpload(file) {
  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

  const maxSize = 5 * 1024 * 1024;

  logoError.textContent = "";

  if (!allowedTypes.includes(file.type)) {
    logoError.textContent = "Please upload a PNG, JPG or WEBP image.";

    return;
  }

  if (file.size > maxSize) {
    logoError.textContent = "File size must not exceed 5 MB.";

    return;
  }

  selectedLogoFile = file;

  // Keep the selected file in the input
  const dataTransfer = new DataTransfer();
  dataTransfer.items.add(file);
  businessLogo.files = dataTransfer.files;

  const imageURL = URL.createObjectURL(file);

  logoPreview.src = imageURL;
  logoFileName.textContent = file.name;

  logoUploadContent.style.display = "none";
  logoPreviewContainer.classList.add("active");
}

// Remove selected logo
removeLogo.addEventListener("click", function (event) {
  event.stopPropagation();

  selectedLogoFile = null;

  businessLogo.value = "";
  logoPreview.src = "";

  logoUploadContent.style.display = "block";
  logoPreviewContainer.classList.remove("active");

  logoError.textContent = "";
});
