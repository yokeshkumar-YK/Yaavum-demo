/* =========================================================
   YAAVUM - HOW IT WORKS JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================================
     LANGUAGE SWITCHER
  ====================================================== */

  const languageButtons = [
    document.getElementById("languageToggle"),
    document.getElementById("mobileLanguageToggle"),
  ];

  const supportedLanguages = ["en", "ta"];

  function setLanguage(language) {
    if (!supportedLanguages.includes(language)) {
      language = "en";
    }

    const elements = document.querySelectorAll("[data-en][data-ta]");

    elements.forEach(function (element) {
      const translatedText = element.getAttribute(
        language === "ta" ? "data-ta" : "data-en",
      );

      if (translatedText === null) return;

      /*
        Some elements contain HTML spans.
        Preserve those spans while translating.
      */

      if (translatedText.includes("<span") || translatedText.includes("<br")) {
        element.innerHTML = translatedText;
      } else {
        element.textContent = translatedText;
      }
    });

    /* Update document language */

    document.documentElement.lang = language;

    /* Update Tamil typography */

    document.body.classList.toggle("tamil-language", language === "ta");

    /* Update language buttons */

    languageButtons.forEach(function (button) {
      if (!button) return;

      button.textContent = language === "ta" ? "English" : "தமிழ்";
    });

    /* Save selected language */

    localStorage.setItem("yaavumLanguage", language);
  }

  /* LANGUAGE BUTTON EVENTS */

  languageButtons.forEach(function (button) {
    if (!button) return;

    button.addEventListener("click", function () {
      const currentLanguage = localStorage.getItem("yaavumLanguage") || "en";

      const newLanguage = currentLanguage === "en" ? "ta" : "en";

      setLanguage(newLanguage);
    });
  });

  /* LOAD SAVED LANGUAGE */

  const savedLanguage = localStorage.getItem("yaavumLanguage") || "en";

  setLanguage(savedLanguage);

  /* =====================================================
     MOBILE NAVIGATION
  ====================================================== */

  const menuToggle = document.getElementById("menuToggle");

  const navLinks = document.getElementById("navLinks");

  function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  function openMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("is-open");

    menuToggle.setAttribute("aria-expanded", "true");

    menuToggle.setAttribute("aria-label", "Close navigation");
  }

  if (menuToggle && navLinks) {
    /* TOGGLE MENU */

    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();

      const isOpen = navLinks.classList.contains("is-open");

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    /* CLOSE MENU AFTER NAVIGATION */

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileMenu();
      });
    });

    /* CLOSE MENU WHEN CLICKING OUTSIDE */

    document.addEventListener("click", function (event) {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    /* CLOSE MENU USING ESCAPE KEY */

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMobileMenu();

        menuToggle.focus();
      }
    });

    /* CLOSE MENU WHEN RESIZING TO DESKTOP */

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1050) {
        closeMobileMenu();
      }
    });
  }

  /* =====================================================
     FOOTER YEAR
  ====================================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =====================================================
     SMOOTH SCROLL
  ====================================================== */

  const sectionLinks = document.querySelectorAll('a[href^="#"]');

  sectionLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetID = this.getAttribute("href");

      if (!targetID || targetID === "#") return;

      const target = document.querySelector(targetID);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",

          block: "start",
        });

        /* Update URL hash */

        history.replaceState(null, "", targetID);
      }
    });
  });

  /* =====================================================
     INITIAL PAGE SETUP
  ====================================================== */

  closeMobileMenu();
});
