// Siscora Nova website interactions
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
  mainNav.classList.toggle("open");
  const isOpen = mainNav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after a visitor chooses a section.
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Filter the sample story cards by category and search words.
const searchInput = document.getElementById("storySearch");
const filterButtons = document.querySelectorAll(".filter");
const storyCards = document.querySelectorAll(".story-card");
const noResults = document.getElementById("noResults");
let currentFilter = "all";

function showStories() {
  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  storyCards.forEach(function (card) {
    const category = card.dataset.category;
    const searchWords = card.dataset.search + " " + card.textContent.toLowerCase();
    const matchesCategory = currentFilter === "all" || category === currentFilter;
    const matchesSearch = searchWords.includes(searchText);
    const shouldShow = matchesCategory && matchesSearch;

    card.style.display = shouldShow ? "block" : "none";
    if (shouldShow) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    showStories();
  });
});

searchInput.addEventListener("input", showStories);
document.getElementById("year").textContent = new Date().getFullYear();

// Replace these example links with the real addresses for your channels.
const socialLinks = {
  facebook: "https://www.facebook.com/share/1EX4MSk6v4/",
  youtube: "https://www.youtube.com/@SiscoraNova",
  tiktok: "https://www.tiktok.com/@siscora.nova"
};

document.querySelectorAll("[data-social]").forEach(function (link) {
  const platform = link.dataset.social;
  link.href = socialLinks[platform];
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
