function initializeGallery() {
  for (const gallery of document.querySelectorAll(".renderer-gallery")) {
    const picker = gallery.querySelector(".renderer-gallery-picker");
    if (!picker.hidden) continue;
    const select = picker.querySelector("select");
    const figures = gallery.querySelectorAll("figure");
    function showSelection() {
      const [category, value] = select.value.split("-");
      for (const figure of figures) figure.hidden = figure.dataset[category] !== value;
    }
    select.addEventListener("change", showSelection);
    showSelection();
    picker.hidden = false;
  }
}
document.addEventListener("astro:page-load", initializeGallery);
initializeGallery();
