
/* =====================================
   YAAVUM - MY ENQUIRIES
   HEADER AND FOOTER TRANSLATOR ONLY
===================================== */


/* =====================================
   1. SAMPLE ENQUIRY DATA
===================================== */

const enquiries = [

  {
    id: "YV001",
    vendor: "Dream Moments Photography",
    service: "Wedding Photography",
    event: "Wedding",
    date: "20 December 2026",
    submitted: "08 December 2026",
    message: "I need photography and videography services for my wedding.",
    status: "responded",
    response: "Thank you for contacting us! We are available on your event date. Our photography packages start from ₹25,000."
  },

  {
    id: "YV002",
    vendor: "Royal Feast Catering",
    service: "Catering",
    event: "Engagement",
    date: "25 December 2026",
    submitted: "09 December 2026",
    message: "I am looking for catering services for approximately 150 guests.",
    status: "pending",
    response: ""
  },

  {
    id: "YV003",
    vendor: "Elegant Event Decorations",
    service: "Event Decoration",
    event: "Birthday",
    date: "30 December 2026",
    submitted: "10 December 2026",
    message: "I need a beautiful stage and balloon decoration setup.",
    status: "responded",
    response: "We can provide birthday decoration packages according to your requirements. Please share your preferred theme."
  }

];


/* =====================================
   2. HEADER AND FOOTER TRANSLATIONS
===================================== */

const translations = {

  en: {

    announcement: "Discover trusted professionals for every celebration across Tamil Nadu.",
    exploreHow: "Explore how it works",

    home: "Home",
    events: "Explore Events",
    services: "Services",
    vendors: "Find Vendors",
    about: "About Us",
    contact: "Contact",
    account: "My Account",

    footerDescription: "Every Celebration Finds Its Experts. Connecting customers with independent event professionals across Tamil Nadu.",

    footerExplore: "Explore",
    footerCompany: "Company",
    footerLegal: "Legal",

    help: "Help & FAQ",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",

    rights: "All rights reserved.",
    tagline: "Every Celebration Finds Its Experts."

  },


  ta: {

    announcement: "தமிழ்நாடு முழுவதும் ஒவ்வொரு கொண்டாட்டத்திற்கும் நம்பகமான நிபுணர்களைக் கண்டறியுங்கள்.",
    exploreHow: "இது எவ்வாறு செயல்படுகிறது",

    home: "முகப்பு",
    events: "நிகழ்வுகளை ஆராயுங்கள்",
    services: "சேவைகள்",
    vendors: "விற்பனையாளர்களைக் கண்டறியுங்கள்",
    about: "எங்களைப் பற்றி",
    contact: "தொடர்பு கொள்ள",
    account: "எனது கணக்கு",

    footerDescription: "ஒவ்வொரு கொண்டாட்டத்திற்கும் சரியான நிபுணர்கள். தமிழ்நாடு முழுவதும் வாடிக்கையாளர்களையும் நிகழ்வு நிபுணர்களையும் இணைக்கிறோம்.",

    footerExplore: "ஆராயுங்கள்",
    footerCompany: "நிறுவனம்",
    footerLegal: "சட்டப்பூர்வ தகவல்கள்",

    help: "உதவி மற்றும் கேள்விகள்",
    privacy: "தனியுரிமைக் கொள்கை",
    terms: "விதிமுறைகள் மற்றும் நிபந்தனைகள்",

    rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    tagline: "ஒவ்வொரு கொண்டாட்டத்திற்கும் சரியான நிபுணர்கள்."

  }

};


let currentLanguage = "en";


/* =====================================
   3. HTML ELEMENTS
===================================== */

const enquiryList = document.getElementById("enquiryList");

const searchInput = document.getElementById("searchEnquiry");

const statusFilter = document.getElementById("statusFilter");

const emptyState = document.getElementById("emptyState");

const totalCount = document.getElementById("totalCount");

const pendingCount = document.getElementById("pendingCount");

const respondedCount = document.getElementById("respondedCount");

const languageToggle = document.getElementById("languageToggle");

const mobileLanguageToggle = document.getElementById("mobileLanguageToggle");


/* =====================================
   4. UPDATE HEADER AND FOOTER ONLY
===================================== */

function updateHeaderFooter() {

  const selectedTranslations = translations[currentLanguage];


  // HEADER TRANSLATION
  document.querySelectorAll("[data-header-translate]").forEach(element => {

    const key = element.getAttribute("data-header-translate");

    if (selectedTranslations[key]) {

      element.textContent = selectedTranslations[key];

    }

  });


  // FOOTER TRANSLATION
  document.querySelectorAll("[data-footer-translate]").forEach(element => {

    const key = element.getAttribute("data-footer-translate");

    if (selectedTranslations[key]) {

      element.textContent = selectedTranslations[key];

    }

  });


  // UPDATE LANGUAGE BUTTONS
  const buttonText = currentLanguage === "en" ? "தமிழ்" : "English";

  if (languageToggle) {
    languageToggle.textContent = buttonText;
  }

  if (mobileLanguageToggle) {
    mobileLanguageToggle.textContent = buttonText;
  }


  // SET LANGUAGE FOR HEADER AND FOOTER FONT STYLING
  document.documentElement.lang = currentLanguage;

}


/* =====================================
   5. SUMMARY COUNTS
===================================== */

function updateSummary() {

  totalCount.textContent = enquiries.length;

  pendingCount.textContent = enquiries.filter(
    item => item.status === "pending"
  ).length;

  respondedCount.textContent = enquiries.filter(
    item => item.status === "responded"
  ).length;

}


/* =====================================
   6. DISPLAY ENQUIRIES
   ALWAYS IN ENGLISH
===================================== */

function displayEnquiries(data) {

  enquiryList.innerHTML = "";

  if (data.length === 0) {

    emptyState.hidden = false;

    return;

  }

  emptyState.hidden = true;

  data.forEach(item => {

    const card = document.createElement("article");

    card.className = "enquiry-card";


    card.innerHTML = `

      <div class="enquiry-header">

        <div class="vendor-info">

          <h3>${item.vendor}</h3>

          <p>${item.service}</p>

        </div>

        <span class="status ${item.status}">

          ${item.status === "pending" ? "Pending" : "Responded"}

        </span>

      </div>


      <div class="enquiry-details">

        <div class="detail-item">

          <small>Event Type</small>

          <strong>${item.event}</strong>

        </div>


        <div class="detail-item">

          <small>Event Date</small>

          <strong>${item.date}</strong>

        </div>


        <div class="detail-item">

          <small>Submitted On</small>

          <strong>${item.submitted}</strong>

        </div>


        <div class="detail-item">

          <small>Enquiry ID</small>

          <strong>${item.id}</strong>

        </div>

      </div>


      <div class="enquiry-message">

        <strong>Your Message:</strong>

        <p>${item.message}</p>

      </div>


      ${
        item.status === "responded"

        ? `

          <div class="vendor-response">

            <h4>✓ Vendor Response</h4>

            <p>${item.response}</p>

          </div>

        `

        : `

          <div class="pending-message">

            ◷ Waiting for the vendor to respond to your enquiry.

          </div>

        `
      }


      <div class="enquiry-footer">

        <span class="enquiry-date">

          Submitted on ${item.submitted}

        </span>

        <span class="enquiry-id">

          ${item.id}

        </span>

      </div>

    `;


    enquiryList.appendChild(card);

  });

}


/* =====================================
   7. SEARCH AND FILTER
===================================== */

function filterEnquiries() {

  const searchText = searchInput.value.toLowerCase().trim();

  const selectedStatus = statusFilter.value;

  const filteredData = enquiries.filter(item => {

    const searchableText = `

      ${item.vendor}
      ${item.service}
      ${item.event}
      ${item.id}

    `.toLowerCase();

    const matchesSearch = searchableText.includes(searchText);

    const matchesStatus =
      selectedStatus === "all" ||
      item.status === selectedStatus;

    return matchesSearch && matchesStatus;

  });

  displayEnquiries(filteredData);

}


/* =====================================
   8. LANGUAGE SWITCH
===================================== */

function toggleLanguage() {

  currentLanguage = currentLanguage === "en" ? "ta" : "en";

  // Only update header and footer.
  // Main content is deliberately not translated.
  updateHeaderFooter();

}


/* =====================================
   9. LANGUAGE BUTTON EVENTS
===================================== */

if (languageToggle) {

  languageToggle.addEventListener("click", toggleLanguage);

}

if (mobileLanguageToggle) {

  mobileLanguageToggle.addEventListener("click", toggleLanguage);

}


/* =====================================
   10. SEARCH EVENTS
===================================== */

searchInput.addEventListener("input", filterEnquiries);

statusFilter.addEventListener("change", filterEnquiries);


/* =====================================
   11. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

  });

}


/* =====================================
   12. CURRENT YEAR
===================================== */

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


/* =====================================
   13. INITIAL PAGE LOAD
===================================== */

updateSummary();

displayEnquiries(enquiries);

updateHeaderFooter();
