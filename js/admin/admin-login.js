/*
 * YAAVUM Admin Login
 *
 * DEMO VERSION ONLY:
 * Credentials are checked in the browser.
 * This is NOT secure for a live production website.
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admin-login-form");
  const emailInput = document.getElementById("admin-email");
  const passwordInput = document.getElementById("admin-password");
  const rememberInput = document.getElementById("remember-me");
  const togglePassword = document.getElementById("toggle-password");
  const loginButton = document.getElementById("login-button");
  const message = document.getElementById("login-message");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");

  // Demo login credentials
  const ADMIN_EMAIL = "adminks@yaavum.in";
  const ADMIN_PASSWORD = "yaavumks@2026";

  // Automatically update copyright year
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Show / hide password
  togglePassword.addEventListener("click", () => {
    const shouldShow = passwordInput.type === "password";

    passwordInput.type = shouldShow ? "text" : "password";

    togglePassword.setAttribute(
      "aria-label",
      shouldShow ? "Hide password" : "Show password",
    );

    togglePassword.setAttribute("aria-pressed", String(shouldShow));
  });

  // Display login message
  function showMessage(text, type = "error") {
    message.textContent = text;
    message.hidden = false;
    message.classList.toggle("success", type === "success");
  }

  // Clear errors
  function clearMessages() {
    message.hidden = true;
    message.textContent = "";
    message.classList.remove("success");

    emailError.textContent = "";
    passwordError.textContent = "";
  }

  // Validate login form
  function validateForm() {
    let valid = true;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    clearMessages();

    if (!email) {
      emailError.textContent = "Please enter your administrator email address.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (!password) {
      passwordError.textContent = "Please enter your password.";
      valid = false;
    }

    return valid;
  }

  // Handle login
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const enteredEmail = emailInput.value.trim().toLowerCase();
    const enteredPassword = passwordInput.value;

    // Check credentials
    if (enteredEmail === ADMIN_EMAIL && enteredPassword === ADMIN_PASSWORD) {
      showMessage("Login successful! Redirecting...", "success");

      loginButton.disabled = true;
      loginButton.querySelector(".button-label").textContent =
        "Login successful...";
      loginButton.querySelector(".button-arrow").textContent = "✓";

      // Redirect to admin dashboard
      window.location.href = "admin-dashboard.html";
    } else {
      showMessage("Invalid email or password. Please try again.");

      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  // Clear errors while typing
  emailInput.addEventListener("input", clearMessages);
  passwordInput.addEventListener("input", clearMessages);
});
