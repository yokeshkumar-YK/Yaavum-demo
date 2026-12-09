/* =========================================
   YAAVUM ABOUT PAGE JAVASCRIPT
========================================= */

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close menu when clicking navigation links

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.classList.remove("show");

      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu when clicking outside

  document.addEventListener("click", function (event) {
    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navLinks.classList.remove("show");

      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =========================================
   LANGUAGE SWITCHER
========================================= */

const languageButtons = document.querySelectorAll(".language-toggle");

function updateLanguage(language) {
  const elements = document.querySelectorAll("[data-en][data-ta]");

  elements.forEach((element) => {
    const translation = element.getAttribute(`data-${language}`);

    if (translation !== null) {
      element.innerHTML = translation;
    }
  });

  // Update HTML language

  document.documentElement.lang = language;

  // Apply Tamil typography

  if (language === "ta") {
    document.body.classList.add("tamil-language");
  } else {
    document.body.classList.remove("tamil-language");
  }

  // Update language button text

  languageButtons.forEach((button) => {
    button.textContent = language === "en" ? "தமிழ்" : "English";
  });

  // Save selected language

  localStorage.setItem("yaavum-language", language);
}

// Language button click

languageButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const currentLanguage = localStorage.getItem("yaavum-language") || "en";

    const newLanguage = currentLanguage === "en" ? "ta" : "en";

    updateLanguage(newLanguage);
  });
});

// Load previously selected language

document.addEventListener("DOMContentLoaded", function () {
  const savedLanguage = localStorage.getItem("yaavum-language") || "en";

  updateLanguage(savedLanguage);
});

/* =========================================
   FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// =====================================
// YAAVUM LANGUAGE SWITCH
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  const languageButtons = document.querySelectorAll(".language-toggle");

  let currentLanguage = localStorage.getItem("yaavumLanguage") || "en";

  function changeLanguage(language) {
    currentLanguage = language;

    // Update HTML language
    document.documentElement.lang = language;

    // Translate all elements
    document.querySelectorAll("[data-en][data-ta]").forEach((element) => {
      const translation = element.getAttribute(
        language === "ta" ? "data-ta" : "data-en",
      );

      // innerHTML supports headings containing styled spans
      element.innerHTML = translation;
    });

    // Update language button labels
    languageButtons.forEach((button) => {
      button.textContent = language === "en" ? "தமிழ்" : "English";
    });

    // Save language preference
    localStorage.setItem("yaavumLanguage", language);
  }

  // Language button click
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const newLanguage = currentLanguage === "en" ? "ta" : "en";

      changeLanguage(newLanguage);
    });
  });

  // Apply saved language
  changeLanguage(currentLanguage);

  // Current year
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
