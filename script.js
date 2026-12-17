// Main website interactions
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.textContent = opened ? "×" : "☰";
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

const list = document.getElementById("storyList");
const search = document.getElementById("searchInput");
const clear = document.getElementById("clearSearch");
const empty = document.getElementById("emptyState");
const filters = document.querySelectorAll(".filter");
let selectedCategory = "all";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function renderStories() {
  if (!list) return;
  const term = (search ? search.value : "").toLowerCase().trim();
  const matches = stories.filter(story => {
    const categoryMatch = selectedCategory === "all" || story.category === selectedCategory;
    const text = (story.title + " " + story.summary + " " + story.categoryName).toLowerCase();
    return categoryMatch && text.includes(term);
  });
  list.innerHTML = matches.filter(story => story.id !== "welcome").map(story => `
    <a class="mini-story" href="article.html?id=${encodeURIComponent(story.id)}">
      <span class="mini-art ${escapeHTML(story.imageClass)}"></span>
      <span class="mini-copy"><small>${escapeHTML(story.categoryName)} ${story.demo ? "· STARTER" : ""}</small><strong>${escapeHTML(story.title)}</strong><em>${escapeHTML(story.summary)}</em></span>
      <span class="mini-arrow">↗</span>
    </a>`).join("");
  if (empty) empty.hidden = matches.length > 1;
}
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  selectedCategory = button.dataset.category;
  renderStories();
}));
if (search) search.addEventListener("input", renderStories);
if (clear) clear.addEventListener("click", () => { search.value = ""; renderStories(); });
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderStories();