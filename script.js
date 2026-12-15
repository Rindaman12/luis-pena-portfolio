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

document.querySelector("#year").textContent = new Date().getFullYear();

const projects = {
  "tigo-semana-santa": {
    category: "ADVERTISING · DIGITAL CAMPAIGN",
    title: "Tigo Holy Week Campaign",
    description: "Promotional content project for digital platforms. The campaign recorded 580.9K views in the portfolio metrics provided.",
    role: "Add your confirmed project credits here."
  },
  "navidad-tigo": {
    category: "ADVERTISING · SEASONAL CAMPAIGN",
    title: "Christmas with Tigo",
    description: "Audiovisual content for a seasonal campaign. The project recorded 441K views in the portfolio metrics provided.",
    role: "Add your confirmed project credits here."
  },
  "gaitas": {
    category: "DIGITAL CONTENT",
    title: "San Ignacio Gaita Activations",
    description: "Promotional videos and content for digital platforms. The project recorded 175K views.",
    role: "Add your confirmed project credits here."
  },
  "once-once": {
    category: "DIGITAL ADVERTISING",
    title: "Once Once San Ignacio Mall Activation",
    description: "Audiovisual content created for a promotional activation. The project recorded 144K views.",
    role: "Add your confirmed project credits here."
  },
  "panque": {
    category: "COMMERCIAL CONTENT",
    title: "Provocación Panque",
    description: "Commercial audiovisual piece. The project recorded 86.4K views.",
    role: "Add your confirmed project credits here."
  },
  "2100": {
    category: "VERTICAL SERIES · DYSTOPIAN FICTION",
    title: "2100 — Efecto Pigmalión Producciones",
    description: "Dystopian vertical series project, which also included a related theatrical stage production.",
    role: "Director of Photography, video editor and screenwriter. Assistant theatre director for the stage production."
  },
  "tjireh": {
    category: "CINEMA & THEATRE · CARACAS",
    title: "T-Jireh School",
    description: "Cinema-theatre project produced for T-Jireh School in Caracas.",
    role: "Camera operator and Director of Photography."
  }
};

const dialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project || !dialog) return;
    document.querySelector("#dialog-category").textContent = project.category;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-description").textContent = project.description;
    document.querySelector("#dialog-role").textContent = project.role;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
