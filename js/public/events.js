/* =========================================
   YAAVUM - EVENTS PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const searchForm = document.getElementById("eventSearchForm");

    const searchInput = document.getElementById("eventSearch");

    const eventsGrid = document.getElementById("eventsGrid");

    const eventCards = Array.from(
        document.querySelectorAll(".category-card")
    );

    const categoryButtons = document.querySelectorAll(
        ".category-filter"
    );

    const sortSelect = document.getElementById("eventSort");

    const eventCount = document.getElementById("eventCount");

    const emptyState = document.getElementById("eventsEmpty");

    const resetButton = document.getElementById("resetEvents");


let activeCategory = "all";

const urlParams = new URLSearchParams(window.location.search);

let searchKeyword = (
    urlParams.get("category") || ""
).trim().toLowerCase();

searchInput.value = urlParams.get("category") || "";

    /* =====================================
       FILTER EVENTS
    ====================================== */

    function filterEvents() {

        let visibleCount = 0;

        eventCards.forEach(card => {

            const name = card.dataset.name.toLowerCase();

            const category = card.dataset.category;

            const matchesSearch = name.includes(searchKeyword);

            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;

            const isVisible =
                matchesSearch && matchesCategory;

            card.style.display = isVisible ? "" : "none";

            if (isVisible) {
                visibleCount++;
            }

        });


        eventCount.textContent = visibleCount;

        emptyState.hidden = visibleCount !== 0;

    }


    /* =====================================
       SEARCH EVENTS
    ====================================== */

    searchForm.addEventListener("submit", event => {

        event.preventDefault();

        searchKeyword = searchInput.value
            .trim()
            .toLowerCase();

        document.getElementById("allEvents").scrollIntoView({
            behavior: "smooth"
        });

        filterEvents();

    });


    searchInput.addEventListener("input", () => {

        searchKeyword = searchInput.value
            .trim()
            .toLowerCase();

        filterEvents();

    });


    /* =====================================
       CATEGORY FILTER
    ====================================== */

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.filter;

            filterEvents();

        });

    });


    /* =====================================
       SORT EVENTS
    ====================================== */

    sortSelect.addEventListener("change", () => {

        const sortValue = sortSelect.value;

        const sortedCards = [...eventCards];

        if (sortValue === "az") {

            sortedCards.sort((a, b) => {

                return a.dataset.name.localeCompare(
                    b.dataset.name
                );

            });

        }

        else if (sortValue === "za") {

            sortedCards.sort((a, b) => {

                return b.dataset.name.localeCompare(
                    a.dataset.name
                );

            });

        }

        sortedCards.forEach(card => {

            eventsGrid.appendChild(card);

        });

        filterEvents();

    });


    /* =====================================
       RESET EVENTS
    ====================================== */

    resetButton.addEventListener("click", () => {

        searchInput.value = "";

        searchKeyword = "";

        activeCategory = "all";

        categoryButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );

        });

        sortSelect.value = "default";

        eventCards.forEach(card => {
            eventsGrid.appendChild(card);
        });

        filterEvents();

    });


    /* =====================================
       INITIALIZE
    ====================================== */

    filterEvents();

});