const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const projects = {
  "tigo-semana-santa": {
    category: "ADVERTISING · DIGITAL CAMPAIGN",
    title: "Tigo Holy Week Campaign",
    description: "A seasonal digital campaign supported by audiovisual content for social platforms. The selected campaign results recorded 580.9K views.",
    role: "Audiovisual content creation for a digital campaign."
  },
  "navidad-tigo": {
    category: "ADVERTISING · SEASONAL CAMPAIGN",
    title: "Christmas with Tigo",
    description: "Seasonal audiovisual content developed for Tigo's Christmas campaign and digital communication. The selected project results recorded 441K views.",
    role: "Audiovisual content creation for a seasonal campaign."
  },
  "gaitas": {
    category: "DIGITAL CONTENT · BRAND ACTIVATION",
    title: "San Ignacio Gaitas Activations",
    description: "Promotional audiovisual content connected to the San Ignacio Gaitas activations. The selected project results recorded 175K views.",
    role: "Promotional audiovisual content creation."
  },
  "once-once": {
    category: "DIGITAL ADVERTISING · BRAND ACTIVATION",
    title: "Once Once San Ignacio Mall Activation",
    description: "Promotional video content created around a Once Once activation at San Ignacio Shopping Mall. The selected project results recorded 144K views.",
    role: "Audiovisual content creation for a brand activation."
  },
  "panque": {
    category: "COMMERCIAL CONTENT",
    title: "Provocación Panque",
    description: "A commercial audiovisual piece developed for brand communication. The selected project results recorded 86.4K views.",
    role: "Commercial audiovisual content creation."
  },
  "2100": {
    category: "VERTICAL SERIES · DYSTOPIAN FICTION",
    title: "2100 — Efecto Pigmalión Producciones",
    description: "A dystopian vertical series developed as an audiovisual narrative project, with a related theatrical stage production.",
    role: "Director of Photography, video editor and screenwriter for the series; assistant theatre director for the stage production."
  },
  "tjireh": {
    category: "CINEMA & THEATRE · CARACAS",
    title: "T-Jireh School",
    description: "A cinema-theatre production for T-Jireh School in Caracas, combining stage performance with a cinematographic visual approach.",
    role: "Camera operator and Director of Photography."
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogRole = document.querySelector("#dialog-role");

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project || !dialog) return;
    if (dialogCategory) dialogCategory.textContent = project.category;
    if (dialogTitle) dialogTitle.textContent = project.title;
    if (dialogDescription) dialogDescription.textContent = project.description;
    if (dialogRole) dialogRole.textContent = project.role;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog?.close());

dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
