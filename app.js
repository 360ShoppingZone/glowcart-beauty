const grid = document.getElementById("product-grid");
const search = document.getElementById("search");
const empty = document.getElementById("empty-state");
let activeCategory = "All";
const products = window.GLOWCART_PRODUCTS || [];

function render() {
  const term = search.value.trim().toLowerCase();
  const shown = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)
  );
  grid.innerHTML = shown.map(p => {
    const hasLink = Boolean(p.url && p.url.startsWith("https://"));
    return `<article class="product-card">
      <div class="product-art ${p.style || ""}">
        <span class="product-tag">${escapeHtml(p.tag || "Discover")}</span><div class="orb"></div>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHtml(p.category)}</span>
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.description)}</p>
        ${hasLink ? `<a class="product-link" href="${escapeAttr(p.url)}" target="_blank" rel="sponsored nofollow noopener">VIEW PRODUCT ↗</a>` : `<span class="product-link" aria-label="Affiliate link not configured">COMING SOON</span>`}
      </div>
    </article>`;
  }).join("");
  empty.hidden = shown.length !== 0;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeAttr(value) { return escapeHtml(value); }

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  render();
});
document.querySelectorAll("[data-jump]").forEach(link => link.addEventListener("click", () => {
  activeCategory = link.dataset.jump;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.category === activeCategory));
  render();
}));
search.addEventListener("input", render);
document.getElementById("year").textContent = new Date().getFullYear();
render();