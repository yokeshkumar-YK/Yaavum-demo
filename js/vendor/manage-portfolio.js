(() => {
  const STORAGE_KEY = "yaavum_vendor_portfolio_items_v1";

  const DEFAULT_MEDIA = [
    {
      id: "med-1",
      title: "Muhurtham Temple Ritual & Candid Blessings",
      type: "photo",
      eventTag: "Weddings",
      location: "Coimbatore",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
      featured: true,
    },
    {
      id: "med-2",
      title: "Evening Reception Stage & Floral Mandapam",
      type: "photo",
      eventTag: "Receptions",
      location: "Chennai",
      url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
      featured: true,
    },
    {
      id: "med-3",
      title: "Wedding Highlight Reel – Outdoor Couple Session",
      type: "video",
      eventTag: "Weddings",
      location: "Pollachi",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      poster:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
      featured: true,
    },
    {
      id: "med-4",
      title: "Nichayathartham Family Portraits & Ring Exchange",
      type: "photo",
      eventTag: "Engagements",
      location: "Madurai",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
      featured: false,
    },
    {
      id: "med-5",
      title: "First Birthday Floral Backdrop & Cake Cutting",
      type: "photo",
      eventTag: "Birthdays",
      location: "Coimbatore",
      url: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=85",
      featured: false,
    },
    {
      id: "med-6",
      title: "Seemantham Traditional Bangle Ceremony Film",
      type: "video",
      eventTag: "Baby Showers",
      location: "Tiruchirappalli",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      poster:
        "https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1000&q=85",
      featured: false,
    },
  ];

  let mediaItems = [];
  let activeTypeFilter = "all";
  let activeEventFilter = "all";
  let searchQuery = "";
  let pendingUploadedDataUrl = "";

  function loadMedia() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_MEDIA.map((item) => ({ ...item }));
  }

  function saveMedia() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mediaItems));
    } catch {
      // Ignore quota/storage errors for large local files
    }
  }

  function updateStats() {
    const totalEl = document.getElementById("totalMediaCount");
    const photoEl = document.getElementById("photoMediaCount");
    const videoEl = document.getElementById("videoMediaCount");
    const featEl = document.getElementById("featuredMediaCount");

    const photos = mediaItems.filter((m) => m.type === "photo").length;
    const videos = mediaItems.filter((m) => m.type === "video").length;
    const featured = mediaItems.filter((m) => m.featured).length;

    if (totalEl) totalEl.textContent = String(mediaItems.length);
    if (photoEl) photoEl.textContent = String(photos);
    if (videoEl) videoEl.textContent = String(videos);
    if (featEl) featEl.textContent = String(featured);
  }

  function renderGallery() {
    const grid = document.getElementById("portfolioMediaGrid");
    const emptyEl = document.getElementById("emptyPortfolioState");
    if (!grid) return;

    updateStats();

    const query = searchQuery.toLowerCase().trim();

    const filtered = mediaItems.filter((item) => {
      if (activeTypeFilter === "photo" && item.type !== "photo") return false;
      if (activeTypeFilter === "video" && item.type !== "video") return false;
      if (activeTypeFilter === "featured" && !item.featured) return false;

      if (
        activeEventFilter !== "all" &&
        item.eventTag.toLowerCase() !== activeEventFilter.toLowerCase()
      ) {
        return false;
      }

      if (!query) return true;

      const haystack = `${item.title} ${item.eventTag} ${item.location}`
        .toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    grid.innerHTML = filtered
      .map((item) => {
        const previewHtml =
          item.type === "video"
            ? `<video src="${item.url}" ${
                item.poster ? `poster="${item.poster}"` : ""
              } muted preload="metadata"></video>
               <div class="video-play-indicator" aria-hidden="true">
                 <span>▶</span>
               </div>`
            : `<img src="${item.url}" alt="${item.title}" loading="lazy" />`;

        return `
          <article class="media-card">
            <div
              class="media-thumb-wrap"
              data-action="preview"
              data-id="${item.id}"
              title="Click to preview"
            >
              ${previewHtml}
              <div class="media-badges-top">
                <span class="type-pill">${
                  item.type === "video" ? "▶ Video" : "◫ Photo"
                }</span>
                ${
                  item.featured
                    ? `<span class="featured-pill">★ Featured</span>`
                    : ""
                }
              </div>
            </div>

            <div class="media-card-body">
              <div>
                <div class="media-meta-line">
                  <span>${item.eventTag}</span>
                  ${item.location ? `<span>· ⌖ ${item.location}</span>` : ""}
                </div>
                <h3>${item.title}</h3>
              </div>

              <div class="media-card-actions">
                <button
                  type="button"
                  class="media-action-btn"
                  data-action="preview"
                  data-id="${item.id}"
                >
                  Preview
                </button>
                <button
                  type="button"
                  class="media-action-btn ${
                    item.featured ? "is-featured-btn" : ""
                  }"
                  data-action="feature"
                  data-id="${item.id}"
                >
                  ${item.featured ? "★ Featured" : "☆ Feature"}
                </button>
                <button
                  type="button"
                  class="media-action-btn"
                  data-action="edit"
                  data-id="${item.id}"
                >
                  Edit
                </button>
                <button
                  type="button"
                  class="media-action-btn delete-btn"
                  data-action="delete"
                  data-id="${item.id}"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openMediaEditor(item = null) {
    const section = document.getElementById("mediaUploadSection");
    const titleEl = document.getElementById("mediaFormTitle");
    const errorEl = document.getElementById("mediaFormError");
    const fileNameEl = document.getElementById("selectedFileName");
    if (!section) return;

    pendingUploadedDataUrl = "";
    if (errorEl) errorEl.textContent = "";
    if (fileNameEl) fileNameEl.textContent = "";

    const fileInput = document.getElementById("mediaFileInput");
    if (fileInput) fileInput.value = "";

    document.getElementById("editingMediaId").value = item ? item.id : "";
    document.getElementById("mediaTitleInput").value = item ? item.title : "";
    document.getElementById("mediaTypeSelect").value = item
      ? item.type
      : "photo";
    document.getElementById("mediaEventTagSelect").value = item
      ? item.eventTag
      : "Weddings";
    document.getElementById("mediaLocationInput").value = item
      ? item.location || ""
      : "";
    document.getElementById("mediaUrlInput").value =
      item && !item.url.startsWith("data:") && !item.url.startsWith("blob:")
        ? item.url
        : "";
    document.getElementById("mediaFeaturedCheckbox").checked = item
      ? Boolean(item.featured)
      : false;

    if (titleEl) {
      titleEl.textContent = item
        ? "Edit Portfolio Media"
        : "Add Photo or Video to Portfolio";
    }

    section.hidden = false;
    section.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("mediaTitleInput").focus();
  }

  function closeMediaEditor() {
    const section = document.getElementById("mediaUploadSection");
    if (section) section.hidden = true;
    pendingUploadedDataUrl = "";
  }

  function handleSelectedFile(file) {
    if (!file) return;
    const fileNameEl = document.getElementById("selectedFileName");
    const typeSelect = document.getElementById("mediaTypeSelect");
    const titleInput = document.getElementById("mediaTitleInput");

    const isVideo = file.type.startsWith("video/");
    if (typeSelect) {
      typeSelect.value = isVideo ? "video" : "photo";
    }

    if (titleInput && !titleInput.value.trim()) {
      titleInput.value = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
    }

    if (fileNameEl) {
      fileNameEl.textContent = `Selected: ${file.name}`;
    }

    if (isVideo) {
      pendingUploadedDataUrl = URL.createObjectURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        pendingUploadedDataUrl = String(e.target?.result || "");
      };
      reader.readAsDataURL(file);
    }
  }

  function openLightbox(item) {
    const modal = document.getElementById("mediaLightbox");
    const stage = document.getElementById("lightboxStage");
    const title = document.getElementById("lightboxTitle");
    const meta = document.getElementById("lightboxMeta");
    if (!modal || !stage) return;

    stage.innerHTML =
      item.type === "video"
        ? `<video src="${item.url}" controls autoplay></video>`
        : `<img src="${item.url}" alt="${item.title}" />`;

    if (title) title.textContent = item.title;
    if (meta) {
      meta.textContent = `${item.eventTag}${
        item.location ? ` · ${item.location}` : ""
      }`;
    }

    modal.hidden = false;
  }

  function closeLightbox() {
    const modal = document.getElementById("mediaLightbox");
    const stage = document.getElementById("lightboxStage");
    if (stage) stage.innerHTML = "";
    if (modal) modal.hidden = true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    mediaItems = loadMedia();
    renderGallery();

    const openUploadBtn = document.getElementById("openUploadMediaBtn");
    const closeFormBtn = document.getElementById("closeMediaFormBtn");
    const cancelEditBtn = document.getElementById("cancelMediaEditBtn");
    const resetPortfolioBtn = document.getElementById("resetPortfolioBtn");
    const chooseFileBtn = document.getElementById("chooseFileTriggerBtn");
    const fileInput = document.getElementById("mediaFileInput");
    const dropzone = document.getElementById("uploadDropzone");
    const uploadForm = document.getElementById("mediaUploadForm");
    const galleryGrid = document.getElementById("portfolioMediaGrid");
    const filterTabs = document.getElementById("mediaFilterTabs");
    const eventFilter = document.getElementById("portfolioEventFilter");
    const searchInput = document.getElementById("portfolioSearchInput");
    const resetFiltersBtn = document.getElementById("resetPortfolioFiltersBtn");
    const closeLightboxBtn = document.getElementById("closeLightboxBtn");
    const lightboxModal = document.getElementById("mediaLightbox");

    if (openUploadBtn) {
      openUploadBtn.addEventListener("click", () => openMediaEditor(null));
    }

    if (closeFormBtn) closeFormBtn.addEventListener("click", closeMediaEditor);
    if (cancelEditBtn) cancelEditBtn.addEventListener("click", closeMediaEditor);

    if (resetPortfolioBtn) {
      resetPortfolioBtn.addEventListener("click", () => {
        mediaItems = DEFAULT_MEDIA.map((item) => ({ ...item }));
        saveMedia();
        closeMediaEditor();
        renderGallery();
      });
    }

    if (chooseFileBtn && fileInput) {
      chooseFileBtn.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", (event) => {
        const file = event.target.files?.[0];
        if (file) handleSelectedFile(file);
      });
    }

    if (dropzone) {
      dropzone.addEventListener("dragover", (event) => {
        event.preventDefault();
        dropzone.classList.add("is-dragover");
      });

      dropzone.addEventListener("dragleave", () => {
        dropzone.classList.remove("is-dragover");
      });

      dropzone.addEventListener("drop", (event) => {
        event.preventDefault();
        dropzone.classList.remove("is-dragover");
        const file = event.dataTransfer?.files?.[0];
        if (file) handleSelectedFile(file);
      });
    }

    if (uploadForm) {
      uploadForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const errorEl = document.getElementById("mediaFormError");

        const editId = document.getElementById("editingMediaId").value;
        const title = document.getElementById("mediaTitleInput").value.trim();
        const type = document.getElementById("mediaTypeSelect").value;
        const eventTag = document.getElementById("mediaEventTagSelect").value;
        const location = document
          .getElementById("mediaLocationInput")
          .value.trim();
        const urlValue = document.getElementById("mediaUrlInput").value.trim();
        const featured = document.getElementById(
          "mediaFeaturedCheckbox"
        ).checked;

        const existingItem = editId
          ? mediaItems.find((m) => m.id === editId)
          : null;

        const finalUrl =
          pendingUploadedDataUrl ||
          urlValue ||
          (existingItem ? existingItem.url : "");

        if (!title || !finalUrl) {
          if (errorEl) {
            errorEl.textContent =
              "Please provide a title and either choose a file or enter a valid media URL.";
          }
          return;
        }

        if (errorEl) errorEl.textContent = "";

        if (existingItem) {
          mediaItems = mediaItems.map((m) =>
            m.id === editId
              ? {
                  ...m,
                  title,
                  type,
                  eventTag,
                  location,
                  url: finalUrl,
                  featured,
                }
              : m
          );
        } else {
          mediaItems.unshift({
            id: `med-${Date.now()}`,
            title,
            type,
            eventTag,
            location,
            url: finalUrl,
            featured,
          });
        }

        saveMedia();
        closeMediaEditor();
        renderGallery();
      });
    }

    if (galleryGrid) {
      galleryGrid.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-action]");
        if (!trigger) return;

        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        const target = mediaItems.find((m) => m.id === id);
        if (!target) return;

        if (action === "preview") {
          openLightbox(target);
        } else if (action === "feature") {
          target.featured = !target.featured;
          saveMedia();
          renderGallery();
        } else if (action === "edit") {
          openMediaEditor(target);
        } else if (action === "delete") {
          mediaItems = mediaItems.filter((m) => m.id !== id);
          saveMedia();
          renderGallery();
        }
      });
    }

    if (filterTabs) {
      filterTabs.addEventListener("click", (event) => {
        const tab = event.target.closest(".toolbar-tab");
        if (!tab) return;

        activeTypeFilter = tab.dataset.filter || "all";
        filterTabs
          .querySelectorAll(".toolbar-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderGallery();
      });
    }

    if (eventFilter) {
      eventFilter.addEventListener("change", (event) => {
        activeEventFilter = event.target.value;
        renderGallery();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderGallery();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", () => {
        activeTypeFilter = "all";
        activeEventFilter = "all";
        searchQuery = "";
        if (eventFilter) eventFilter.value = "all";
        if (searchInput) searchInput.value = "";
        if (filterTabs) {
          filterTabs
            .querySelectorAll(".toolbar-tab")
            .forEach((t) =>
              t.classList.toggle("active", t.dataset.filter === "all")
            );
        }
        renderGallery();
      });
    }

    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener("click", closeLightbox);
    }

    if (lightboxModal) {
      lightboxModal.addEventListener("click", (event) => {
        if (event.target === lightboxModal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  });
})();