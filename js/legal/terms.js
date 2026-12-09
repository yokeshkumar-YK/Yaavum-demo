/* =========================================
   YAAVUM TERMS & CONDITIONS
   JAVASCRIPT
========================================= */

/* =====================================
   MOBILE NAVIGATION
===================================== */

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

  // CLOSE MENU AFTER CLICKING A LINK

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =====================================
   LANGUAGE SWITCHER
===================================== */

const languageToggle = document.getElementById("languageToggle");

const mobileLanguageToggle = document.getElementById("mobileLanguageToggle");

const languageButtons = [languageToggle, mobileLanguageToggle].filter(Boolean);

const LANGUAGE_KEY = "yaavumLanguage";

function updateTermsLanguage(language) {
  const isTamil = language === "ta";

  document.documentElement.lang = isTamil ? "ta" : "en";

  document.body.classList.toggle("tamil-language", isTamil);

  // TRANSLATE ALL CONTENT WITH DATA-EN AND DATA-TA

  document.querySelectorAll("[data-en][data-ta]").forEach((element) => {
    const translatedText = isTamil
      ? element.getAttribute("data-ta")
      : element.getAttribute("data-en");

    if (translatedText !== null) {
      element.textContent = translatedText;
    }
  });

  // UPDATE LANGUAGE BUTTONS

  languageButtons.forEach((button) => {
    button.textContent = isTamil ? "English" : "தமிழ்";

    button.setAttribute(
      "aria-label",
      isTamil
        ? "Switch website language to English"
        : "தமிழ் மொழிக்கு மாற்றவும்",
    );
  });

  // SAVE LANGUAGE PREFERENCE

  localStorage.setItem(LANGUAGE_KEY, language);
}

/* LANGUAGE BUTTON CLICK */

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";

    const nextLanguage = currentLanguage === "en" ? "ta" : "en";

    updateTermsLanguage(nextLanguage);
  });
});

/* =====================================
   FOOTER YEAR
===================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =====================================
   INITIALIZE LANGUAGE
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";

  updateTermsLanguage(savedLanguage);
});
