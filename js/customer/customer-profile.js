/* =========================================================
   YAAVUM CUSTOMER PROFILE — COMPLETE JAVASCRIPT
   Profile Editing | Photo Upload | Validation | Save
   Demo Mode | API Integration | Account Security
========================================================= */

(() => {
  "use strict";

  /* =====================================================
       CONFIGURATION
    ===================================================== */

  const API_BASE = "/api/customer";
  const DEMO_KEY = "yaavumCustomerProfileDemo";

  const DEFAULT_AVATAR =
    "https://ui-avatars.com/api/?name=YAAVUM+Customer&background=65005B&color=fff&size=180";

  const $ = (id) => document.getElementById(id);

  /* =====================================================
       DOM ELEMENTS
    ===================================================== */

  const form = $("profileForm");
  const fields = $("profileFields");
  const editButton = $("editButton");
  const actions = $("formActions");

  const successNotice = $("successNotice");
  const errorNotice = $("errorNotice");

  const avatarInput = $("avatarInput");
  const avatarPreview = $("avatarPreview");
  const avatarEditButton = $("avatarEditButton");

  /* Stop if the required profile form is missing */
  if (!form || !fields) {
    console.error("YAAVUM Profile: Required form elements not found.");
    return;
  }

  /* =====================================================
       STATE
    ===================================================== */

  let original = null;
  let demoMode = false;
  let avatarData = "";

  /* =====================================================
       DEFAULT CUSTOMER DATA
    ===================================================== */

  const defaults = {
    fullName: "YAAVUM Customer",
    email: "customer@example.com",
    phone: "",
    location: "Chennai",
    address: "",
    emailVerified: false,
    phoneVerified: false,
    avatar: "",
  };

  /* =====================================================
       PROFILE DATA FUNCTIONS
    ===================================================== */

  function readForm() {
    return {
      fullName: $("fullName").value.trim(),
      email: $("email").value.trim(),
      phone: $("phone").value.trim(),
      location: $("location").value.trim(),
      address: $("address").value.trim(),
    };
  }

  function fillForm(data) {
    ["fullName", "email", "phone", "location", "address"].forEach((key) => {
      if ($(key)) {
        $(key).value = data[key] || "";
      }
    });

    /* Update customer sidebar details */

    $("summaryName").textContent = data.fullName || "Your Name";

    $("summaryEmail").textContent = data.email || "Add your email address";

    /* Email verification */

    if ($("emailVerified")) {
      $("emailVerified").classList.toggle("unverified", !data.emailVerified);

      $("emailVerified").textContent = data.emailVerified
        ? "✓ Verified"
        : "Not verified";
    }

    /* Phone verification */

    if ($("phoneVerified")) {
      $("phoneVerified").classList.toggle("unverified", !data.phoneVerified);

      $("phoneVerified").textContent = data.phoneVerified
        ? "✓ Verified"
        : "Not verified";
    }

    /* Restore profile picture */

    if (avatarPreview) {
      avatarPreview.src = data.avatar || DEFAULT_AVATAR;

      avatarData = data.avatar || "";
    }
  }

  /* =====================================================
       EDITING MODE
    ===================================================== */

  function setEditing(enabled) {
    fields.disabled = !enabled;

    if (actions) {
      actions.hidden = !enabled;
    }

    if (editButton) {
      editButton.hidden = enabled;
    }

    if (avatarInput) {
      avatarInput.disabled = !enabled;
    }

    if (avatarEditButton) {
      avatarEditButton.disabled = !enabled;

      avatarEditButton.title = enabled
        ? "Change profile picture"
        : "Click Edit Profile first";
    }
  }

  /* =====================================================
       NOTIFICATION FUNCTIONS
    ===================================================== */

  function clearMessages() {
    if (successNotice) {
      successNotice.hidden = true;
    }

    if (errorNotice) {
      errorNotice.hidden = true;
    }

    ["fullName", "email", "phone"].forEach((key) => {
      const error = $(key + "Error");

      if (error) {
        error.textContent = "";
      }
    });
  }

  function showError(message) {
    if (!errorNotice) return;

    errorNotice.textContent = message;
    errorNotice.hidden = false;

    if (successNotice) {
      successNotice.hidden = true;
    }
  }

  function showSuccess(message) {
    if (!successNotice) return;

    successNotice.textContent = message;
    successNotice.hidden = false;

    if (errorNotice) {
      errorNotice.hidden = true;
    }
  }

  /* =====================================================
       FORM VALIDATION
    ===================================================== */

  function validate() {
    let valid = true;

    const name = $("fullName").value.trim();
    const email = $("email").value.trim();
    const phone = $("phone").value.trim();

    const phoneDigits = phone.replace(/\D/g, "");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const errors = {
      fullName:
        name.length < 2
          ? "Please enter your full name (at least 2 characters)."
          : "",

      email: !emailPattern.test(email) ? "Enter a valid email address." : "",

      phone:
        phoneDigits.length < 10 || phoneDigits.length > 15
          ? "Enter a valid phone number with 10–15 digits."
          : "",
    };

    Object.entries(errors).forEach(([key, message]) => {
      const errorElement = $(key + "Error");

      if (errorElement) {
        errorElement.textContent = message;
      }

      if (message) {
        valid = false;
      }
    });

    return valid;
  }

  /* =====================================================
       API REQUEST FUNCTION
    ===================================================== */

  async function request(path, options = {}) {
    const response = await fetch(API_BASE + path, {
      credentials: "include",

      ...options,

      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));

      throw new Error(body.message || `Request failed (${response.status})`);
    }

    return response.status === 204 ? null : response.json();
  }

  /* =====================================================
       PROFILE INITIALIZATION
    ===================================================== */

  async function initialise() {
    if ($("currentYear")) {
      $("currentYear").textContent = new Date().getFullYear();
    }

    if (avatarInput) {
      avatarInput.disabled = true;
    }

    /* Try authenticated backend first */

    try {
      const profile = await request("/me");

      fillForm(profile);

      original = { ...profile };

      setEditing(false);

      return;
    } catch (error) {
      console.warn(
        "YAAVUM: Backend unavailable. Using demo mode.",
        error.message,
      );
    }

    /* Demo mode fallback */

    demoMode = true;

    if ($("demoNotice")) {
      $("demoNotice").hidden = false;
    }

    let saved = {};

    try {
      saved = JSON.parse(localStorage.getItem(DEMO_KEY) || "{}");
    } catch (error) {
      console.warn("Unable to read saved profile.", error);
    }

    const data = {
      ...defaults,
      ...saved,
    };

    fillForm(data);

    original = { ...data };

    setEditing(false);
  }

  /* =====================================================
       EDIT PROFILE BUTTON
    ===================================================== */

  if (editButton) {
    editButton.addEventListener("click", () => {
      clearMessages();

      setEditing(true);

      $("fullName").focus();
    });
  }

  /* =====================================================
       CANCEL PROFILE EDITING
    ===================================================== */

  if ($("cancelButton")) {
    $("cancelButton").addEventListener("click", () => {
      clearMessages();

      fillForm(original || defaults);

      if (avatarInput) {
        avatarInput.value = "";
      }

      setEditing(false);
    });
  }

  /* =====================================================
       PROFILE PICTURE — OPEN FILE PICKER
    ===================================================== */

  if (avatarEditButton && avatarInput) {
    avatarEditButton.addEventListener("click", () => {
      if (avatarInput.disabled) {
        showError("Please click Edit Profile before changing your photo.");

        return;
      }

      clearMessages();

      avatarInput.click();
    });
  }

  /* =====================================================
       PROFILE PICTURE — IMAGE UPLOAD AND PREVIEW
    ===================================================== */

  if (avatarInput) {
    avatarInput.addEventListener("change", () => {
      const file = avatarInput.files && avatarInput.files[0];

      if (!file) return;

      clearMessages();

      /* Allowed image formats */

      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(file.type)) {
        showError("Please choose a JPG, PNG or WEBP image.");

        avatarInput.value = "";

        return;
      }

      /* Maximum 2 MB */

      if (file.size > 2 * 1024 * 1024) {
        showError("Profile image must be 2 MB or smaller.");

        avatarInput.value = "";

        return;
      }

      /* Read and preview image */

      const reader = new FileReader();

      reader.onload = () => {
        avatarData = reader.result;

        if (avatarPreview) {
          avatarPreview.src = avatarData;
        }

        showSuccess(
          "Profile picture selected successfully. Click Save Changes to update.",
        );
      };

      reader.onerror = () => {
        showError("Unable to read this image. Please choose another.");

        avatarInput.value = "";
      };

      reader.readAsDataURL(file);
    });
  }

  /* =====================================================
       SAVE PROFILE CHANGES
    ===================================================== */

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearMessages();

    if (!validate()) return;

    const updated = readForm();

    const changedEmail = original && updated.email !== original.email;

    const changedPhone = original && updated.phone !== original.phone;

    const saveButton = $("saveButton");

    if (saveButton) {
      saveButton.disabled = true;
      saveButton.textContent = "Saving...";
    }

    try {
      let result;

      /* DEMO MODE */

      if (demoMode) {
        result = {
          ...original,
          ...updated,

          avatar: avatarData,

          emailVerified: !changedEmail && !!original.emailVerified,

          phoneVerified: !changedPhone && !!original.phoneVerified,
        };

        localStorage.setItem(DEMO_KEY, JSON.stringify(result));
      } else {

      /* PRODUCTION BACKEND */
        result = await request("/me", {
          method: "PATCH",

          body: JSON.stringify({
            ...updated,

            avatar: avatarData || undefined,
          }),
        });

        /* Support APIs returning HTTP 204 */

        if (!result) {
          result = {
            ...original,
            ...updated,
            avatar: avatarData || original.avatar || "",
          };
        }
      }

      original = { ...result };

      fillForm(result);

      if (avatarInput) {
        avatarInput.value = "";
      }

      setEditing(false);

      if (changedEmail || changedPhone) {
        const changedFields = [
          changedEmail ? "email" : "",
          changedPhone ? "phone number" : "",
        ]
          .filter(Boolean)
          .join(" and ");

        showSuccess(
          "✓ Profile saved. Verify your updated " +
            changedFields +
            " to complete the change.",
        );
      } else {
        showSuccess("✓ Your profile has been updated successfully.");
      }
    } catch (error) {
      showError(
        error.message || "Unable to save your profile. Please try again.",
      );
    } finally {
      if (saveButton) {
        saveButton.disabled = false;
        saveButton.textContent = "Save Changes";
      }
    }
  });

  /* =====================================================
       MODAL FUNCTIONS
    ===================================================== */

  function openModal(id) {
    const modal = $(id);

    if (!modal) return;

    modal.hidden = false;

    const firstInput = modal.querySelector("input");

    if (firstInput) {
      firstInput.focus();
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.hidden = true;
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(button.closest(".modal-backdrop"));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  /* =====================================================
       CHANGE PASSWORD
    ===================================================== */

  if ($("changePasswordButton")) {
    $("changePasswordButton").addEventListener("click", () => {
      if ($("passwordError")) {
        $("passwordError").textContent = "";
      }

      if ($("passwordForm")) {
        $("passwordForm").reset();
      }

      openModal("passwordModal");
    });
  }

  if ($("passwordForm")) {
    $("passwordForm").addEventListener("submit", async (event) => {
      event.preventDefault();

      const currentPassword = $("currentPassword").value;

      const newPassword = $("newPassword").value;

      const confirmPassword = $("confirmPassword").value;

      const message = $("passwordError");

      if (message) {
        message.textContent = "";
      }

      if (newPassword.length < 8) {
        message.textContent =
          "New password must contain at least 8 characters.";

        return;
      }

      if (newPassword !== confirmPassword) {
        message.textContent = "The new passwords do not match.";

        return;
      }

      if (demoMode) {
        message.textContent =
          "Password changes require the secure YAAVUM backend.";

        return;
      }

      try {
        await request("/password", {
          method: "POST",

          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        });

        closeModal($("passwordModal"));

        showSuccess("✓ Password updated successfully.");
      } catch (error) {
        message.textContent = error.message;
      }
    });
  }

  /* =====================================================
       DELETE ACCOUNT
    ===================================================== */

  if ($("deleteAccountButton")) {
    $("deleteAccountButton").addEventListener("click", () => {
      openModal("deleteModal");
    });
  }

  /* =====================================================
       LOGOUT
    ===================================================== */

  if ($("logoutButton")) {
    $("logoutButton").addEventListener("click", async () => {
      if (!confirm("Are you sure you want to log out?")) {
        return;
      }

      if (!demoMode) {
        try {
          await request("/logout", {
            method: "POST",
            body: "{}",
          });
        } catch (error) {
          showError(
            "Logout could not be confirmed by the server. Please try again.",
          );

          return;
        }
      }

      window.location.href = "../authentication/login.html";
    });
  }

  /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

  if ($("menuToggle")) {
    $("menuToggle").addEventListener("click", () => {
      const nav = $("navLinks");

      if (!nav) return;

      const isOpen = nav.classList.toggle("show");

      $("menuToggle").setAttribute("aria-expanded", String(isOpen));

      $("menuToggle").setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });
  }

  /* =====================================================
       LANGUAGE TOGGLE
    ===================================================== */

  ["languageToggle", "mobileLanguageToggle"].forEach((id) => {
    const button = $(id);

    if (!button) return;

    button.addEventListener("click", () => {
      if (typeof window.toggleLanguage === "function") {
        window.toggleLanguage();
      } else {
        document.dispatchEvent(new CustomEvent("yaavum:language-toggle"));
      }
    });
  });

  /* =====================================================
       INITIALIZE CUSTOMER PROFILE
    ===================================================== */

  initialise();
})();
