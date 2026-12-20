import { setupProjects } from "./projects.js";
import { renderPixelTree, setupMenu, setupActiveNav, setupCopyEmail } from "./ui.js";

document.getElementById("year").textContent = new Date().getFullYear();

renderPixelTree();
setupMenu();
setupActiveNav();
setupProjects();
setupCopyEmail();