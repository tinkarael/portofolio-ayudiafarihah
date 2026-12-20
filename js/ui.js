import { pixelTree } from "./data.js";

// Menggambar pohon pixel dari pola teks
export function renderPixelTree() {
  const grid = document.getElementById("pixel-tree");
  pixelTree.join("").split("").forEach((char) => {
    const cell = document.createElement("span");
    cell.className = char === "." ? "pixel" : `pixel ${char}`;
    grid.appendChild(cell);
  });
}

export function setupMenu() {
  const button = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

export function setupActiveNav() {
  const links = document.querySelectorAll("nav a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
}

export function setupCopyEmail() {
  const button = document.getElementById("copy-email");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      button.textContent = "Tersalin";
    } catch {
      button.textContent = "Gagal menyalin";
    }
    setTimeout(() => (button.textContent = "Salin email"), 2000);
  });
}