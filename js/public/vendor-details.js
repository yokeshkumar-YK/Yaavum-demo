document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const vendorName = params.get("name");
    const category = params.get("category");
    const location = params.get("location");
    const rating = params.get("rating");
    const image = params.get("image");

    if (!vendorName) {
        document.getElementById("vendorName").textContent =
            "Vendor not found";
        return;
    }

    // Update vendor profile
    document.getElementById("vendorName").textContent = vendorName;

    document.getElementById("vendorCategory").textContent =
        category || "Professional Service";

    document.getElementById("vendorLocation").textContent =
        "⌖ " + (location || "Tamil Nadu");

    document.getElementById("vendorRating").textContent =
        (rating || "0") + " ★";

    document.getElementById("breadcrumbVendorName").textContent =
        vendorName;

    // Update vendor images
    if (image) {
        document.getElementById("vendorCoverImage").src = image;
        document.getElementById("vendorAvatar").src = image;
    }

    // Update page title
    document.title = vendorName + " | YAAVUM";

});