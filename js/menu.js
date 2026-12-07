// Menu page: category filter buttons + live search.
// The menu is plain HTML: each subsection is a .menu-group with a data-category,
// and each dish inside it is a .menu-item. This script only shows or hides them.
document.addEventListener("DOMContentLoaded", () => {
  const search = document.querySelector("#menu-search");
  const filters = Array.from(document.querySelectorAll(".filter-button"));
  const groups = Array.from(document.querySelectorAll(".menu-group"));
  const totalItems = document.querySelectorAll(".menu-item").length;
  const results = document.querySelector("#menu-results");
  const emptyState = document.querySelector("#no-menu-results");

  if (!search || !filters.length || !groups.length || !results || !emptyState) return;

  let activeCategory = "all";

  const updateMenu = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    groups.forEach((group) => {
      const matchesCategory = activeCategory === "all" || group.dataset.category === activeCategory;
      // The subsection title counts too, so searching "burrito" finds everything under "Burritos".
      const groupTitle = group.querySelector("h2").textContent;
      let visibleInGroup = 0;

      group.querySelectorAll(".menu-item").forEach((item) => {
        const searchableText = `${groupTitle} ${item.textContent}`.toLocaleLowerCase();
        const isVisible = matchesCategory && searchableText.includes(query);
        item.hidden = !isVisible;
        if (isVisible) visibleInGroup += 1;
      });

      // Hide a whole subsection (and its title) when none of its items match.
      group.hidden = visibleInGroup === 0;
      visibleCount += visibleInGroup;
    });

    results.textContent = `Showing ${visibleCount} of ${totalItems} items`;
    emptyState.hidden = visibleCount > 0;
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";
      filters.forEach((filter) => {
        const isActive = filter === button;
        filter.classList.toggle("active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      updateMenu();
    });
  });

  search.addEventListener("input", updateMenu);
  updateMenu();
});
