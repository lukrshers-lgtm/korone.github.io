const searchInput = document.querySelector("#item-search");
const categoryButtons = [...document.querySelectorAll(".category")];
const items = [...document.querySelectorAll(".item-card")];
const count = document.querySelector("#item-total");
const emptyState = document.querySelector("#empty-state");
let selectedCategory = "all";
function filterItems() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  for (const item of items) {
    const categoryMatch = selectedCategory === "all" || item.dataset.category === selectedCategory;
    const show = categoryMatch && item.dataset.search.includes(query);
    item.hidden = !show;
    if (show) visible++;
  }
  count.textContent = visible + (visible === 1 ? " item" : " items");
  emptyState.hidden = visible > 0;
}
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((choice) => {
      const active = choice === button;
      choice.classList.toggle("active", active);
      choice.setAttribute("aria-pressed", String(active));
    });
    filterItems();
  });
});
searchInput.addEventListener("input", filterItems);
