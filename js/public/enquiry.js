// =====================================
// YAAVUM ENQUIRY FORM
// =====================================

document.addEventListener("DOMContentLoaded", function () {
  const enquiryForm = document.getElementById("enquiryForm");
  const formSuccess = document.getElementById("formSuccess");
  const eventDate = document.getElementById("eventDate");

  // Set today's date as the minimum event date
  if (eventDate) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    eventDate.min = `${year}-${month}-${day}`;
  }

  // Handle enquiry form submission
  if (enquiryForm && formSuccess) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      // Check required fields
      if (!enquiryForm.reportValidity()) {
        return;
      }

      // Display success message
      formSuccess.style.display = "block";

      formSuccess.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });

      // Clear the form
      enquiryForm.reset();
    });
  }

  // Display current year in footer
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
});
