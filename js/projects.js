import { projects } from "./data.js";

export function createProjectCard({ title, category, image, imageAlt, description, tags, link, linkLabel }) {
  const item = document.createElement("li");
  item.innerHTML = `
    <article class="card" data-category="${category}">
      ${image ? `<img class="card-img" src="${image}" alt="${imageAlt}" loading="lazy">` : ""}
      <h3>${title}</h3>
      <p>${description}</p>
      <ul class="tags">${tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
      ${link ? `<p><a href="${link}" target="_blank" rel="noopener">${linkLabel}</a></p>` : ""}
    </article>`;
  return item;
}

function renderProjects(container, filter) {
  const visible = projects.filter((p) => filter === "semua" || p.category === filter);
  container.replaceChildren(...visible.map(createProjectCard));
}

export function setupProjects() {
  const container = document.getElementById("project-list");
  const buttons = document.querySelectorAll(".filters button");

  renderProjects(container, "semua");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      renderProjects(container, button.dataset.filter);
    });
  });
}