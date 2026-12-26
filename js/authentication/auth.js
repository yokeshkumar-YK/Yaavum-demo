/* =====================================================
   YAAVUM AUTHENTICATION JAVASCRIPT
   File: js/authentication/auth.js

   Features:
   01. Mobile Navigation
   02. Footer Year
   03. Password Visibility
   04. Customer Login
   05. Vendor Login
   06. Customer Registration Validation
   07. Forgot Password Validation
   08. Language Toggle

   Demo Credentials:
   Email: yaavumtest@gmail.com
   Password: yaavum@2026
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // =====================================================
  // COMMON ELEMENTS
  // =====================================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // =====================================================
  // MOBILE NAVIGATION
  // =====================================================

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

        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // =====================================================
  // PASSWORD SHOW / HIDE
  // =====================================================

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

  // Support login page password toggle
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

  // =====================================================
  // LANGUAGE TOGGLE
  // =====================================================

  const languageButtons = [
    document.getElementById("languageToggle"),
    document.getElementById("mobileLanguageToggle"),
  ].filter(Boolean);

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (typeof window.toggleLanguage === "function") {
        window.toggleLanguage();
      }
    });
  });

  // =====================================================
  // CUSTOMER / VENDOR LOGIN
  // =====================================================

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    const emailInput = document.getElementById("email");
    const loginPassword = document.getElementById("password");
    const accountType = document.getElementById("accountType");

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    const formMessage = document.getElementById("formMessage");

    const loginButton = loginForm.querySelector('button[type="submit"]');

    // DEMO LOGIN CREDENTIALS
    const DEMO_EMAIL = "yaavumtest@gmail.com";
    const DEMO_PASSWORD = "yaavum@2026";

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Clear previous errors
      emailError.textContent = "";
      passwordError.textContent = "";

      formMessage.textContent = "";
      formMessage.className = "form-message";

      emailInput.classList.remove("input-invalid");
      loginPassword.classList.remove("input-invalid");

      // Get entered values
      const email = emailInput.value.trim().toLowerCase();

      const password = loginPassword.value;

      const role = accountType.value;

      let isValid = true;

      // EMAIL VALIDATION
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

      // PASSWORD VALIDATION
      if (!password) {
        passwordError.textContent = "Please enter your password.";

        loginPassword.classList.add("input-invalid");

        isValid = false;
      } else if (password.length < 6) {
        passwordError.textContent =
          "Password must contain at least 6 characters.";

        loginPassword.classList.add("input-invalid");

        isValid = false;
      }

      if (!isValid) return;

      // CHECK ACCOUNT TYPE
      if (role !== "customer" && role !== "vendor") {
        formMessage.textContent = "Please select a valid account type.";

        formMessage.classList.add("show", "error");

        return;
      }

      // =================================================
      // DEMO AUTHENTICATION
      // =================================================

      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        // CUSTOMER LOGIN
        if (role === "customer") {
          formMessage.textContent =
            "Customer login successful! Redirecting to your dashboard...";

          formMessage.classList.add("show", "success");

          if (loginButton) {
            loginButton.disabled = true;

            loginButton.textContent = "Logging in...";
          }

          setTimeout(() => {
            window.location.href = "../customer/customer-dashboard.html";
          }, 700);
        }

        // VENDOR LOGIN
        else if (role === "vendor") {
          formMessage.textContent =
            "Vendor login successful! Redirecting to your dashboard...";

          formMessage.classList.add("show", "success");

          if (loginButton) {
            loginButton.disabled = true;

            loginButton.textContent = "Logging in...";
          }

          setTimeout(() => {
            window.location.href = "../vendor/vendor-dashboard.html";
          }, 700);
        }

        return;
      }

      // INVALID LOGIN
      formMessage.textContent =
        "Invalid email or password. Please check your login details.";

      formMessage.classList.add("show", "error");
    });
  }

  // =====================================================
  // CUSTOMER REGISTRATION VALIDATION
  // =====================================================

  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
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

      if (message) {
        message.className = "form-message";

        message.textContent = "";
      }
    };

    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      clearErrors();

      let isValid = true;

      const name = fields.fullName.value.trim();

      const email = fields.email.value.trim();

      const phone = fields.phone.value.replace(/\D/g, "");

      const password = fields.password.value;

      const confirmPassword = fields.confirmPassword.value;

      // NAME VALIDATION
      if (name.length < 2) {
        showError("fullNameError", "Please enter your full name.");

        isValid = false;
      }

      // EMAIL VALIDATION
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("emailError", "Please enter a valid email address.");

        isValid = false;
      }

      // PHONE VALIDATION
      if (!/^[6-9]\d{9}$/.test(phone)) {
        showError("phoneError", "Enter a valid 10-digit Indian mobile number.");

        isValid = false;
      }

      // PASSWORD VALIDATION
      if (password.length < 8) {
        showError(
          "passwordError",
          "Password must contain at least 8 characters.",
        );

        isValid = false;
      }

      // CONFIRM PASSWORD
      if (!confirmPassword || confirmPassword !== password) {
        showError("confirmPasswordError", "Passwords do not match.");

        isValid = false;
      }

      // TERMS VALIDATION
      if (!fields.agreeTerms.checked) {
        showError(
          "termsError",
          "Please accept the Terms & Conditions and Privacy Policy.",
        );

        isValid = false;
      }

      if (!isValid) {
        message.textContent =
          "Please correct the highlighted fields and try again.";

        message.classList.add("show", "error");

        return;
      }

      // FRONTEND DEMO REGISTRATION
      message.textContent =
        "Your details are valid. Customer account creation will be completed after backend integration.";

      message.classList.add("show", "success");
    });
  }

  // =====================================================
  // FORGOT PASSWORD VALIDATION
  // =====================================================

  const forgotForm = document.getElementById("forgotPasswordForm");

  if (forgotForm) {
    const emailInput = document.getElementById("email");

    const emailError = document.getElementById("emailError");

    const feedback = document.getElementById("formFeedback");

    const submitButton = document.getElementById("resetSubmitButton");

    forgotForm.addEventListener("submit", (event) => {
      event.preventDefault();

      emailError.textContent = "";

      feedback.className = "form-feedback";

      feedback.textContent = "";

      const email = emailInput.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        emailError.textContent = "Please enter your registered email address.";

        emailInput.focus();

        return;
      }

      if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";

        emailInput.focus();

        return;
      }

      if (submitButton) {
        submitButton.disabled = true;

        submitButton.textContent = "Please wait...";
      }

      // FRONTEND DEMO RESET
      setTimeout(() => {
        feedback.className = "form-feedback success";

        feedback.textContent =
          "If an account exists with this email address, password reset instructions will be sent. Please check your inbox and spam folder.";

        if (submitButton) {
          submitButton.disabled = false;

          submitButton.innerHTML =
            'Send Reset Link <span aria-hidden="true">→</span>';
        }
      }, 650);
    });

    emailInput.addEventListener("input", () => {
      emailError.textContent = "";

      feedback.className = "form-feedback";

      feedback.textContent = "";
    });
  }
});
