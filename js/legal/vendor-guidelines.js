/* =========================================
   YAAVUM - VENDOR GUIDELINES JAVASCRIPT
========================================= */

/* =====================================
   FOOTER YEAR
===================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });

  // CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      navLinks.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =====================================
   LANGUAGE SWITCHER
===================================== */

const languageButtons = [
  document.getElementById("languageToggle"),

  document.getElementById("mobileLanguageToggle"),
];

// LANGUAGE STORAGE KEY

const LANGUAGE_KEY = "yaavumLanguage";

// GET SAVED LANGUAGE

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";

// UPDATE PAGE LANGUAGE

function updateLanguage(language) {
  currentLanguage = language;

  const tamilMode = language === "ta";

  // UPDATE HTML LANGUAGE

  document.documentElement.lang = tamilMode ? "ta" : "en";

  // UPDATE BODY CLASS

  document.body.classList.toggle("tamil-language", tamilMode);

  // TRANSLATE ALL ELEMENTS WITH DATA-EN AND DATA-TA

  document.querySelectorAll("[data-en][data-ta]").forEach((element) => {
    const translatedText = tamilMode
      ? element.getAttribute("data-ta")
      : element.getAttribute("data-en");

    if (translatedText !== null) {
      element.textContent = translatedText;
    }
  });

  // UPDATE LANGUAGE BUTTON LABELS

  languageButtons.forEach((button) => {
    if (button) {
      button.textContent = tamilMode ? "English" : "தமிழ்";
    }
  });

  // SAVE LANGUAGE PREFERENCE

  localStorage.setItem(LANGUAGE_KEY, language);
}

// LANGUAGE BUTTON CLICK EVENTS

languageButtons.forEach((button) => {
  if (!button) return;

  button.addEventListener("click", () => {
    const newLanguage = currentLanguage === "en" ? "ta" : "en";

    updateLanguage(newLanguage);
  });
});

// APPLY SAVED LANGUAGE ON PAGE LOAD

updateLanguage(currentLanguage);

/* =====================================
   ACTIVE SIDEBAR SECTION
===================================== */

const guidelineSections = document.querySelectorAll(".guideline-block");

const sidebarLinks = document.querySelectorAll(".guidelines-sidebar-card a");

function updateActiveSidebar() {
  let currentSection = "";

  guidelineSections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= 170) {
      currentSection = section.getAttribute("id");
    }
  });

  sidebarLinks.forEach((link) => {
    link.classList.remove("active");

    const linkTarget = link.getAttribute("href");

    if (linkTarget === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveSidebar);

updateActiveSidebar();

/* =====================================
   SIDEBAR SMOOTH NAVIGATION
===================================== */

sidebarLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    const targetSection = document.querySelector(targetId);

    if (!targetSection) return;

    event.preventDefault();

    targetSection.scrollIntoView({
      behavior: "smooth",

      block: "start",
    });

    history.replaceState(null, "", targetId);
  });
});
