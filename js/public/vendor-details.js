document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const vendorId = params.get("id") || params.get("vendorId");

  const vendors = window.YAAVUM_VENDORS || [];
  const vendor = vendors.find((item) => item.id === vendorId);

  if (!vendor) {
    document.querySelector(".vendor-profile-header")?.replaceChildren(
      Object.assign(document.createElement("div"), {
        className: "container",
        textContent:
          "Vendor profile not found. Please return to the vendors page.",
      }),
    );
    return;
  }

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element && value !== undefined && value !== null) {
      element.textContent = value;
    }
  };

  setText("breadcrumbVendorName", vendor.name);
  setText("vendorName", vendor.name);
  setText("vendorCategory", vendor.category);
  setText("vendorLocation", vendor.location);
  setText("vendorTagline", vendor.tagline);
  setText("vendorBio", vendor.bio);
  setText("vendorRating", `${vendor.rating} ★`);
  setText("vendorReviewCount", `(${vendor.reviews} Reviews)`);
  setText("vendorExperience", vendor.experience);
  setText("vendorStartingPrice", vendor.startingPrice);
  setText("vendorRegions", vendor.regions);
  setText("vendorLanguages", vendor.languages);
  setText("vendorResponseTime", vendor.responseTime);
  setText("vendorEventsCovered", vendor.eventsCovered);
  setText(
    "vendorVerifiedBadge",
    vendor.verified ? "✓ Verified Professional" : "Verification Pending",
  );

  setText("summaryScore", `${vendor.rating} / 5`);
  setText("summaryMeta", `Based on ${vendor.reviews} reviews`);

  document.title = `${vendor.name} | YAAVUM`;

  // Render vendor services
  const servicesList = document.getElementById("vendorServicesList");

  if (servicesList && Array.isArray(vendor.services)) {
    servicesList.replaceChildren();

    vendor.services.forEach((service) => {
      const item = document.createElement("div");
      item.className = "package-item";

      const info = document.createElement("div");
      info.className = "package-info";

      const heading = document.createElement("h3");
      heading.textContent = service.name;

      const description = document.createElement("p");
      description.textContent = service.description || "";

      const price = document.createElement("div");
      price.className = "package-price";

      const amount = document.createElement("strong");
      amount.textContent = service.price || "Contact for price";

      info.append(heading, description);
      price.append(amount);
      item.append(info, price);
      servicesList.appendChild(item);
    });
  }
});
