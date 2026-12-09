/* YAAVUM Admin Dashboard interactions and demo charts */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  // Icons
  if (window.lucide) window.lucide.createIcons();

  // Footer year
  const year = $("#current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile sidebar
  const sidebar = $("#sidebar");
  const overlay = $("#sidebar-overlay");
  const menuToggle = $("#menu-toggle");
  const closeSidebar = () => {
    sidebar?.classList.remove("open");
    overlay?.classList.remove("show");
  };
  menuToggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
    overlay?.classList.toggle("show");
  });
  overlay?.addEventListener("click", closeSidebar);
  $$(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      $$(".nav-link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      closeSidebar();
    });
  });

  // Create menu
  const createButton = $("#create-button");
  const createMenu = $("#create-menu");
  createButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = createMenu.hidden;
    createMenu.hidden = !willOpen;
    createButton.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".create-wrap") && createMenu) {
      createMenu.hidden = true;
      createButton?.setAttribute("aria-expanded", "false");
    }
  });

  // Toast feedback
  const toast = $("#toast");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  $("#notification-button")?.addEventListener("click", () => {
    showToast("You have 8 enquiries and 12 vendor profiles to review.");
  });
  $("#user-menu")?.addEventListener("click", () => {
    showToast("Administrator account options will be available here.");
  });

  // Dashboard search: filter visible activity and shortcut items.
  const search = $("#global-search");
  search?.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    const searchable = $$(".activity-item, .quick-links a, .nav-link");
    searchable.forEach((item) => {
      const match = item.textContent.toLowerCase().includes(query);
      item.style.display = !query || match ? "" : "none";
    });
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === "Escape") {
      closeSidebar();
      if (createMenu) createMenu.hidden = true;
    }
  });

  // Build responsive SVG activity chart without an external chart library.
  const svg = $("#activity-chart");
  if (svg) {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const bookings = [32, 44, 39, 58, 52, 72, 66, 86, 78, 96, 88, 112];
    const customers = [20, 28, 35, 31, 47, 43, 59, 54, 68, 63, 81, 91];
    const W = 760,
      H = 250,
      left = 35,
      right = 12,
      top = 14,
      bottom = 28;
    const plotW = W - left - right,
      plotH = H - top - bottom;
    const max = 120;
    const x = (i) => left + (i / (months.length - 1)) * plotW;
    const y = (value) => top + plotH - (value / max) * plotH;
    const pathFor = (values) =>
      values
        .map((v, i) => `${i ? "L" : "M"} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`)
        .join(" ");
    const areaFor = (values) =>
      `${pathFor(values)} L ${x(values.length - 1)} ${top + plotH} L ${x(0)} ${top + plotH} Z`;
    const grid = [0, 30, 60, 90, 120]
      .map((value) => {
        const yy = y(value);
        return `<line class="grid-line" x1="${left}" y1="${yy}" x2="${W - right}" y2="${yy}"></line><text class="axis-label" x="2" y="${yy + 3}">${value}</text>`;
      })
      .join("");
    const labels = months
      .map(
        (month, i) =>
          `<text class="axis-label" text-anchor="middle" x="${x(i)}" y="${H - 5}">${month}</text>`,
      )
      .join("");
    const points = (values, color) =>
      values
        .map(
          (v, i) =>
            `<circle class="chart-point" cx="${x(i)}" cy="${y(v)}" r="3.8" fill="${color}"><title>${months[i]}: ${v}</title></circle>`,
        )
        .join("");
    svg.innerHTML = `
      <defs>
        <linearGradient id="bookingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b887e" stop-opacity=".18"/><stop offset="100%" stop-color="#0b887e" stop-opacity="0"/></linearGradient>
        <linearGradient id="customerFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5b76a" stop-opacity=".17"/><stop offset="100%" stop-color="#e5b76a" stop-opacity="0"/></linearGradient>
      </defs>
      ${grid}
      <path class="line-area-bookings" d="${areaFor(bookings)}"></path>
      <path class="line-area-customers" d="${areaFor(customers)}"></path>
      <path class="line-bookings" d="${pathFor(bookings)}"></path>
      <path class="line-customers" d="${pathFor(customers)}"></path>
      ${points(bookings, "#0b887e")}${points(customers, "#d6a64e")}
      ${labels}`;
  }

  // Date-range selector is a visual demo control until live analytics are connected.
  $("#date-range")?.addEventListener("change", (event) => {
    const labels = {
      7: "Showing the last 7 days (sample data)",
      30: "Showing the last 30 days (sample data)",
      90: "Showing the last 90 days (sample data)",
      365: "Showing this year (sample data)",
    };
    showToast(labels[event.target.value] || "Date range updated.");
  });
});
