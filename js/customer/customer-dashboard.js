/* =========================================
   YAAVUM CUSTOMER DASHBOARD JAVASCRIPT

   home.js:
   - Original navigation menu
   - Original Tamil / English language switch
   - Original homepage functionality

   customer-dashboard.js:
   - Dashboard date
   - Customer profile information
   - Account overview values
========================================= */

document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // 1. CURRENT YEAR
  // =====================================

  const currentYearElement = document.getElementById("currentYear");

  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
  }

  // =====================================
  // 2. CURRENT DATE
  // =====================================

  const currentDateElement = document.getElementById("currentDate");

  if (currentDateElement) {
    const today = new Date();

    currentDateElement.textContent = today.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // =====================================
  // 3. CUSTOMER DATA
  // =====================================

  /*
    DEMO DATA ONLY

    Replace this object with the customer information
    received from your login system or backend API.

    Do not use these sample values as actual customer
    account information.
  */

  const customerData = {
    name: "Customer",
    email: "customer@example.com",
    phone: "+91 98765 43210",
    location: "Coimbatore, Tamil Nadu",

    totalBookings: 8,
    pendingBookings: 2,
    confirmedBookings: 5,
    savedVendors: 12,
  };

  // =====================================
  // 4. HELPER FUNCTION
  // =====================================

  function updateText(elementId, value) {
    const element = document.getElementById(elementId);

    if (element) {
      element.textContent = value;
    }
  }

  // =====================================
  // 5. CUSTOMER NAME
  // =====================================

  updateText("customerName", customerData.name);

  updateText("profileName", customerData.name);

  // =====================================
  // 6. CUSTOMER EMAIL
  // =====================================

  updateText("profileEmail", customerData.email);

  // =====================================
  // 7. CUSTOMER PHONE
  // =====================================

  updateText("profilePhone", customerData.phone);

  // =====================================
  // 8. CUSTOMER LOCATION
  // =====================================

  updateText("profileLocation", customerData.location);

  // =====================================
  // 9. PROFILE INITIALS
  // =====================================

  const profileInitialsElement = document.getElementById("profileInitials");

  if (profileInitialsElement) {
    const nameParts = customerData.name.trim().split(/\s+/).filter(Boolean);

    const initials = nameParts
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join("");

    profileInitialsElement.textContent = initials || "C";
  }

  // =====================================
  // 10. ACCOUNT OVERVIEW
  // =====================================

  updateText("totalBookings", customerData.totalBookings);

  updateText("pendingBookings", customerData.pendingBookings);

  updateText("confirmedBookings", customerData.confirmedBookings);

  updateText("savedVendors", customerData.savedVendors);

  // =====================================
  // 11. MAKE DEMO DATA EASY TO REPLACE
  // =====================================

  /*
    Example for future backend integration:

    fetch("/api/customer/dashboard", {
      method: "GET",
      credentials: "include"
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Unable to load customer dashboard");
        }

        return response.json();
      })
      .then(function (data) {

        updateText("customerName", data.name);
        updateText("profileName", data.name);
        updateText("profileEmail", data.email);
        updateText("profilePhone", data.phone);
        updateText("profileLocation", data.location);

        updateText("totalBookings", data.totalBookings);
        updateText("pendingBookings", data.pendingBookings);
        updateText("confirmedBookings", data.confirmedBookings);
        updateText("savedVendors", data.savedVendors);

      })
      .catch(function (error) {
        console.error("Dashboard loading error:", error);
      });
  */
});
