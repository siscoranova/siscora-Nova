const target = document.getElementById("articleContent");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const story = stories.find(item => item.id === id);
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

function safe(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
if (target && story) {
  document.title = story.title + " | Siscora Nova";
  target.innerHTML = `
    <a class="back-home" href="index.html#latest">← All stories</a>
    <p class="eyebrow">${safe(story.categoryName)} / SISCORA NOVA</p>
    <h1>${safe(story.title)}</h1>
    <p class="article-summary">${safe(story.summary)}</p>
    <div class="article-meta">By ${safe(story.author)} <span>•</span> ${safe(story.date)} ${story.demo ? '<span class="demo-pill">STARTER CONTENT — VERIFY / REPLACE</span>' : ''}</div>
    <div class="article-art ${safe(story.imageClass)}"><span>SISCORA NOVA</span></div>
    <div class="article-body">${story.body.map(paragraph => `<p>${safe(paragraph)}</p>`).join("")}
      <div class="article-footer"><span>BEYOND MEDIA. BEYOND LIMITS.</span><a href="index.html">Return to homepage →</a></div>
    </div>`;
} else if (target) {
  target.innerHTML = '<p class="eyebrow">SISCORA NOVA / NEWSROOM</p><h1>Story not found</h1><p class="article-summary">This story may have been moved or the link may be incorrect.</p><a class="btn btn-blue" href="index.html">Return to homepage</a>';
}