// ==========================================
// PORTFOLIO PROJECTS
// ==========================================

// Add new projects inside this array.
// Keep image files inside the images folder.

const PROJECTS = [

  {
    title: "Calculator",
    description: "A modern calculator built using HTML, CSS and JavaScript.",
    image: "images/calculator.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://verdant-lebkuchen-c8956d.netlify.app",
    githubUrl: "https://github.com/yashraj7737/Calculator"
  },

  {
    title: "Expense Tracker",
    description: "A simple application to record daily expenses, calculate monthly totals and track remaining balance.",
    image: "images/expense-tracker.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://beamish-rolypoly-e158e4.netlify.app",
    githubUrl: "https://github.com/yashraj7737/Expense-Tracker"
  },

  {
    title: "Bubble Shooter Game",
    description: "An interactive 2D bubble shooter game with dynamic effects and bubble colour switching.",
    image: "images/bubble-shooter.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://transcendent-piroshki-e67f58.netlify.app",
    githubUrl: "https://github.com/yashraj7737/Bubble-Shooter"
  },

  {
    title: "Bakery Management",
    description: "A bakery management application for handling customer orders and available menu items.",
    image: "images/bakery.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://beamish-rolypoly-e158e4.netlify.app",
    githubUrl: "https://github.com/yashraj7737/Bakery-House"
  },

  {
    title: "ID Card Generator",
    description: "A responsive ID card generator with front and back details and QR code functionality.",
    image: "images/id-card.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://meek-kataifi-d20999.netlify.app",
    githubUrl: "https://github.com/yashraj7737/ID-card-generator"
  },

 
];


// ==========================================
// SELECT ELEMENTS
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const projectsGrid = document.getElementById("projectsGrid");
const year = document.getElementById("year");


// ==========================================
// CURRENT YEAR
// ==========================================

if (year) {
  year.textContent = new Date().getFullYear();
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";

    });

  });

}


// ==========================================
// DARK / LIGHT MODE
// ==========================================

const THEME_STORAGE_KEY = "yashPortfolioTheme";


function updateThemeButton() {

  if (!themeToggle) return;

  const isLight = document.body.classList.contains("light");

  themeToggle.textContent = isLight ? "☾" : "☀";

  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme"
  );

}


// Load saved theme

try {

  if (localStorage.getItem(THEME_STORAGE_KEY) === "light") {
    document.body.classList.add("light");
  }

} catch (error) {
  // Ignore browser storage restrictions.
}


updateThemeButton();


// Change theme

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const currentTheme =
      document.body.classList.contains("light")
        ? "light"
        : "dark";

    try {

      localStorage.setItem(
        THEME_STORAGE_KEY,
        currentTheme
      );

    } catch (error) {
      // Theme still works for this visit.
    }

    updateThemeButton();

  });

}


// ==========================================
// PROJECT MANAGER
// ==========================================


// Check whether URL is valid

function isValidWebUrl(value) {

  if (!value || typeof value !== "string") {
    return false;
  }

  try {

    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );

  } catch {
    return false;
  }

}


// Create project link

function createProjectLink(url, label, className) {

  if (!isValidWebUrl(url)) {
    return null;
  }

  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.textContent = label;
  anchor.className = className;

  return anchor;

}


// ==========================================
// DISPLAY PROJECTS
// ==========================================

function renderProjects() {

  if (!projectsGrid) return;

  projectsGrid.replaceChildren();


  // No projects available

  if (!Array.isArray(PROJECTS) || PROJECTS.length === 0) {

    const empty = document.createElement("div");

    empty.className = "empty-projects";

    empty.innerHTML = `
      <div class="empty-icon">✧</div>
      <h3>No projects added yet</h3>
      <p>Add your first project inside the PROJECTS list in script.js.</p>
    `;

    projectsGrid.appendChild(empty);

    return;

  }


  // Generate project cards

  PROJECTS.forEach(project => {

    if (!project || !project.title) return;

    const card = document.createElement("article");

    card.className = "project-card";


    // PROJECT IMAGE

    if (project.image) {

      const image = document.createElement("img");

      image.className = "project-image";
      image.src = project.image;
      image.alt = `${project.title} preview`;
      image.loading = "lazy";

      image.onerror = () => image.remove();

      card.appendChild(image);

    }


    // PROJECT TITLE

    const title = document.createElement("h3");

    title.textContent = project.title;


    // PROJECT DESCRIPTION

    const description = document.createElement("p");

    description.textContent =
      project.description || "Project details coming soon.";

    card.append(title, description);


    // TECHNOLOGIES

    if (
      Array.isArray(project.technologies) &&
      project.technologies.length
    ) {

      const techList = document.createElement("div");

      techList.className = "project-tech";

      project.technologies.forEach(technology => {

        const tag = document.createElement("span");

        tag.textContent = technology;

        techList.appendChild(tag);

      });

      card.appendChild(techList);

    }


    // PROJECT LINKS

    const links = document.createElement("div");

    links.className = "project-links";


    const demoLink = createProjectLink(
      project.demoUrl,
      "Live Demo ↗",
      "demo-link"
    );

    const githubLink = createProjectLink(
      project.githubUrl,
      "GitHub ↗",
      "github-link"
    );


    if (demoLink) {
      links.appendChild(demoLink);
    }

    if (githubLink) {
      links.appendChild(githubLink);
    }


    if (links.childElementCount > 0) {
      card.appendChild(links);
    }


    // ADD CARD TO PROJECT GRID

    projectsGrid.appendChild(card);

  });

}


// RUN PROJECT DISPLAY

renderProjects();


// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================

const sections = document.querySelectorAll(
  "main section[id]"
);


if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );

      });

    });

  }, {

    rootMargin: "-35% 0px -55% 0px"

  });


  sections.forEach(section => {

    observer.observe(section);

  });

}
