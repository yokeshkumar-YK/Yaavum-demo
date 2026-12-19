/* YAAVUM customer profile interactions.
   Production: implement the API endpoints below and enforce authentication/ownership
   on the server. Browser storage is only a local preview, never secure authentication. */
(() => {
  "use strict";

  const API_BASE = "/api/customer";
  const DEMO_KEY = "yaavumCustomerProfileDemo";
  const $ = (id) => document.getElementById(id);
  const form = $("profileForm");
  const fields = $("profileFields");
  const editButton = $("editButton");
  const actions = $("formActions");
  const successNotice = $("successNotice");
  const errorNotice = $("errorNotice");
  const avatarInput = $("avatarInput");
  const avatarPreview = $("avatarPreview");
  let original = null;
  let demoMode = false;
  let avatarData = "";

  const defaults = {
    fullName: "YAAVUM Customer",
    email: "customer@example.com",
    phone: "",
    location: "Chennai",
    address: "",
    emailVerified: false,
    phoneVerified: false,
    avatar: ""
  };

  function readForm() {
    return {
      fullName: $("fullName").value.trim(),
      email: $("email").value.trim(),
      phone: $("phone").value.trim(),
      location: $("location").value.trim(),
      address: $("address").value.trim()
    };
  }

  function fillForm(data) {
    ["fullName", "email", "phone", "location", "address"].forEach((key) => {
      $(key).value = data[key] || "";
    });
    $("summaryName").textContent = data.fullName || "Your Name";
    $("summaryEmail").textContent = data.email || "Add your email address";
    $("emailVerified").classList.toggle("unverified", !data.emailVerified);
    $("emailVerified").textContent = data.emailVerified ? "✓ Verified" : "Not verified";
    $("phoneVerified").classList.toggle("unverified", !data.phoneVerified);
    $("phoneVerified").textContent = data.phoneVerified ? "✓ Verified" : "Not verified";
    if (data.avatar) {
      avatarPreview.src = data.avatar;
      avatarData = data.avatar;
    }
  }

  function setEditing(enabled) {
    fields.disabled = !enabled;
    actions.hidden = !enabled;
    editButton.hidden = enabled;
    avatarInput.disabled = !enabled;
  }

  function clearMessages() {
    successNotice.hidden = true;
    errorNotice.hidden = true;
    ["fullName", "email", "phone"].forEach((key) => $(key + "Error").textContent = "");
  }

  function showError(message) {
    errorNotice.textContent = message;
    errorNotice.hidden = false;
  }

  function validate() {
    let valid = true;
    const name = $("fullName").value.trim();
    const email = $("email").value.trim();
    const phone = $("phone").value.trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const errors = {
      fullName: name.length < 2 ? "Please enter your full name (at least 2 characters)." : "",
      email: !emailPattern.test(email) ? "Enter a valid email address." : "",
      phone: phoneDigits.length < 10 || phoneDigits.length > 15 ? "Enter a valid phone number with 10–15 digits." : ""
    };
    Object.entries(errors).forEach(([key, message]) => {
      $(key + "Error").textContent = message;
      if (message) valid = false;
    });
    return valid;
  }

  async function request(path, options = {}) {
    const response = await fetch(API_BASE + path, {
      credentials: "include",
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.message || `Request failed (${response.status})`);
    }
    return response.status === 204 ? null : response.json();
  }

  async function initialise() {
    $("currentYear").textContent = new Date().getFullYear();
    avatarInput.disabled = true;

    // Attempt the authenticated profile endpoint first. The server must verify
    // the session and ensure the requested profile belongs to the signed-in user.
    try {
      const profile = await request("/me");
      fillForm(profile);
      original = { ...profile };
      return;
    } catch (error) {
      // Local preview fallback keeps the page demonstrable without a backend.
      demoMode = true;
      $("demoNotice").hidden = false;
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(DEMO_KEY) || "{}"); } catch (_) {}
      const data = { ...defaults, ...saved };
      fillForm(data);
      original = { ...data };
    }
  }

  editButton.addEventListener("click", () => {
    clearMessages();
    setEditing(true);
    $("fullName").focus();
  });

  $("cancelButton").addEventListener("click", () => {
    clearMessages();
    fillForm(original || defaults);
    setEditing(false);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessages();
    if (!validate()) return;

    const updated = readForm();
    const changedEmail = original && updated.email !== original.email;
    const changedPhone = original && updated.phone !== original.phone;
    const saveButton = $("saveButton");
    saveButton.disabled = true;
    saveButton.textContent = "Saving…";

    try {
      let result;
      if (demoMode) {
        result = { ...original, ...updated, avatar: avatarData, emailVerified: !changedEmail && !!original.emailVerified, phoneVerified: !changedPhone && !!original.phoneVerified };
        localStorage.setItem(DEMO_KEY, JSON.stringify(result));
      } else {
        result = await request("/me", {
          method: "PATCH",
          body: JSON.stringify({ ...updated, avatar: avatarData || undefined })
        });
      }
      original = { ...result };
      fillForm(result);
      setEditing(false);
      successNotice.textContent = changedEmail || changedPhone
        ? "✓ Profile saved. Verify your updated " + [changedEmail ? "email" : "", changedPhone ? "phone number" : ""].filter(Boolean).join(" and ") + " to complete the change."
        : "✓ Your profile has been updated successfully.";
      successNotice.hidden = false;
    } catch (error) {
      showError(error.message || "Unable to save your profile. Please try again.");
    } finally {
      saveButton.disabled = false;
      saveButton.textContent = "Save Changes";
    }
  });

  avatarInput.addEventListener("change", () => {
    const file = avatarInput.files && avatarInput.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      showError("Please choose a JPG, PNG or WEBP image.");
      avatarInput.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showError("The profile image must be 2 MB or smaller.");
      avatarInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      avatarData = reader.result;
      avatarPreview.src = avatarData;
    };
    reader.readAsDataURL(file);
  });

  function openModal(id) {
    $(id).hidden = false;
    const firstInput = $(id).querySelector("input");
    if (firstInput) firstInput.focus();
  }
  function closeModal(modal) { modal.hidden = true; }
  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop")));
  });
  document.querySelectorAll(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(modal); });
  });
  $("changePasswordButton").addEventListener("click", () => {
    $("passwordError").textContent = "";
    $("passwordForm").reset();
    openModal("passwordModal");
  });
  $("passwordForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const currentPassword = $("currentPassword").value;
    const newPassword = $("newPassword").value;
    const confirmPassword = $("confirmPassword").value;
    const message = $("passwordError");
    if (newPassword.length < 8) { message.textContent = "New password must contain at least 8 characters."; return; }
    if (newPassword !== confirmPassword) { message.textContent = "The new passwords do not match."; return; }
    if (demoMode) { message.textContent = "Password changes require the secure YAAVUM backend. Connect the password endpoint to enable this action."; return; }
    try {
      await request("/password", { method: "POST", body: JSON.stringify({ currentPassword, newPassword }) });
      closeModal($("passwordModal"));
      successNotice.textContent = "✓ Password updated successfully.";
      successNotice.hidden = false;
    } catch (error) { message.textContent = error.message; }
  });

  $("deleteAccountButton").addEventListener("click", () => openModal("deleteModal"));

  $("logoutButton").addEventListener("click", async () => {
    if (!confirm("Are you sure you want to log out?")) return;
    if (!demoMode) {
      try { await request("/logout", { method: "POST", body: "{}" }); }
      catch (error) { showError("Logout could not be confirmed by the server. Please try again."); return; }
    }
    window.location.href = "../authentication/login.html";
  });

  $("menuToggle").addEventListener("click", () => {
    const nav = $("navLinks");
    const isOpen = nav.classList.toggle("show");
    $("menuToggle").setAttribute("aria-expanded", String(isOpen));
    $("menuToggle").setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Language toggle hook: use the site's shared language system if present.
  ["languageToggle", "mobileLanguageToggle"].forEach((id) => {
    $(id)?.addEventListener("click", () => {
      if (typeof window.toggleLanguage === "function") window.toggleLanguage();
      else document.dispatchEvent(new CustomEvent("yaavum:language-toggle"));
    });
  });

  initialise();
})();
