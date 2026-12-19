document.addEventListener("DOMContentLoaded", function () {
  // =========================================
  // 1. DEFAULT PROFILE INFORMATION
  // =========================================

  const defaultProfile = {
    businessName: "Kaveri Frames & Stories",
    category: "Photography & Videography",
    tagline:
      "Candid & Traditional South Indian Wedding Photography, Cinema & Curated Albums across Tamil Nadu.",
    yearsExp: "8+ Years",
    teamSize: "6 Full-Time Specialists",
    languages: "Tamil, English, Malayalam",
    gstReg: "33AABCK4821M1Z5",
    serviceAreas: "Coimbatore, Tiruppur, Erode, Pollachi, Ooty",
    aboutBusiness:
      "Founded in Coimbatore, Kaveri Frames & Stories specializes in candid and traditional Tamil Nadu wedding photography, cinematic highlight films, and handcrafted heirloom albums. Our team works closely with families across Muhurtham rituals, engagements, and milestone celebrations.",

    contactPerson: "Arjun Subramanian",
    designation: "Founder & Lead Photographer",
    phone: "+91 98430 52719",
    whatsapp: "+91 98430 52719",
    email: "hello@kaveriframes.in",
    website: "www.kaveriframes.in",
    baseCity: "Coimbatore, Tamil Nadu",
    workingHours: "Mon – Sat, 10:00 AM – 7:30 PM",
    address:
      "No. 42, 2nd Floor, Bharathi Park Cross Road 3, Saibaba Colony, Coimbatore – 641011, Tamil Nadu",
  };

  const STORAGE_KEY = "yaavumVendorProfile";

  // =========================================
  // 2. GET HTML ELEMENTS
  // =========================================

  const editBtn = document.getElementById("toggleEditProfileBtn");
  const editorSection = document.getElementById("profileEditorSection");
  const profileForm = document.getElementById("vendorProfileForm");

  const closeBtn = document.getElementById("closeEditorBtn");
  const cancelBtn = document.getElementById("cancelEditProfileBtn");
  const resetBtn = document.getElementById("resetProfileDefaultBtn");

  const saveBanner = document.getElementById("profileSaveBanner");
  const saveMessage = document.getElementById("profileSaveMessage");
  const dismissBannerBtn = document.getElementById("dismissSaveBannerBtn");

  const errorMessage = document.getElementById("profileFormError");

  // =========================================
  // 3. FORM FIELD REFERENCES
  // =========================================

  const fields = {
    businessName: "inputBusinessName",
    category: "inputPrimaryCategory",
    tagline: "inputTagline",
    yearsExp: "inputYearsExp",
    teamSize: "inputTeamSize",
    languages: "inputLanguages",
    gstReg: "inputGstReg",
    serviceAreas: "inputServiceAreas",
    aboutBusiness: "inputAboutBusiness",

    contactPerson: "inputContactPerson",
    designation: "inputDesignation",
    phone: "inputPhone",
    whatsapp: "inputWhatsapp",
    email: "inputEmail",
    website: "inputWebsite",
    baseCity: "inputBaseCity",
    workingHours: "inputWorkingHours",
    address: "inputAddress",
  };

  // =========================================
  // 4. LOAD SAVED PROFILE
  // =========================================

  function loadProfile() {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);

      if (savedData) {
        return {
          ...defaultProfile,
          ...JSON.parse(savedData),
        };
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    }

    return { ...defaultProfile };
  }

  let currentProfile = loadProfile();

  // =========================================
  // 5. FILL FORM WITH PROFILE DATA
  // =========================================

  function fillForm(profile) {
    Object.keys(fields).forEach(function (key) {
      const element = document.getElementById(fields[key]);

      if (element) {
        element.value = profile[key] || "";
      }
    });
  }

  // =========================================
  // 6. UPDATE PROFILE DISPLAY
  // =========================================

  function updateProfileDisplay(profile) {
    function setText(id, value) {
      const element = document.getElementById(id);

      if (element) {
        element.textContent = value || "Not provided";
      }
    }

    setText("profileBusinessName", profile.businessName);
    setText("profilePrimaryCategory", profile.category);
    setText("profilePrimaryCity", "⌖ " + profile.baseCity);
    setText("profileTagline", profile.tagline);

    setText("statYearsExp", profile.yearsExp);
    setText("displayAboutBusiness", profile.aboutBusiness);

    setText("displayCategory", profile.category);
    setText("displayTeamSize", profile.teamSize);
    setText("displayLanguages", profile.languages);
    setText("displayGstReg", profile.gstReg);

    setText(
      "displayContactPerson",
      profile.designation
        ? profile.contactPerson + " (" + profile.designation + ")"
        : profile.contactPerson,
    );

    setText("displayPhone", profile.phone);
    setText("displayWhatsapp", profile.whatsapp);
    setText("displayEmail", profile.email);
    setText("displayWebsite", profile.website);
    setText("displayWorkingHours", profile.workingHours);
    setText("displayAddress", profile.address);

    // Update business initials

    const initialsElement = document.getElementById("profileInitials");

    if (initialsElement) {
      const initials = profile.businessName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

      initialsElement.textContent = initials || "YA";
    }

    // Update service area chips

    const areasContainer = document.getElementById("displayServiceAreas");

    if (areasContainer) {
      areasContainer.replaceChildren();

      const areas = profile.serviceAreas
        .split(",")
        .map((area) => area.trim())
        .filter(Boolean);

      areas.forEach(function (area) {
        const chip = document.createElement("span");

        chip.className = "area-chip";
        chip.textContent = area;

        areasContainer.appendChild(chip);
      });
    }
  }

  // =========================================
  // 7. OPEN EDITOR
  // =========================================

  function openEditor() {
    fillForm(currentProfile);

    if (errorMessage) {
      errorMessage.textContent = "";
    }

    if (editorSection) {
      editorSection.hidden = false;

      editorSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  // =========================================
  // 8. CLOSE EDITOR
  // =========================================

  function closeEditor() {
    if (editorSection) {
      editorSection.hidden = true;
    }

    if (errorMessage) {
      errorMessage.textContent = "";
    }
  }

  // Main Edit Profile button

  if (editBtn) {
    editBtn.addEventListener("click", openEditor);
  }

  // Close X button

  if (closeBtn) {
    closeBtn.addEventListener("click", closeEditor);
  }

  // Cancel button

  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeEditor);
  }

  // Edit Section buttons

  document.querySelectorAll("[data-open-editor]").forEach(function (button) {
    button.addEventListener("click", openEditor);
  });

  // =========================================
  // 9. COLLECT FORM DATA
  // =========================================

  function collectFormData() {
    const updatedProfile = {};

    Object.keys(fields).forEach(function (key) {
      const element = document.getElementById(fields[key]);

      updatedProfile[key] = element ? element.value.trim() : "";
    });

    return updatedProfile;
  }

  // =========================================
  // 10. VALIDATE FORM
  // =========================================

  function validateProfile(profile) {
    const requiredFields = [
      "businessName",
      "category",
      "tagline",
      "serviceAreas",
      "aboutBusiness",
      "contactPerson",
      "phone",
      "email",
      "baseCity",
      "address",
    ];

    for (const field of requiredFields) {
      if (!profile[field]) {
        if (errorMessage) {
          errorMessage.textContent =
            "Please fill in all required fields marked with *.";
        }

        const input = document.getElementById(fields[field]);

        if (input) {
          input.focus();
        }

        return false;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(profile.email)) {
      if (errorMessage) {
        errorMessage.textContent =
          "Please enter a valid business email address.";
      }

      document.getElementById("inputEmail").focus();

      return false;
    }

    const phonePattern = /^[+0-9\s()-]{7,20}$/;

    if (!phonePattern.test(profile.phone)) {
      if (errorMessage) {
        errorMessage.textContent = "Please enter a valid phone number.";
      }

      document.getElementById("inputPhone").focus();

      return false;
    }

    return true;
  }

  // =========================================
  // 11. SHOW SUCCESS NOTIFICATION
  // =========================================

  function showNotification(message) {
    if (saveBanner && saveMessage) {
      saveMessage.textContent = message;

      saveBanner.hidden = false;

      saveBanner.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }

  // Dismiss notification

  if (dismissBannerBtn) {
    dismissBannerBtn.addEventListener("click", function () {
      if (saveBanner) {
        saveBanner.hidden = true;
      }
    });
  }

  // =========================================
  // 12. SAVE PROFILE CHANGES
  // =========================================

  if (profileForm) {
    profileForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const updatedProfile = collectFormData();

      if (!validateProfile(updatedProfile)) {
        return;
      }

      try {
        // Save data to browser storage

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProfile));

        currentProfile = updatedProfile;

        // Update profile page

        updateProfileDisplay(currentProfile);

        // Close editor

        closeEditor();

        // Show success message

        showNotification(
          "Business information and contact details updated successfully!",
        );

        console.log("Profile saved successfully!");
      } catch (error) {
        console.error("Error saving profile:", error);

        if (errorMessage) {
          errorMessage.textContent =
            "Unable to save your profile. Please try again.";
        }
      }
    });
  }

  // =========================================
  // 13. RESET PROFILE TO DEFAULT
  // =========================================

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      const confirmation = confirm(
        "Are you sure you want to reset your profile to the original default information?",
      );

      if (!confirmation) {
        return;
      }

      try {
        currentProfile = { ...defaultProfile };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProfile));

        fillForm(defaultProfile);

        updateProfileDisplay(defaultProfile);

        if (errorMessage) {
          errorMessage.textContent = "";
        }

        showNotification(
          "Your profile has been restored to the default information.",
        );

        console.log("Profile reset successfully!");
      } catch (error) {
        console.error("Reset error:", error);

        if (errorMessage) {
          errorMessage.textContent =
            "Unable to reset the profile. Please try again.";
        }
      }
    });
  }

  // =========================================
  // 14. INITIALIZE PROFILE ON PAGE LOAD
  // =========================================

  updateProfileDisplay(currentProfile);

  fillForm(currentProfile);

  console.log("YAAVUM Vendor Profile initialized successfully!");
});
