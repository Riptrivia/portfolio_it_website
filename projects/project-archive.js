(() => {
  const buttons = [...document.querySelectorAll("[data-archive-filter]")];
  const cards = [...document.querySelectorAll("[data-project-domain]")];
  const result = document.querySelector("[data-archive-result]");

  const applyFilter = (filter) => {
    let visible = 0;

    cards.forEach((card) => {
      const matches = filter === "all" || card.dataset.projectDomain === filter;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.archiveFilter === filter));
    });

    if (result) {
      result.textContent = `${visible} project${visible === 1 ? "" : "s"} shown`;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.archiveFilter));
  });

  applyFilter("all");
})();