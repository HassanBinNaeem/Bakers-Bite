document.getElementById("search-icon").addEventListener("click", () => {
  const searchQuery = document.getElementById("search-input").value.toLowerCase();
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const cardTitle = card.querySelector(".card-title").textContent.toLowerCase();
    const cardCategory = card.closest(".col-6").dataset.category.toLowerCase();

    // Show the card if the search query matches title or category
    if (cardTitle.includes(searchQuery) || cardCategory.includes(searchQuery)) {
      card.closest(".col-6").style.display = "block";
    } else {
      card.closest(".col-6").style.display = "none";
    }
  });

  // Hide banners and other sections on search
  hideNonProductSections();
});

// Clear filter button logic
document.getElementById("clear-filter").addEventListener("click", () => {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    card.closest(".col-6").style.display = "block";
  });

  // Show banners and other sections again
  showNonProductSections();

  // Clear search input
  document.getElementById("search-input").value = "";
});

// Removing banners and filtering products
function filterProducts(category) {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const cardCategory = card.closest(".col-6").dataset.category.toLowerCase();

    if (category === "all" || cardCategory.includes(category.toLowerCase())) {
      card.closest(".col-6").style.display = "block"; // Show matching product
    } else {
      card.closest(".col-6").style.display = "none"; // Hide non-matching product
    }
  });

  // Hide banners and other sections when filtering
  hideNonProductSections();
}

// Show banners and other sections
function showNonProductSections() {
  const nonProductSections = document.querySelectorAll(".header-specialties, .banner, .other-section");
  nonProductSections.forEach((section) => {
    section.style.display = "block";
  });
}

// Hide banners and other sections
function hideNonProductSections() {
  const nonProductSections = document.querySelectorAll(".header-specialties, .banner, .other-section");
  nonProductSections.forEach((section) => {
    section.style.display = "none";
  });
}

// Attach the filter function to button clicks
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    filterProducts(category);
  });
});
