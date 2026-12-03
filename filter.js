const filter = document.querySelector(".filter");
const projects = document.querySelectorAll("[data-category]");
filter.addEventListener("change", function () {
  const chosen = [];
  filter.querySelectorAll("input:checked").forEach(function (box) {
    chosen.push(box.value);
  });
  projects.forEach(function (project) {
    const show =
      chosen.length === 0 || chosen.includes(project.dataset.category);
    project.hidden = !show;
  });
});
