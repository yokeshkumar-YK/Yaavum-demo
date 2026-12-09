/* =====================================
   YAAVUM LOGIN PAGE JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const currentYear = document.getElementById("currentYear");

  // Footer year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Password visibility
  const passwordInput = document.getElementById("password");
  const passwordToggle = document.getElementById("passwordToggle");

  if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
      const shouldShow = passwordInput.type === "password";
      passwordInput.type = shouldShow ? "text" : "password";
      passwordToggle.textContent = shouldShow ? "Hide" : "Show";
      passwordToggle.setAttribute(
        "aria-label",
        shouldShow ? "Hide password" : "Show password",
      );
    });
  }

  // Login form validation
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const formMessage = document.getElementById("formMessage");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      emailError.textContent = "";
      passwordError.textContent = "";
      formMessage.textContent = "";
      formMessage.classList.remove("success");
      emailInput.classList.remove("input-invalid");
      passwordInput.classList.remove("input-invalid");

      const email = emailInput.value.trim();
      const password = passwordInput.value;
      let isValid = true;

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        emailError.textContent = "Please enter your email address.";
        emailInput.classList.add("input-invalid");
        isValid = false;
      } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.classList.add("input-invalid");
        isValid = false;
      }

      if (!password) {
        passwordError.textContent = "Please enter your password.";
        passwordInput.classList.add("input-invalid");
        isValid = false;
      } else if (password.length < 6) {
        passwordError.textContent =
          "Password must contain at least 6 characters.";
        passwordInput.classList.add("input-invalid");
        isValid = false;
      }

      if (!isValid) return;

      /*
        FRONTEND ONLY:
        Connect this form to your backend authentication API.
        Do not store plain-text passwords in localStorage.
      */
      formMessage.textContent =
        "Your details are valid. Connect the login API to authenticate your account.";
      formMessage.classList.add("success");
    });
  }

  // Language buttons: connect these to the shared homepage language system
  // if your common translation script is loaded on this page.
  const languageButtons = [
    document.getElementById("languageToggle"),
    document.getElementById("mobileLanguageToggle"),
  ].filter(Boolean);

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (typeof window.toggleLanguage === "function") {
        window.toggleLanguage();
      } else {
        formMessage.textContent =
          "Add your shared homepage language-switcher script to enable Tamil translation here.";
      }
    });
  });
});

/* YAAVUM AUTHENTICATION PAGE SCRIPT
   Registration is front-end validation only until a backend is connected.
*/

document.addEventListener("DOMContentLoaded", () => {
  const currentYear = document.getElementById("currentYear");
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Password visibility buttons
  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;

      const showPassword = input.type === "password";
      input.type = showPassword ? "text" : "password";
      button.textContent = showPassword ? "Hide" : "Show";
      button.setAttribute(
        "aria-label",
        showPassword ? "Hide password" : "Show password",
      );
    });
  });

  // Language buttons are connected to the homepage language script when available.
  // This page intentionally does not duplicate or overwrite that translation system.
  const registerForm = document.getElementById("registerForm");
  if (!registerForm) return;

  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
    agreeTerms: document.getElementById("agreeTerms"),
  };

  const message = document.getElementById("formMessage");

  const showError = (id, text) => {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
  };

  const clearErrors = () => {
    [
      "fullNameError",
      "emailError",
      "phoneError",
      "passwordError",
      "confirmPasswordError",
      "termsError",
    ].forEach((id) => showError(id, ""));
    message.className = "form-message";
    message.textContent = "";
  };

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    let valid = true;
    const name = fields.fullName.value.trim();
    const email = fields.email.value.trim();
    const phone = fields.phone.value.replace(/\D/g, "");
    const password = fields.password.value;
    const confirmPassword = fields.confirmPassword.value;

    if (name.length < 2) {
      showError("fullNameError", "Please enter your full name.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("emailError", "Please enter a valid email address.");
      valid = false;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      showError("phoneError", "Enter a valid 10-digit Indian mobile number.");
      valid = false;
    }

    if (password.length < 8) {
      showError(
        "passwordError",
        "Password must contain at least 8 characters.",
      );
      valid = false;
    }

    if (confirmPassword !== password || !confirmPassword) {
      showError("confirmPasswordError", "Passwords do not match.");
      valid = false;
    }

    if (!fields.agreeTerms.checked) {
      showError(
        "termsError",
        "Please accept the Terms & Conditions and Privacy Policy.",
      );
      valid = false;
    }

    if (!valid) {
      message.textContent =
        "Please correct the highlighted fields and try again.";
      message.classList.add("show", "error");
      return;
    }

    message.textContent =
      "Your details are valid. Customer account creation will be completed after the registration API/backend is connected.";
    message.classList.add("show", "success");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // ELEMENTS
  // ==========================================

  const form = document.getElementById("forgotPasswordForm");

  const emailInput = document.getElementById("email");

  const emailError = document.getElementById("emailError");

  const feedback = document.getElementById("formFeedback");

  const submitButton = document.getElementById("resetSubmitButton");

  const currentYear = document.getElementById("currentYear");

  // ==========================================
  // CURRENT YEAR
  // ==========================================

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ==========================================
  // FORM SUBMISSION
  // ==========================================

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Clear previous messages

    emailError.textContent = "";

    feedback.className = "form-feedback";

    feedback.textContent = "";

    // Get email value

    const email = emailInput.value.trim();

    // Email validation pattern

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check empty email

    if (!email) {
      emailError.textContent = "Please enter your registered email address.";

      emailInput.focus();

      return;
    }

    // Check email format

    if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";

      emailInput.focus();

      return;
    }

    // ==========================================
    // SUBMIT BUTTON LOADING
    // ==========================================

    submitButton.disabled = true;

    submitButton.textContent = "Please wait...";

    /*
     * FRONTEND DEMONSTRATION ONLY
     *
     * Connect this section to your backend API
     * to generate a secure password reset token
     * and send an email to the registered user.
     */

    setTimeout(() => {
      // Display success message

      feedback.className = "form-feedback success";

      feedback.textContent =
        "If an account exists with this email address, " +
        "password reset instructions will be sent. " +
        "Please check your inbox and spam folder.";

      // Restore button

      submitButton.disabled = false;

      submitButton.innerHTML =
        'Send Reset Link <span aria-hidden="true">→</span>';
    }, 650);
  });

  // ==========================================
  // CLEAR ERROR WHILE TYPING
  // ==========================================

  emailInput.addEventListener("input", () => {
    emailError.textContent = "";

    feedback.className = "form-feedback";

    feedback.textContent = "";
  });
});
