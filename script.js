// ============================
// Select Elements
// ============================

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");
const noResults = document.getElementById("noResults");
const topBtn = document.getElementById("topBtn");

// ============================
// Default Category
// ============================

let selectedCategory = "All";

// ============================
// Filter Function
// ============================

function filterServices() {

    const searchText = searchInput.value.toLowerCase();

    let visibleCards = 0;

    serviceCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        const category = card.dataset.category.toLowerCase();

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory.toLowerCase();

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText) ||
            category.includes(searchText);

        if (matchesCategory && matchesSearch) {

            card.style.display = "flex";
            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });

    if (visibleCards === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}

// ============================
// Filter Buttons
// ============================

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterServices();

    });

});

// ============================
// Live Search
// ============================

searchInput.addEventListener("input", filterServices);

// ============================
// Back To Top Button
// ============================

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ============================
// Show / Hide Top Button
// ============================

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});