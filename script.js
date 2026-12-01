// SELECT ELEMENTS
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const addProjectBtn = document.getElementById("addProjectBtn");
const projectsGrid = document.getElementById("projectsGrid");
const year = document.getElementById("year");

// CURRENT YEAR
year.textContent = new Date().getFullYear();


// MOBILE NAVIGATION
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// DARK / LIGHT MODE
const savedTheme = localStorage.getItem("yashPortfolioTheme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const currentTheme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  localStorage.setItem("yashPortfolioTheme", currentTheme);

  updateThemeButton();
});

function updateThemeButton() {
  themeToggle.textContent =
    document.body.classList.contains("light") ? "☾" : "☀";

  themeToggle.setAttribute(
    "aria-label",
    document.body.classList.contains("light")
      ? "Switch to dark theme"
      : "Switch to light theme"
  );
}


// PROJECT MANAGER
let projects = [];

try {
  projects = JSON.parse(
    localStorage.getItem("yashPortfolioProjects") || "[]"
  );

  if (!Array.isArray(projects)) {
    projects = [];
  }
} catch {
  projects = [];
}

renderProjects();


// ADD NEW PROJECT
addProjectBtn.addEventListener("click", () => {

  const name = prompt("Enter project name:");

  if (name === null || !name.trim()) {
    return;
  }

  const description =
    prompt("Enter a short project description:") ||
    "Project description coming soon.";

  const link =
    prompt("Enter project URL (optional):") || "";

  const newProject = {
    id: Date.now(),
    name: name.trim(),
    description: description.trim(),
    link: link.trim()
  };

  projects.push(newProject);

  saveProjects();
  renderProjects();
});


// SAVE PROJECTS
function saveProjects() {
  localStorage.setItem(
    "yashPortfolioProjects",
    JSON.stringify(projects)
  );
}


// DISPLAY PROJECTS
function renderProjects() {

  projectsGrid.innerHTML = "";

  if (projects.length === 0) {

    projectsGrid.innerHTML = `
      <div class="empty-projects">
        <div class="empty-icon">✧</div>
        <h3>No projects added yet</h3>
        <p>Use the button above to add your first project.</p>
      </div>
    `;

    return;
  }

  projects.forEach(project => {

    const card = document.createElement("article");
    card.className = "project-card";

    // DELETE BUTTON
    const remove = document.createElement("button");

    remove.className = "delete-project";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${project.name}`);

    remove.addEventListener("click", () => {

      if (confirm(`Delete "${project.name}"?`)) {

        projects = projects.filter(
          item => item.id !== project.id
        );

        saveProjects();
        renderProjects();
      }
    });

    // PROJECT TITLE
    const title = document.createElement("h3");
    title.textContent = project.name;

    // PROJECT DESCRIPTION
    const desc = document.createElement("p");
    desc.textContent = project.description;

    card.append(remove, title, desc);

    // PROJECT LINK
    if (project.link) {

      try {
        const url = new URL(project.link);

        if (url.protocol === "http:" || url.protocol === "https:") {

          const anchor = document.createElement("a");

          anchor.href = url.href;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.textContent = "View Project ↗";

          card.append(anchor);
        }

      } catch {
        // Invalid URL will not be displayed.
      }
    }

    projectsGrid.append(card);
  });
}


// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );

      });
    }
  });

}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
  observer.observe(section);
});