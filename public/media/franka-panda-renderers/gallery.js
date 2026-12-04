function initializeGallery() {
  const gallery = document.querySelector(".renderer-gallery");
  const controls = gallery?.querySelector(".renderer-gallery-controls");
  if (!controls?.hidden) return;

  const grid = gallery.querySelector(".renderer-gallery-images");
  const figures = [...grid.querySelectorAll("figure")];
  const buttons = controls.querySelectorAll("button");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      const mode = button.dataset.mode;
      const caption = mode === "scene" ? "renderer" : "scene";
      const labels = new Set(figures.map(figure => figure.dataset[mode]));
      const children = [];
      for (const label of labels) {
        const heading = document.createElement("h3");
        heading.textContent = label;
        children.push(heading);
        for (const figure of figures.filter(item => item.dataset[mode] === label)) {
          figure.querySelector("figcaption").textContent = figure.dataset[caption];
          children.push(figure);
        }
      }
      grid.replaceChildren(...children);
      for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
    });
  }
  controls.hidden = false;
}

document.addEventListener("astro:page-load", initializeGallery);
initializeGallery();
