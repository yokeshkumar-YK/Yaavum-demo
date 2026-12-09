/* =========================================
   YAAVUM - HELP & FAQ JAVASCRIPT
========================================= */

/* =====================================
   FAQ DATABASE
===================================== */

const faqData = [
  // GENERAL QUESTIONS

  {
    id: 1,
    category: "general",

    question: "What is YAAVUM?",

    answer:
      "YAAVUM is a Tamil Nadu-focused marketplace that helps customers discover and connect with independent event professionals and service providers. Customers can explore vendors across different occasions and service categories.",
  },

  {
    id: 2,
    category: "general",

    question: "What services can I find on YAAVUM?",

    answer:
      "You can discover catering, photography, videography, decoration, makeup, venues, transportation, entertainment, printing, gifts, floral services and many other event-related services.",
  },

  {
    id: 3,
    category: "general",

    question: "Which locations does YAAVUM support?",

    answer:
      "YAAVUM is designed for Tamil Nadu, with the aim of connecting customers and vendors across all 38 districts. Availability of vendors may vary depending on the location and service category.",
  },

  {
    id: 4,
    category: "general",

    question: "Is YAAVUM an event management company?",

    answer:
      "No. YAAVUM is a vendor discovery and connection platform. It helps customers find independent professionals. Customers can contact and coordinate directly with their selected vendors.",
  },

  {
    id: 5,
    category: "general",

    question: "Can I use YAAVUM in Tamil?",

    answer:
      "Yes. YAAVUM is designed to support both English and Tamil. You can use the language toggle in the website navigation to switch between available languages.",
  },

  // CUSTOMER QUESTIONS

  {
    id: 6,
    category: "customer",

    question: "How can I find a vendor on YAAVUM?",

    answer:
      "Visit the Find Vendors page. You can search using a service name, choose your district, explore vendor categories and view available vendor profiles.",
  },

  {
    id: 7,
    category: "customer",

    question: "Can I find vendors near my location?",

    answer:
      "Yes. You can use the location filter to explore vendors in your preferred Tamil Nadu district. The results depend on the vendors available in that location.",
  },

  {
    id: 8,
    category: "customer",

    question: "Can I compare different vendors?",

    answer:
      "You can explore different vendor profiles and compare the information displayed, such as services, locations, portfolio images and available pricing details.",
  },

  {
    id: 9,
    category: "customer",

    question: "Are all vendors verified by YAAVUM?",

    answer:
      "Vendor verification should be based on the checks completed by YAAVUM. A verification badge should only be displayed for vendors whose verification process has actually been completed.",
  },

  {
    id: 10,
    category: "customer",

    question: "Can I contact a vendor directly?",

    answer:
      "YAAVUM is designed to connect customers with independent vendors. Where contact options are available, customers can use the provided contact details or enquiry options to communicate with vendors.",
  },

  // VENDOR QUESTIONS

  {
    id: 11,
    category: "vendor",

    question: "Who can register as a YAAVUM vendor?",

    answer:
      "Independent professionals, service providers, businesses and event-related vendors who provide relevant services in supported locations can apply to join YAAVUM.",
  },

  {
    id: 12,
    category: "vendor",

    question: "How can I register my business on YAAVUM?",

    answer:
      "Visit the Become a Vendor page and follow the vendor registration process. Provide your business information, service categories, contact details and other requested information.",
  },

  {
    id: 13,
    category: "vendor",

    question: "What information should I provide during vendor registration?",

    answer:
      "You may be asked to provide your business name, owner or contact person details, phone number, email address, service categories, business location, service descriptions and portfolio information.",
  },

  {
    id: 14,
    category: "vendor",

    question: "Can I list multiple services under one business?",

    answer:
      "Yes. If your business provides multiple relevant services, you can select the applicable service categories during registration or through the vendor profile management process, depending on the available features.",
  },

  {
    id: 15,
    category: "vendor",

    question: "Can I update my vendor profile?",

    answer:
      "Vendor profile management is intended to allow vendors to maintain their business information, services, pricing details, contact information and portfolio.",
  },

  {
    id: 16,
    category: "vendor",

    question: "How will I receive customer enquiries?",

    answer:
      "Customer enquiries are intended to be shared with the relevant vendors through the available enquiry and communication features. The exact notification options depend on the features enabled on YAAVUM.",
  },

  {
    id: 17,
    category: "vendor",

    question: "Can vendors choose their service locations?",

    answer:
      "Vendors can specify their business location and the districts or areas they serve, depending on the available vendor profile options.",
  },

  // REGISTRATION QUESTIONS

  {
    id: 18,
    category: "registration",

    question: "How can I create a customer account?",

    answer:
      "Visit the Login or Registration page and follow the customer sign-up process. Enter the requested information to create your account.",
  },

  {
    id: 19,
    category: "registration",

    question: "Is customer registration different from vendor registration?",

    answer:
      "Yes. Customer registration is intended for people who want to discover and connect with service providers. Vendor registration is for independent professionals and businesses that want to showcase their services.",
  },

  {
    id: 20,
    category: "registration",

    question: "What happens after vendor registration?",

    answer:
      "After submitting the vendor application, the information may be reviewed as part of the vendor onboarding process. Vendors should follow any additional instructions communicated by the YAAVUM team.",
  },

  {
    id: 21,
    category: "registration",

    question: "What should I do if I forget my password?",

    answer:
      "Use the Forgot Password option on the login page, if available, and follow the account recovery instructions.",
  },

  // ENQUIRY AND BOOKING QUESTIONS

  {
    id: 22,
    category: "enquiry",

    question: "How can I send an enquiry to a vendor?",

    answer:
      "Explore the vendor directory, open the profile of your preferred vendor and use the enquiry option if it is available. Provide your event requirements and contact information.",
  },

  {
    id: 23,
    category: "enquiry",

    question: "What details should I include in an enquiry?",

    answer:
      "Include the type of event, required service, event date, location, approximate budget, expected requirements and your contact information. Providing clear details helps vendors understand your needs.",
  },

  {
    id: 24,
    category: "enquiry",

    question: "Does sending an enquiry confirm my booking?",

    answer:
      "No. Sending an enquiry is a way to express your interest and communicate your requirements. It does not automatically confirm a booking. You should discuss availability, pricing and terms with the vendor.",
  },

  {
    id: 25,
    category: "enquiry",

    question: "How can I confirm a booking with a vendor?",

    answer:
      "After discussing your requirements, availability, pricing and payment terms directly with the vendor, follow the confirmation process agreed upon between you and that vendor.",
  },

  {
    id: 26,
    category: "enquiry",

    question: "Can I enquire with multiple vendors?",

    answer:
      "Yes. You can explore different vendors and contact the professionals who best match your requirements, subject to the enquiry features available on YAAVUM.",
  },

  {
    id: 27,
    category: "enquiry",

    question: "Who should I contact for cancellation or refund questions?",

    answer:
      "Since services are provided by independent vendors, customers should review the agreed terms and contact the relevant vendor regarding cancellations and refunds. Contact YAAVUM support if you need assistance with a platform-related concern.",
  },
];

/* =====================================
   LANGUAGE TRANSLATIONS
===================================== */

const faqTranslations = {
  en: {
    announcement:
      "Discover trusted professionals for every celebration across Tamil Nadu.",

    exploreHow: "Explore how it works",

    home: "Home",
    exploreEvents: "Explore Events",
    services: "Services",
    findVendors: "Find Vendors",
    about: "About Us",
    contact: "Contact",
    login: "Login",
    becomeVendor: "Become a Vendor",

    faqLabel: "HELP CENTRE",

    faqTitle: "How can we <span>help you?</span>",

    faqDescription:
      "Find answers to common questions about discovering vendors, registering your account and connecting with professionals through YAAVUM.",

    faqSearchPlaceholder: "Search your questions...",

    searchButton: "Search",

    popularQuestions: "Popular searches:",

    faqSectionLabel: "FIND YOUR ANSWERS",

    faqSectionTitle: "Frequently Asked <span>Questions</span>",

    faqSectionDescription: "Select a topic to find the information you need.",

    faqTopics: "Help Topics",

    allQuestions: "All Questions",

    generalQuestions: "General Questions",

    customerQuestions: "Customer Help",

    vendorQuestions: "Vendor Help",

    registrationQuestions: "Registration",

    enquiryQuestions: "Enquiries & Bookings",

    expandAll: "Expand All",

    collapseAll: "Collapse All",

    noQuestionsFound: "No questions found",

    noQuestionsDescription:
      "Try another keyword or select a different category.",

    clearSearch: "Clear Search",

    supportLabel: "STILL NEED HELP?",

    supportTitle: "Couldn't find your answer?",

    supportDescription:
      "Our team can help you understand how YAAVUM works. Get in touch with us for further assistance.",

    contactSupport: "Contact Support",

    learnHow: "Learn How It Works →",

    footerDescription:
      "Every Celebration Finds Its Experts. Connecting customers with independent event professionals across Tamil Nadu.",

    footerExplore: "Explore",

    footerCompany: "Company",

    footerLegal: "Legal",

    helpFaq: "Help & FAQ",

    privacy: "Privacy Policy",

    terms: "Terms & Conditions",

    guidelines: "Vendor Guidelines",

    allRights: "All rights reserved.",

    footerTagline: "Every Celebration Finds Its Experts.",
  },

  ta: {
    announcement:
      "தமிழ்நாட்டின் ஒவ்வொரு கொண்டாட்டத்திற்கும் நம்பகமான சேவை நிபுணர்களைக் கண்டறியுங்கள்.",

    exploreHow: "இது எவ்வாறு செயல்படுகிறது",

    home: "முகப்பு",
    exploreEvents: "நிகழ்வுகள்",
    services: "சேவைகள்",
    findVendors: "சேவை வழங்குநர்கள்",
    about: "எங்களைப் பற்றி",
    contact: "தொடர்பு",
    login: "உள்நுழைய",
    becomeVendor: "சேவை வழங்குநராக இணையுங்கள்",

    faqLabel: "உதவி மையம்",

    faqTitle: "நாங்கள் உங்களுக்கு <span>எவ்வாறு உதவலாம்?</span>",

    faqDescription:
      "YAAVUM மூலம் சேவை வழங்குநர்களைக் கண்டறிதல், கணக்குப் பதிவு செய்தல் மற்றும் நிபுணர்களுடன் தொடர்புகொள்வது பற்றிய பொதுவான கேள்விகளுக்கான பதில்களைக் கண்டறியுங்கள்.",

    faqSearchPlaceholder: "உங்கள் கேள்வியைத் தேடுங்கள்...",

    searchButton: "தேடு",

    popularQuestions: "பிரபலமான தேடல்கள்:",

    faqSectionLabel: "உங்கள் பதில்களைக் கண்டறியுங்கள்",

    faqSectionTitle: "அடிக்கடி கேட்கப்படும் <span>கேள்விகள்</span>",

    faqSectionDescription:
      "உங்களுக்குத் தேவையான தகவலைப் பெற ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும்.",

    faqTopics: "உதவி தலைப்புகள்",

    allQuestions: "அனைத்து கேள்விகள்",

    generalQuestions: "பொதுவான கேள்விகள்",

    customerQuestions: "வாடிக்கையாளர் உதவி",

    vendorQuestions: "சேவை வழங்குநர் உதவி",

    registrationQuestions: "பதிவு செய்தல்",

    enquiryQuestions: "விசாரணைகள் மற்றும் முன்பதிவுகள்",

    expandAll: "அனைத்தையும் விரிக்கவும்",

    collapseAll: "அனைத்தையும் சுருக்கவும்",

    noQuestionsFound: "கேள்விகள் எதுவும் கிடைக்கவில்லை",

    noQuestionsDescription:
      "வேறு சொற்களைப் பயன்படுத்தித் தேடுங்கள் அல்லது வேறு தலைப்பைத் தேர்ந்தெடுக்கவும்.",

    clearSearch: "தேடலை நீக்கவும்",

    supportLabel: "இன்னும் உதவி தேவையா?",

    supportTitle: "உங்கள் பதில் கிடைக்கவில்லையா?",

    supportDescription:
      "YAAVUM எவ்வாறு செயல்படுகிறது என்பதைப் புரிந்துகொள்ள எங்கள் குழு உதவும். கூடுதல் உதவிக்கு எங்களைத் தொடர்புகொள்ளுங்கள்.",

    contactSupport: "உதவியைத் தொடர்புகொள்ளுங்கள்",

    learnHow: "செயல்படும் முறையை அறியுங்கள் →",

    footerDescription:
      "ஒவ்வொரு கொண்டாட்டத்திற்கும் சிறந்த நிபுணர்கள். தமிழ்நாடு முழுவதும் வாடிக்கையாளர்களையும் தனிப்பட்ட சேவை நிபுணர்களையும் இணைக்கிறது.",

    footerExplore: "ஆராயுங்கள்",

    footerCompany: "நிறுவனம்",

    footerLegal: "சட்ட விவரங்கள்",

    helpFaq: "உதவி மற்றும் கேள்விகள்",

    privacy: "தனியுரிமைக் கொள்கை",

    terms: "விதிமுறைகள் மற்றும் நிபந்தனைகள்",

    guidelines: "சேவை வழங்குநர் வழிகாட்டுதல்கள்",

    allRights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",

    footerTagline: "ஒவ்வொரு கொண்டாட்டத்திற்கும் சிறந்த நிபுணர்கள்.",
  },
};

/* =====================================
   CATEGORY TRANSLATIONS
===================================== */

const categoryTranslations = {
  en: {
    all: "All Questions",
    general: "General Questions",
    customer: "Customer Help",
    vendor: "Vendor Help",
    registration: "Registration",
    enquiry: "Enquiries & Bookings",
  },

  ta: {
    all: "அனைத்து கேள்விகள்",
    general: "பொதுவான கேள்விகள்",
    customer: "வாடிக்கையாளர் உதவி",
    vendor: "சேவை வழங்குநர் உதவி",
    registration: "பதிவு செய்தல்",
    enquiry: "விசாரணைகள் மற்றும் முன்பதிவுகள்",
  },
};

/* =====================================
   QUESTION TRANSLATIONS
===================================== */

const faqQuestionTranslations = {
  ta: {
    1: {
      question: "YAAVUM என்றால் என்ன?",
      answer:
        "YAAVUM என்பது தமிழ்நாட்டை மையமாகக் கொண்ட ஒரு சேவை வழங்குநர் தேடல் தளமாகும். பல்வேறு நிகழ்வுகளுக்கான சுயாதீன சேவை நிபுணர்களைக் கண்டறிந்து அவர்களுடன் தொடர்புகொள்ள வாடிக்கையாளர்களுக்கு இது உதவுகிறது.",
    },

    2: {
      question: "YAAVUM-ல் என்னென்ன சேவைகளைக் கண்டறியலாம்?",
      answer:
        "உணவு வழங்குதல், புகைப்படம் மற்றும் வீடியோ பதிவு, அலங்காரம், அழகுக்கலை, நிகழ்வு அரங்குகள், போக்குவரத்து, பொழுதுபோக்கு, அச்சிடுதல், பரிசுப் பொருட்கள், மலர் அலங்காரம் மற்றும் பல நிகழ்வு தொடர்பான சேவைகளைக் கண்டறியலாம்.",
    },

    3: {
      question: "YAAVUM எந்தெந்த இடங்களில் செயல்படும்?",
      answer:
        "தமிழ்நாட்டின் 38 மாவட்டங்களிலும் வாடிக்கையாளர்களையும் சேவை வழங்குநர்களையும் இணைப்பதே YAAVUM-ன் நோக்கமாகும். சேவைகளின் கிடைக்கும் தன்மை இடம் மற்றும் பிரிவைப் பொறுத்து மாறுபடலாம்.",
    },

    4: {
      question: "YAAVUM ஒரு நிகழ்ச்சி ஏற்பாட்டு நிறுவனமா?",
      answer:
        "இல்லை. YAAVUM ஒரு சேவை வழங்குநர் தேடல் மற்றும் இணைப்பு தளமாகும். வாடிக்கையாளர்கள் சுயாதீன சேவை நிபுணர்களைக் கண்டறிந்து அவர்களுடன் நேரடியாகத் தொடர்புகொள்ள உதவுகிறது.",
    },

    5: {
      question: "YAAVUM-ஐ தமிழில் பயன்படுத்த முடியுமா?",
      answer:
        "ஆம். YAAVUM ஆங்கிலம் மற்றும் தமிழ் மொழிகளை ஆதரிக்கும் வகையில் உருவாக்கப்படுகிறது. இணையதளத்தின் மொழி மாற்று பொத்தானைப் பயன்படுத்தி மொழியை மாற்றலாம்.",
    },

    6: {
      question: "YAAVUM-ல் சேவை வழங்குநரை எவ்வாறு கண்டறிவது?",
      answer:
        "சேவை வழங்குநர்கள் பக்கத்திற்குச் செல்லுங்கள். சேவையின் பெயரைத் தேடலாம், மாவட்டத்தைத் தேர்ந்தெடுக்கலாம், பிரிவுகளை ஆராயலாம் மற்றும் கிடைக்கும் சேவை வழங்குநர்களின் விவரங்களைக் காணலாம்.",
    },

    7: {
      question:
        "எனது இருப்பிடத்திற்கு அருகிலுள்ள சேவை வழங்குநர்களைக் கண்டறிய முடியுமா?",
      answer:
        "ஆம். உங்கள் விருப்பமான தமிழ்நாடு மாவட்டத்தைத் தேர்ந்தெடுத்து சேவை வழங்குநர்களைத் தேடலாம். முடிவுகள் அந்த இடத்தில் கிடைக்கும் சேவைகளைப் பொறுத்தது.",
    },

    8: {
      question: "வெவ்வேறு சேவை வழங்குநர்களை ஒப்பிட முடியுமா?",
      answer:
        "வெவ்வேறு சேவை வழங்குநர்களின் விவரங்கள், சேவைகள், இருப்பிடம், புகைப்படத் தொகுப்பு மற்றும் கிடைக்கும் விலை விவரங்களை ஆராய்ந்து ஒப்பிடலாம்.",
    },

    9: {
      question:
        "அனைத்து சேவை வழங்குநர்களும் YAAVUM மூலம் சரிபார்க்கப்பட்டவர்களா?",
      answer:
        "YAAVUM முடித்த சரிபார்ப்பு செயல்முறையின் அடிப்படையில் மட்டுமே சரிபார்ப்பு குறியீடு வழங்கப்பட வேண்டும். உண்மையில் சரிபார்க்கப்பட்ட சேவை வழங்குநர்களுக்கு மட்டுமே அந்தக் குறியீடு காட்டப்படும்.",
    },

    10: {
      question: "சேவை வழங்குநரை நேரடியாகத் தொடர்புகொள்ள முடியுமா?",
      answer:
        "ஆம். YAAVUM வாடிக்கையாளர்களையும் சுயாதீன சேவை வழங்குநர்களையும் இணைக்க வடிவமைக்கப்பட்டுள்ளது. தொடர்பு விவரங்கள் அல்லது விசாரணை வசதிகள் கிடைக்கும் இடங்களில் அவற்றைப் பயன்படுத்தலாம்.",
    },

    11: {
      question: "யார் YAAVUM சேவை வழங்குநராகப் பதிவு செய்யலாம்?",
      answer:
        "தனிப்பட்ட நிபுணர்கள், சேவை வழங்குநர்கள், நிறுவனங்கள் மற்றும் நிகழ்வு தொடர்பான சேவைகளை வழங்கும் வணிகங்கள் பதிவு செய்ய விண்ணப்பிக்கலாம்.",
    },

    12: {
      question: "YAAVUM-ல் எனது வணிகத்தை எவ்வாறு பதிவு செய்வது?",
      answer:
        "சேவை வழங்குநராக இணையுங்கள் பக்கத்திற்குச் சென்று பதிவு செயல்முறையைப் பின்பற்றுங்கள். வணிக விவரங்கள், சேவைப் பிரிவுகள் மற்றும் தொடர்பு விவரங்களை வழங்குங்கள்.",
    },

    13: {
      question: "பதிவு செய்யும்போது என்ன விவரங்களை வழங்க வேண்டும்?",
      answer:
        "வணிகப் பெயர், உரிமையாளர் அல்லது தொடர்பு நபரின் விவரங்கள், தொலைபேசி எண், மின்னஞ்சல் முகவரி, சேவைப் பிரிவுகள், வணிக இருப்பிடம் மற்றும் சேவை விவரங்கள் கேட்கப்படலாம்.",
    },

    14: {
      question: "ஒரே வணிகத்தின் கீழ் பல சேவைகளைப் பட்டியலிட முடியுமா?",
      answer:
        "ஆம். உங்கள் நிறுவனம் பல தொடர்புடைய சேவைகளை வழங்கினால், கிடைக்கும் வசதிகளின் அடிப்படையில் பொருத்தமான சேவைப் பிரிவுகளைத் தேர்ந்தெடுக்கலாம்.",
    },

    15: {
      question: "எனது சேவை வழங்குநர் சுயவிவரத்தைப் புதுப்பிக்க முடியுமா?",
      answer:
        "சேவை வழங்குநர்கள் தங்களது வணிகத் தகவல்கள், சேவைகள், விலை விவரங்கள், தொடர்புத் தகவல்கள் மற்றும் புகைப்படத் தொகுப்பைப் பராமரிக்க சுயவிவர மேலாண்மை வசதி உருவாக்கப்படுகிறது.",
    },

    16: {
      question: "வாடிக்கையாளர்களின் விசாரணைகளை எவ்வாறு பெறுவது?",
      answer:
        "விசாரணை மற்றும் தொடர்பு வசதிகள் மூலம் வாடிக்கையாளர்களின் கோரிக்கைகள் தொடர்புடைய சேவை வழங்குநர்களுடன் பகிரப்பட வேண்டும். அறிவிப்பு வசதிகள் செயல்படுத்தப்பட்ட அம்சங்களைப் பொறுத்தது.",
    },

    17: {
      question:
        "சேவை வழங்குநர்கள் தங்களின் சேவை மாவட்டங்களைத் தேர்ந்தெடுக்க முடியுமா?",
      answer:
        "ஆம். கிடைக்கும் சுயவிவர வசதிகளின் அடிப்படையில் வணிக இருப்பிடம் மற்றும் சேவை வழங்கும் மாவட்டங்கள் அல்லது பகுதிகளைத் தெரிவிக்கலாம்.",
    },

    18: {
      question: "வாடிக்கையாளர் கணக்கை எவ்வாறு உருவாக்குவது?",
      answer:
        "உள்நுழைவு அல்லது பதிவு பக்கத்திற்குச் சென்று வாடிக்கையாளர் பதிவு செயல்முறையைப் பின்பற்றுங்கள். கேட்கப்படும் விவரங்களை உள்ளிட்டு கணக்கை உருவாக்குங்கள்.",
    },

    19: {
      question:
        "வாடிக்கையாளர் பதிவுக்கும் சேவை வழங்குநர் பதிவுக்கும் என்ன வித்தியாசம்?",
      answer:
        "வாடிக்கையாளர் பதிவு சேவைகளைத் தேடி நிபுணர்களுடன் தொடர்புகொள்ள உதவுகிறது. சேவை வழங்குநர் பதிவு தங்களின் சேவைகளைப் பட்டியலிட விரும்பும் தனிநபர்கள் மற்றும் நிறுவனங்களுக்கானது.",
    },

    20: {
      question: "சேவை வழங்குநராகப் பதிவு செய்த பிறகு என்ன நடக்கும்?",
      answer:
        "பதிவு விண்ணப்பத்தைச் சமர்ப்பித்த பிறகு, வழங்கப்பட்ட விவரங்கள் சேவை வழங்குநர் இணைப்பு செயல்முறையின் ஒரு பகுதியாகப் பரிசீலிக்கப்படலாம்.",
    },

    21: {
      question: "கடவுச்சொல்லை மறந்துவிட்டால் என்ன செய்வது?",
      answer:
        "உள்நுழைவு பக்கத்தில் உள்ள கடவுச்சொல்லை மறந்துவிட்டீர்களா என்ற வசதியைப் பயன்படுத்தி கணக்கை மீட்டெடுக்கும் வழிமுறைகளைப் பின்பற்றுங்கள்.",
    },

    22: {
      question: "சேவை வழங்குநருக்கு எவ்வாறு விசாரணை அனுப்புவது?",
      answer:
        "சேவை வழங்குநர்கள் பட்டியலை ஆராய்ந்து விருப்பமான சுயவிவரத்தைத் திறக்கவும். விசாரணை வசதி இருந்தால் அதைப் பயன்படுத்தி உங்கள் நிகழ்வு மற்றும் சேவைத் தேவைகளை அனுப்புங்கள்.",
    },

    23: {
      question: "விசாரணையில் என்ன விவரங்களைச் சேர்க்க வேண்டும்?",
      answer:
        "நிகழ்வின் வகை, தேவையான சேவை, நிகழ்வு தேதி, இடம், தோராயமான பட்ஜெட், தேவைகள் மற்றும் தொடர்பு விவரங்களைச் சேர்க்கவும்.",
    },

    24: {
      question: "விசாரணை அனுப்பினால் முன்பதிவு உறுதியாகிவிடுமா?",
      answer:
        "இல்லை. விசாரணை அனுப்புவது உங்கள் ஆர்வத்தையும் தேவைகளையும் தெரிவிக்கும் வழியாகும். அது தானாகவே முன்பதிவை உறுதிப்படுத்தாது. சேவை வழங்குநருடன் கிடைக்கும் தேதி, விலை மற்றும் நிபந்தனைகளைப் பேச வேண்டும்.",
    },

    25: {
      question: "சேவை வழங்குநருடன் முன்பதிவை எவ்வாறு உறுதிப்படுத்துவது?",
      answer:
        "உங்கள் தேவைகள், தேதி, விலை மற்றும் கட்டண நிபந்தனைகள் குறித்து சேவை வழங்குநருடன் பேசிய பிறகு, இருவரும் ஒப்புக்கொண்ட முறையில் முன்பதிவை உறுதிப்படுத்துங்கள்.",
    },

    26: {
      question: "பல சேவை வழங்குநர்களிடம் விசாரணை செய்ய முடியுமா?",
      answer:
        "ஆம். உங்கள் தேவைகளுக்குப் பொருத்தமான பல்வேறு சேவை வழங்குநர்களை ஆராய்ந்து அவர்களிடம் விசாரணை செய்யலாம்.",
    },

    27: {
      question:
        "ரத்து செய்தல் அல்லது பணத்தைத் திரும்பப் பெறுவது குறித்து யாரைத் தொடர்புகொள்வது?",
      answer:
        "சேவைகள் சுயாதீன சேவை வழங்குநர்களால் வழங்கப்படுவதால், ரத்து செய்தல் மற்றும் பணத்தைத் திரும்பப் பெறுதல் தொடர்பாக சம்பந்தப்பட்ட சேவை வழங்குநரைத் தொடர்புகொள்ளுங்கள். தளச் சேவை தொடர்பான சிக்கல்களுக்கு YAAVUM உதவியை அணுகலாம்.",
    },
  },
};

/* =====================================
   STATE
===================================== */

let currentCategory = "all";

let currentSearch = "";

let currentLanguage = "en";

let allExpanded = false;

/* =====================================
   DOM ELEMENTS
===================================== */

const faqList = document.getElementById("faqList");

const faqSearch = document.getElementById("faqSearch");

const faqSearchButton = document.getElementById("faqSearchButton");

const faqResultCount = document.getElementById("faqResultCount");

const faqCategoryTitle = document.getElementById("faqCategoryTitle");

const faqEmpty = document.getElementById("faqEmpty");

const allCount = document.getElementById("allCount");

const expandAllButton = document.getElementById("expandAll");

/* =====================================
   HTML ESCAPE
===================================== */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

/* =====================================
   GET QUESTION TEXT
===================================== */

function getQuestion(question) {
  const translated = faqQuestionTranslations.ta?.[question.id];

  if (currentLanguage === "ta" && translated) {
    return translated.question;
  }

  return question.question;
}

/* =====================================
   GET ANSWER TEXT
===================================== */

function getAnswer(question) {
  const translated = faqQuestionTranslations.ta?.[question.id];

  if (currentLanguage === "ta" && translated) {
    return translated.answer;
  }

  return question.answer;
}

/* =====================================
   GET FILTERED QUESTIONS
===================================== */

function getFilteredQuestions() {
  return faqData.filter(function (faq) {
    const matchesCategory =
      currentCategory === "all" || faq.category === currentCategory;

    const searchableText = [
      faq.question,

      faq.answer,

      getQuestion(faq),

      getAnswer(faq),

      faq.category,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(currentSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}

/* =====================================
   RENDER FAQ QUESTIONS
===================================== */

function renderFAQs() {
  const filteredFAQs = getFilteredQuestions();

  faqList.innerHTML = "";

  filteredFAQs.forEach(function (faq) {
    const questionElement = document.createElement("div");

    questionElement.className = "faq-item";

    const questionText = getQuestion(faq);

    const answerText = getAnswer(faq);

    questionElement.innerHTML = `

            <button
                class="faq-question"
                type="button"
                aria-expanded="false">

                <span class="faq-question-text">

                    ${escapeHTML(questionText)}

                </span>

                <span class="faq-arrow" aria-hidden="true">

                    +

                </span>

            </button>


            <div class="faq-answer">

                <div class="faq-answer-inner">

                    <div class="faq-answer-content">

                        ${escapeHTML(answerText)}

                    </div>

                </div>

            </div>

        `;

    const questionButton = questionElement.querySelector(".faq-question");

    questionButton.addEventListener("click", function () {
      toggleFAQ(questionElement);
    });

    faqList.appendChild(questionElement);

    if (allExpanded) {
      questionElement.classList.add("open");

      questionButton.setAttribute("aria-expanded", "true");
    }
  });

  updateFAQInformation(filteredFAQs.length);
}

/* =====================================
   UPDATE FAQ INFORMATION
===================================== */

function updateFAQInformation(count) {
  const categoryNames = categoryTranslations[currentLanguage];

  faqCategoryTitle.textContent = categoryNames[currentCategory];

  const countText =
    currentLanguage === "ta"
      ? `${count} கேள்விகள் கிடைத்துள்ளன`
      : `${count} questions found`;

  faqResultCount.textContent = countText;

  allCount.textContent = faqData.length;

  faqEmpty.hidden = count !== 0;

  faqList.style.display = count === 0 ? "none" : "flex";
}

/* =====================================
   TOGGLE ACCORDION
===================================== */

function toggleFAQ(element) {
  const isOpen = element.classList.contains("open");

  const button = element.querySelector(".faq-question");

  element.classList.toggle("open", !isOpen);

  button.setAttribute("aria-expanded", String(!isOpen));

  updateExpandButton();
}

/* =====================================
   EXPAND / COLLAPSE ALL
===================================== */

function toggleAllFAQs() {
  const items = faqList.querySelectorAll(".faq-item");

  if (!items.length) return;

  allExpanded = !allExpanded;

  items.forEach(function (item) {
    item.classList.toggle("open", allExpanded);

    item
      .querySelector(".faq-question")

      .setAttribute("aria-expanded", String(allExpanded));
  });

  updateExpandButton();
}

function updateExpandButton() {
  const items = faqList.querySelectorAll(".faq-item");

  const openItems = faqList.querySelectorAll(".faq-item.open");

  allExpanded = items.length > 0 && items.length === openItems.length;

  const translations = faqTranslations[currentLanguage];

  expandAllButton.textContent = allExpanded
    ? translations.collapseAll
    : translations.expandAll;
}

/* =====================================
   CATEGORY FILTER
===================================== */

function selectCategory(category) {
  currentCategory = category;

  allExpanded = false;

  document.querySelectorAll(".faq-category").forEach(function (button) {
    button.classList.toggle(
      "active",

      button.dataset.category === category,
    );
  });

  renderFAQs();
}

/* =====================================
   SEARCH QUESTIONS
===================================== */

function searchFAQs() {
  currentSearch = faqSearch.value.trim();

  allExpanded = false;

  renderFAQs();
}

faqSearch.addEventListener("input", searchFAQs);

faqSearchButton.addEventListener("click", searchFAQs);

faqSearch.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchFAQs();
  }
});

/* =====================================
   CATEGORY BUTTON EVENTS
===================================== */

document.querySelectorAll(".faq-category").forEach(function (button) {
  button.addEventListener("click", function () {
    selectCategory(button.dataset.category);
  });
});

/* =====================================
   POPULAR SEARCH BUTTONS
===================================== */

document.querySelectorAll(".search-suggestion").forEach(function (button) {
  button.addEventListener("click", function () {
    faqSearch.value = button.dataset.search;

    currentCategory = "all";

    selectCategory("all");

    searchFAQs();

    document.querySelector(".faq-section").scrollIntoView({
      behavior: "smooth",
    });
  });
});

/* =====================================
   EXPAND ALL BUTTON
===================================== */

expandAllButton.addEventListener("click", toggleAllFAQs);

/* =====================================
   RESET SEARCH
===================================== */

document.getElementById("resetFaq").addEventListener("click", function () {
  faqSearch.value = "";

  currentSearch = "";

  currentCategory = "all";

  allExpanded = false;

  selectCategory("all");
});

/* =====================================
   LANGUAGE SWITCHING
===================================== */

function applyLanguage(language) {
  currentLanguage = language;

  document.body.classList.toggle(
    "tamil-language",

    language === "ta",
  );

  document.documentElement.lang = language;

  const translations = faqTranslations[language];

  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;

    if (translations[key]) {
      element.innerHTML = translations[key];
    }
  });

  document
    .querySelectorAll("[data-i18n-placeholder]")
    .forEach(function (element) {
      const key = element.dataset.i18nPlaceholder;

      if (translations[key]) {
        element.placeholder = translations[key];
      }
    });

  const languageButtons = [
    document.getElementById("languageToggle"),

    document.getElementById("mobileLanguageToggle"),
  ];

  languageButtons.forEach(function (button) {
    if (button) {
      button.textContent = language === "en" ? "தமிழ்" : "English";
    }
  });

  localStorage.setItem("yaavumLanguage", language);

  allExpanded = false;

  renderFAQs();
}

/* =====================================
   LANGUAGE BUTTON EVENTS
===================================== */

function toggleLanguage() {
  const newLanguage = currentLanguage === "en" ? "ta" : "en";

  applyLanguage(newLanguage);
}

document
  .getElementById("languageToggle")

  .addEventListener("click", toggleLanguage);

document
  .getElementById("mobileLanguageToggle")

  .addEventListener("click", toggleLanguage);

/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute(
    "aria-expanded",

    String(isOpen),
  );

  menuToggle.setAttribute(
    "aria-label",

    isOpen ? "Close navigation" : "Open navigation",
  );
});

document.querySelectorAll("#navLinks a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* =====================================
   FOOTER YEAR
===================================== */

document.getElementById("currentYear").textContent = new Date().getFullYear();

/* =====================================
   INITIALIZE FAQ PAGE
===================================== */

function initializeFAQ() {
  const savedLanguage = localStorage.getItem("yaavumLanguage");

  applyLanguage(savedLanguage === "ta" ? "ta" : "en");

  renderFAQs();
}

initializeFAQ();
