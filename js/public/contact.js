/* =========================================

   1. CURRENT YEAR

========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =========================================
   2. CONTACT FORM ELEMENTS
========================================= */

const contactForm = document.getElementById("yaavumContactForm");

const contactSubmit = document.getElementById("contactSubmit");

const formStatus = document.getElementById("formStatus");

const messageInput = document.getElementById("contactMessage");

const messageCount = document.getElementById("messageCount");

/* =========================================
   3. MESSAGE CHARACTER COUNTER
========================================= */

if (messageInput && messageCount) {
  messageInput.addEventListener("input", function () {
    messageCount.textContent = this.value.length;
  });
}

/* =========================================
   4. FORM VALIDATION
========================================= */

function validateContactForm() {
  const name = document.getElementById("contactName").value.trim();

  const email = document.getElementById("contactEmail").value.trim();

  const phone = document.getElementById("contactPhone").value.trim();

  const enquiryType = document.getElementById("enquiryType").value;

  const subject = document.getElementById("contactSubject").value.trim();

  const message = document.getElementById("contactMessage").value.trim();

  const consent = document.getElementById("contactConsent").checked;

  if (name.length < 2) {
    return "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return "Please enter a valid email address.";
  }

  const phonePattern = /^\+?[0-9][0-9 ()-]{7,17}$/;

  if (!phonePattern.test(phone)) {
    return "Please enter a valid phone number.";
  }

  if (!enquiryType) {
    return "Please select an enquiry type.";
  }

  if (subject.length < 3) {
    return "Please enter a valid subject.";
  }

  if (message.length < 10) {
    return "Your message should contain at least 10 characters.";
  }

  if (!consent) {
    return "Please accept the information processing consent.";
  }

  return null;
}

/* =========================================
   5. DISPLAY FORM STATUS
========================================= */

function showFormStatus(message, type) {
  formStatus.textContent = message;

  formStatus.className = "form-status " + type;

  formStatus.style.display = "block";
}

/* =========================================
   6. FORM SUBMISSION
========================================= */

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // VALIDATION

    const error = validateContactForm();

    if (error) {
      showFormStatus(error, "error");

      return;
    }

    // TEMPORARY FRONTEND SUBMISSION

    contactSubmit.disabled = true;

    contactSubmit.innerHTML = `

            <span>Processing...</span>

            <i class="fa-solid fa-spinner fa-spin"></i>

        `;

    setTimeout(function () {
      showFormStatus(
        "Your details have been validated successfully. The contact form is currently in demonstration mode and has not sent your enquiry. Please connect a backend before accepting real enquiries.",

        "success",
      );

      // RESET FORM

      contactForm.reset();

      if (messageCount) {
        messageCount.textContent = "0";
      }

      // RESTORE BUTTON

      contactSubmit.disabled = false;

      contactSubmit.innerHTML = `

                <span
                    data-en="Send Message"
                    data-ta="செய்தியை அனுப்புங்கள்">
                    Send Message
                </span>

                <i class="fa-solid fa-paper-plane"></i>

            `;
    }, 800);
  });
}

/* =========================================
   7. LANGUAGE PLACEHOLDERS
========================================= */

function updateContactPlaceholders(language) {
  const inputs = document.querySelectorAll(
    "[data-placeholder-en], [data-placeholder-ta]",
  );

  inputs.forEach(function (input) {
    if (language === "ta") {
      input.placeholder = input.dataset.placeholderTa;
    } else {
      input.placeholder = input.dataset.placeholderEn;
    }
  });
}

/* =========================================
   8. LANGUAGE CHANGE OBSERVER
========================================= */

// Works with the existing language switcher
// if it updates the body class or HTML lang attribute.

function detectContactLanguage() {
  const isTamil =
    document.body.classList.contains("tamil-language") ||
    document.documentElement.lang === "ta";

  updateContactPlaceholders(isTamil ? "ta" : "en");
}

detectContactLanguage();

/* Observe language changes */

const languageObserver = new MutationObserver(function () {
  detectContactLanguage();
});

languageObserver.observe(document.body, {
  attributes: true,

  attributeFilter: ["class"],
});

languageObserver.observe(document.documentElement, {
  attributes: true,

  attributeFilter: ["lang"],
});

/* =========================================
   9. FAQ ACCORDION
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  item.addEventListener("toggle", function () {
    if (item.open) {
      faqItems.forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    }
  });
});
