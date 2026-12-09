/* YAAVUM - Become a Vendor page interactions.
   Shared navbar and footer behavior remains in common/navbar.js and footer.js. */

document.addEventListener("DOMContentLoaded", () => {
  // Keep the current page navigation item consistent with the homepage style.
  document.querySelectorAll(".nav-links > a").forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "become-vendor.html",
    );
  });

  // Accessible FAQ behavior is provided by native <details> elements.
  // This small enhancement keeps only one FAQ answer open at a time.
  const faqItems = document.querySelectorAll(".vendor-faq-list details");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) otherItem.open = false;
      });
    });
  });
});
