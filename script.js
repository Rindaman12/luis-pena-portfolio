
/* =========================================================
   NAVIGATION
   ========================================================= */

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
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   SELECTED WORK — PROJECT DETAILS
   ========================================================= */

const projects = {
  "tigo-semana-santa": {
    category: "ADVERTISING · DIGITAL CAMPAIGN",
    title: "Tigo Holy Week Campaign",
    description: "A seasonal digital campaign supported by audiovisual content for social platforms. The selected campaign results recorded 580.9K views.",
    role: "Audiovisual content creation for a digital campaign.",
    video: "B3s9Q4wlHuY",
    instagramEmbed: "",
    orientation: "vertical"
  },

  "navidad-tigo": {
    category: "ADVERTISING · SEASONAL CAMPAIGN",
    title: "Christmas with Tigo",
    description: "Seasonal audiovisual content developed for Tigo's Christmas campaign and digital communication. The selected project results recorded 441K views.",
    role: "Audiovisual content creation for a seasonal campaign.",
    video: "",
    instagramEmbed: "https://www.instagram.com/reel/DSpufETERTy/",
    orientation: "vertical"
  },

  "gaitas": {
    category: "DIGITAL CONTENT · SOCIAL MEDIA DYNAMICS",
    title: "San Ignacio Gaitas Social Media Dynamics",
    description: "Audiovisual content created for a social media dynamic developed by the San Ignacio brand. The selected project results recorded 175K views.",
    role: "Audiovisual content creation for social media.",
    video: "",
    instagramEmbed: "https://www.instagram.com/reel/DRajMoNDvB7/",
    orientation: "vertical"
  },

  "once-once": {
    category: "DIGITAL CONTENT · SOCIAL MEDIA DYNAMICS",
    title: "Once Once Social Media Dynamics",
    description: "Promotional video content created for a social media dynamic by Once Once at San Ignacio Shopping Mall. The selected project results recorded 144K views.",
    role: "Audiovisual content creation for social media.",
    video: "",
    instagramEmbed: "https://www.instagram.com/reel/DTYvazAjvPN/",
    orientation: "vertical"
  },

  "panque": {
    category: "COMMERCIAL CONTENT",
    title: "Provocación Panque",
    description: "A commercial audiovisual piece developed for brand communication. The selected project results recorded 86.4K views.",
    role: "Commercial audiovisual content creation.",
    video: "",
    instagramEmbed: "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
    orientation: "vertical"
  },

  "2100": {
    category: "VERTICAL SERIES · DYSTOPIAN FICTION",
    title: "2100 — Efecto Pigmalión Producciones",
    description: "A dystopian vertical series developed as an audiovisual narrative project, with a related theatrical stage production.",
    role: "Director of Photography, video editor and screenwriter for the series; assistant theatre director for the stage production.",
    video: "",
    instagramEmbed: "https://www.instagram.com/p/DencoxjxC6s/",
    orientation: "vertical"
  },

  "tjireh": {
    category: "CINEMA & THEATRE · CARACAS",
    title: "T-Jireh School",
    description: "A cinema-theatre production for T-Jireh School in Caracas, combining stage performance with a cinematographic visual approach.",
    role: "Camera operator and Director of Photography.",
    video: "Vk9UXniGd88",
    instagramEmbed: "",
    orientation: "horizontal"
  }
};


/* =========================================================
   SHARED VIDEO PLAYER — INSTAGRAM & YOUTUBE
   ========================================================= */

// Converts a regular Instagram publication URL into an embed URL.
// Supported formats: /reel/, /p/ and /tv/.

function getInstagramEmbedUrl(value) {
  if (!value || typeof value !== "string") return "";

  try {
    const url = new URL(value.trim());

    if (
      url.hostname !== "instagram.com" &&
      url.hostname !== "www.instagram.com"
    ) {
      return "";
    }

    const segments = url.pathname.split("/").filter(Boolean);

    // Accept an already prepared embed URL.
    if (segments[segments.length - 1] === "embed") {
      return `https://www.instagram.com/${segments.join("/")}/`;
    }

    const contentType = segments[0];
    const shortcode = segments[1];

    if (!["reel", "p", "tv"].includes(contentType) || !shortcode) {
      return "";
    }

    return `https://www.instagram.com/${contentType}/${encodeURIComponent(shortcode)}/embed/`;

  } catch (error) {
    return "";
  }
}


// Instagram has priority when instagramEmbed is filled.
// Otherwise, the player uses the YouTube video ID.

function createProjectPlayer(project, title) {
  const instagramUrl = getInstagramEmbedUrl(project.instagramEmbed);

  if (instagramUrl) {
    const iframe = document.createElement("iframe");

    iframe.src = instagramUrl;
    iframe.title = title || project.title || "Instagram video";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.className = "instagram-embed-frame";
    iframe.dataset.player = "instagram";

    return iframe;
  }

  if (project.video) {
    const iframe = document.createElement("iframe");

    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.video)}?enablejsapi=1`;
    iframe.title = title || project.title || "Project video";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.dataset.player = "youtube";

    return iframe;
  }

  return null;
}


/* =========================================================
   SELECTED WORK — PROJECT DIALOG
   ========================================================= */

const dialog = document.querySelector("#project-dialog");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogRole = document.querySelector("#dialog-role");
const dialogMedia = document.querySelector("#dialog-media");

function renderProjectVideo(container, project, title) {
  if (!container) return;

  container.replaceChildren();

  // Vertical is the default orientation.
  const orientation =
    project.orientation === "horizontal" ? "horizontal" : "vertical";

  container.dataset.orientation = orientation;

  const player = createProjectPlayer(project, title);
  container.hidden = !player;

  if (player) {
    container.appendChild(player);
  }
}

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];

    if (!project || !dialog) return;

    if (dialogCategory) {
      dialogCategory.textContent = project.category;
    }

    if (dialogTitle) {
      dialogTitle.textContent = project.title;
    }

    if (dialogDescription) {
      dialogDescription.textContent = project.description;
    }

    if (dialogRole) {
      dialogRole.textContent = project.role;
    }

    renderProjectVideo(dialogMedia, project, project.title);

    dialog.showModal();
  });
});

document.querySelector("#project-dialog .dialog-close")?.addEventListener("click", () => {
  dialog?.close();
});

dialog?.addEventListener("close", () => {
  dialogMedia?.querySelectorAll("iframe").forEach(iframe => iframe.remove());

  if (dialogMedia) {
    dialogMedia.replaceChildren();
    dialogMedia.hidden = true;
  }
});

dialog?.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});


/* =========================================================
   INSTAGRAM LINKS — SELECTED WORK
   ========================================================= */

const selectedInstagramLinks = {
  "tigo-semana-santa": "https://www.tiktok.com/@tigovenezuela/video/7625031598743883029",
  "navidad-tigo": "https://www.instagram.com/reel/DSpufETERTy/",
  "gaitas": "https://www.instagram.com/onceonceven/reel/DRajMoNDvB7/",
  "once-once": "https://www.instagram.com/onceonceven/reel/DTYvazAjvPN/",
  "panque": "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
  "2100": "https://www.instagram.com/p/DencoxjxC6s/",
  "tjireh": ""
};

document.querySelectorAll("[data-selected-instagram]").forEach(link => {
  const projectId = link.dataset.selectedInstagram;
  const url = selectedInstagramLinks[projectId];

  if (url) {
    link.href = url;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
});


/* =========================================================
   BRANDS & PROJECTS — GALLERY CONTENT
   ========================================================= */

const brandGalleries = {

  "arcos-dorados": {
    name: "Arcos Dorados",
    category: "BRAND / COMMERCIAL",
    description: "Selected audiovisual work associated with Arcos Dorados.",
    projects: [
      {
        title: "Impostor Arcos Dorados",
        description: "Audiovisual project. Views: 2764. Likes: 74. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DXDPjPWkUbg/",
        instagramEmbed: "https://www.instagram.com/reel/DXDPjPWkUbg/",
        orientation: "vertical"
      },
      {
        title: "Dia de la juventud",
        description: "Audiovisual project. Views: 2274. Likes: 125. Position: Filmmaker and Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DUqkb72Efk9/",
        instagramEmbed: "https://www.instagram.com/reel/DUqkb72Efk9/",
        orientation: "vertical"
      },
      {
        title: "MCampus Comunidad",
        description: "Audiovisual project. Views: 2103. Likes: 74. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/cooltura_ve/reel/DUg6bUoCdc8/",
        instagramEmbed: "https://www.instagram.com/reel/DUg6bUoCdc8/",
        orientation: "vertical"
      },
      {
        title: "Consejos 2026",
        description: "Audiovisual project. Views: 2523. Likes: 88. Position: Filmmaker and Editor",
        video: "",
        instagram: "https://www.instagram.com/cooltura_ve/reel/DTv6c-NCbY5/",
        instagramEmbed: "https://www.instagram.com/reel/DTv6c-NCbY5/",
        orientation: "vertical"
      },
      {
        title: "Ping Pong Puertas Abiertas",
        description: "Audiovisual project. Views: 3816. Likes: 215. Position: Filmmaker and Editor",
        video: "",
        instagram: "https://www.instagram.com/cooltura_ve/reel/DPcXt2OCfN4/",
        instagramEmbed: "https://www.instagram.com/reel/DPcXt2OCfN4/",
        orientation: "vertical"
      },
      {
        title: "Cooltura Conexión Emocional",
        description: "Audiovisual project. Views: 3605. Likes: 173. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/cooltura_ve/reel/DNrKQuu0LZt/",
        instagramEmbed: "https://www.instagram.com/reel/DNrKQuu0LZt/",
        orientation: "vertical"
      },
      {
        title: "Coffee Party Caracas Recap",
        description: "Audiovisual project. Views: 35.8K. Likes: 450. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DOPUvwpCS7z/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DOPUvwpCS7z/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Mcdonalds 40 años",
        description: "Audiovisual project. Views: 33,3K. Likes: 715. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DOCRLq6CYgP/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DOCRLq6CYgP/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Selección Venezolana",
        description: "Audiovisual project. Views: 2940. Likes: 98. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DOZhVQvie1a/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DOZhVQvie1a/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dia Del Chocolate",
        description: "Audiovisual project. Views: 3351. Likes: 172. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DOkEkCyCdiG/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DOkEkCyCdiG/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Todo Cuenta",
        description: "Audiovisual project. Views: 3351. Likes: 172. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DPC1DEeiUpm/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPC1DEeiUpm/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dia del fundador 2025",
        description: "Audiovisual project. Views: 4196. Likes: 187. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DPy_GGIEUT0/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPy_GGIEUT0/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Diccionario del embajador",
        description: "Audiovisual project. Views: 5302. Likes: 171. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DQAfGMjiZpY/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DQAfGMjiZpY/?hl=es",
        orientation: "vertical"
      },
      {
        title: "McDonalds Vio En Mi Todo Lo Que Soy: Andrew",
        description: "Audiovisual project. Views: 17K. Likes: 1066. Position: Filmmaker",
        video: "",
        instagram: "https://www.instagram.com/reel/DRczEsGCTA4/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRczEsGCTA4/?hl=es",
        orientation: "vertical"
      },
      {
        title: "McDonalds Vio En Mi Todo Lo Que Soy: Luis Lara",
        description: "Audiovisual project. Views: 5835. Likes: 398. Position: Filmmaker",
        video: "",
        instagram: "https://www.instagram.com/reel/DR0BqMdCaVD/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DR0BqMdCaVD/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Que Te Hace Feliz?",
        description: "Audiovisual project. Views: 2387. Likes: 97. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DSDwF_eksSE/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSDwF_eksSE/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Tips Para Vispera De Navidad 2025",
        description: "Audiovisual project. Views: 3509. Likes: 151. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DSiqqMPCWtZ/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSiqqMPCWtZ/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Propositos Para El 2026",
        description: "Audiovisual project. Views: 2534. Likes: 70. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DS558SyiUJB/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DS558SyiUJB/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Que Hacer En Un Puertas Abiertas",
        description: "Audiovisual project. Views: 4922. Likes: 211. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DT1FnzRCdo0/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DT1FnzRCdo0/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Como Postularte Para Trabajar Con Nosotros",
        description: "Audiovisual project. Views: 24.5K. Likes: 857. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DVmWWzzEdsm/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DVmWWzzEdsm/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Copa De Ventas 2026",
        description: "Audiovisual project. Views: 3712. Likes: 124. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DWJilPQR5ID/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWJilPQR5ID/?hl=es",
        orientation: "vertical"
      },
      {
        title: "McDonals Vio En Mi Trailer",
        description: "Audiovisual project. Views: 15,5K. Likes: 378. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DW7e9BEEdOY/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DW7e9BEEdOY/?hl=es",
        orientation: "vertical"
      },
      {
        title: "McDonals Vio En Mi Rafael Saavedra",
        description: "Audiovisual project. Views: 59,1K. Likes: 3531. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DXaOd3KEc-6/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXaOd3KEc-6/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Global Shining Light",
        description: "Audiovisual project. Views: 4366. Likes: 387. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DYNuClqh1Vy/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DYNuClqh1Vy/?hl=es",
        orientation: "vertical"
      }
    ]
  },

  "tigo": {
    name: "Tigo",
    category: "DIGITAL CAMPAIGNS",
    description: "Commercial and digital campaign content created for Tigo.",
    projects: [
      {
        title: "Dinamica Holy Week Tigo",
        description: "Audiovisual project. Views: 581K. Likes: 11.2K. Position: Filmmaker and Editor",
        video: "B3s9Q4wlHuY",
        instagram: "https://www.tiktok.com/@tigovenezuela/video/7625031598743883029",
        instagramEmbed: "",
        orientation: "vertical"
      },
      {
        title: "Dinamica Navidad Con Tigo",
        description: "Audiovisual project. Views: 441K. Likes: 31.2K. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DSpufETERTy/",
        instagramEmbed: "https://www.instagram.com/reel/DSpufETERTy/",
        orientation: "vertical"
      },
      {
        title: "Carnavales Con Tigo",
        description: "Audiovisual project. Views: 21.7K. Likes: 429. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DU05Rl1iS8c/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DU05Rl1iS8c/?hl=es",
        orientation: "vertical"
      },
      {
        title: "San Valentin Con Tigo",
        description: "Audiovisual project. Views: 15.3K. Likes: 356. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DUvsX0xkWZA/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUvsX0xkWZA/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Cuentanos Que Te Ha Hecho Feliz",
        description: "Audiovisual project. Views: 5797. Likes: 187. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DWHfcGLp1l3/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWHfcGLp1l3/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Tigo",
        description: "Audiovisual project. Views: 29.5K. Likes: 781. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DWm9uuFJHyl/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWm9uuFJHyl/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dia De Las Infusiones",
        description: "Audiovisual project. Views: 29.5K. Likes: 130. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DYnIPnphy9r/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DYnIPnphy9r/?hl=es",
        orientation: "vertical"
      }
    ]
  },

  "once-once": {
    name: "Once Once",
    category: "BRAND / COMMERCIAL",
    description: "Selected audiovisual work associated with Arcos Dorados.",
    projects: [
      {
        title: "Provocacion 1",
        description: "Audiovisual project. Views: 14.1K. Likes: 311. Position: Editor",
        instagram: "https://www.instagram.com/reel/DPKjVwvjOb2/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPKjVwvjOb2/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Provocacion Panetonne 2",
        description: "Audiovisual project. Views: 10.5K. Likes: 300. Position: Editor",
        instagram: "https://www.instagram.com/reel/DQxmu5BDAmE/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DQxmu5BDAmE/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Provocacion Navidad Marielitas",
        description: "Audiovisual project. Views: 7234. Likes: 124. Position: Editor",
        instagram: "https://www.instagram.com/reel/DSdnFwkDhUw/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSdnFwkDhUw/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Colaboracion Bob Esponja",
        description: "Audiovisual project. Views: 32.7K. Likes: 444. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DSnzIwiksZr/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSnzIwiksZr/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Campaña Navidad Marielitas",
        description: "Audiovisual project. Views: 38.7K. Likes: 1546. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DSpvEPUjYrm/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSpvEPUjYrm/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Colaboracion Bob Esponja",
        description: "Audiovisual project. Views: 35.9K. Likes: 634. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DS07TsDjapB/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DS07TsDjapB/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Provocacion Torta 1",
        description: "Audiovisual project. Views: 87.2K. Likes: 4616. Position: Editor",
        instagram: "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Provocacion Marielitas",
        description: "Audiovisual project. Views: 15.4K. Likes: 345. Position: Editor",
        instagram: "https://www.instagram.com/reel/DT1IWLBkmEq/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DT1IWLBkmEq/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Resumen Cines Bob Esponja",
        description: "Audiovisual project. Views: 24.7K. Likes: 463. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DT_ZllBDuEj/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DT_ZllBDuEj/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Resumen San Ignacio",
        description: "Audiovisual project. Views: 2569. Likes: 104. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUs19Jsjj5A/?hl=ess",
        instagramEmbed: "https://www.instagram.com/reel/DUs19Jsjj5A/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Playa La Guaira",
        description: "Audiovisual project. Views: 5533. Likes: 120. Position: Editor",
        instagram: "https://www.instagram.com/reel/DU_umsDDlNw/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DU_umsDDlNw/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Playa La Guaira 2",
        description: "Audiovisual project. Views: 5201. Likes: 118. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DVPMA7ujo5_/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DVPMA7ujo5_/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Playa La Guaira 3",
        description: "Audiovisual project. Views: 24.7K. Likes: 729. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWHW8QTDtvZ/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWHW8QTDtvZ/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Kurios Competition",
        description: "Audiovisual project. Views: 15.8K. Likes: 305. Position: Editor",
        instagram: "https://www.instagram.com/reel/DWUslwtjvhh/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWUslwtjvhh/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Playa La Guaira 4",
        description: "Audiovisual project. Views: 12.2K. Likes: 381. Position: Editor",
        instagram: "https://www.instagram.com/reel/DWxBOCqDh1T/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWxBOCqDh1T/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Plan B",
        description: "Audiovisual project. Views: 17.3K. Likes: 351. Position: Editor",
        instagram: "https://www.instagram.com/reel/DXSe71Xjohz/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXSe71Xjohz/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Once Once CC San Ignacio",
        description: "Audiovisual project. Views: 144K. Likes: 7853. Position: Editor",
        instagram: "https://www.instagram.com/reel/DTYvazAjvPN/",
        instagramEmbed: "https://www.instagram.com/reel/DTYvazAjvPN/",
        orientation: "vertical"
      },
      {
        title: "Dinamicas Gaitas San Ignacio",
        description: "Audiovisual project. Views: 175K. Likes: 5525. Position: Editor",
        instagram: "https://www.instagram.com/reel/DRajMoNDvB7/",
        instagramEmbed: "https://www.instagram.com/reel/DRajMoNDvB7/",
        orientation: "vertical"
      }
    ]
  },

  "toyota": {
    name: "Toyota",
    category: "COMMERCIAL / BRAND",
    description: "Selected audiovisual work associated with Toyota Dealership.",
    projects: [
      {
        title: "Toyota App",
        description: "Audiovisual project. Views: 1780. Likes: 46. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPCou9Nj-LA/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPCou9Nj-LA/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Mantenimiento Programado",
        description: "Audiovisual project. Views: 1585. Likes: 45. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPPhM4SD0bq/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPPhM4SD0bq/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Usado Toyota",
        description: "Audiovisual project. Views: 2728. Likes: 146. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPmr6W9j0An/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPmr6W9j0An/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Cambia Tu Bolsa De Aire",
        description: "Audiovisual project. Views: 2353. Likes: 57. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPxAuWYjzqo/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPxAuWYjzqo/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Somos Ltocars Aragua",
        description: "Audiovisual project. Views: 2323. Likes: 120. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DQIL3vqj3Aa/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DQIL3vqj3Aa/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Consentir Tu Toyota",
        description: "Audiovisual project. Views: 2785. Likes: 120. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DQXn2opD4Wt/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DQXn2opD4Wt/?hl=es",
        orientation: "vertical"
      },
      {
        title: "No Todo Es Lo Que Parece",
        description: "Audiovisual project. Views: 1985. Likes: 75. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DQu2JM3D9w4/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DQu2JM3D9w4/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Regalo Para Tu Toyota",
        description: "Audiovisual project. Views: 2011. Likes: 56. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DR5cmB5j0dQ/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DR5cmB5j0dQ/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Iniciar 2026",
        description: "Audiovisual project. Views: 1886. Likes: 42. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DTbYdiHD6i2/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTbYdiHD6i2/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Proposito 2026",
        description: "Audiovisual project. Views: 2213. Likes: 53. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DTlqM9_Dwqb/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTlqM9_Dwqb/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Flotilla De Vehiculos 2026",
        description: "Audiovisual project. Views: 16.4K. Likes: 157. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUJptKqj6Dx/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUJptKqj6Dx/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Extender Garantia De Vehiculos 2026",
        description: "Audiovisual project. Views: 12.6K. Likes: 160. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUbvJuXD8vH/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUbvJuXD8vH/?hl=es",
        orientation: "vertical"
      },
      {
        title: "San Valentin 2026",
        description: "Audiovisual project. Views: 3941. Likes: 80. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUokEAND1R9/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUokEAND1R9/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Carnaval 2026",
        description: "Audiovisual project. Views: 2935. Likes: 64. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUs1_nlEZEo/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUs1_nlEZEo/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Mantenimiento Programado 2026",
        description: "Audiovisual project. Views: 1584. Likes: 40. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DV10qMOjwOD/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DV10qMOjwOD/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Mantenimiento Preventivo 2026",
        description: "Audiovisual project. Views: 15.6K. Likes: 119. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWFYBKOD-vi/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWFYBKOD-vi/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Poliza De Tu Toyota Seguro 2026",
        description: "Audiovisual project. Views: 4667. Likes: 151. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWzn6_Bj0Xx/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWzn6_Bj0Xx/?hl=es",
        orientation: "vertical"
      },
      {
        title: "5 Datos Que No Sabias Sobre El Yaris Cross",
        description: "Audiovisual project. Views: 13.3K. Likes: 327. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DXsQH7sj316/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXsQH7sj316/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Te Presentamos Kinto",
        description: "Audiovisual project. Views: 1483. Likes: 36. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DXuzuOtD_IM/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXuzuOtD_IM/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Feria De Usados Toyota",
        description: "Audiovisual project. Views: 2026. Likes: 62. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DYkFIOJRd7x/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DYkFIOJRd7x/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Trend Yaris Cross 2026",
        description: "Audiovisual project. Views: 8185. Likes: 121. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DY8EX0Nvsg-/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DY8EX0Nvsg-/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Valvula EGR 2026",
        description: "Audiovisual project. Views: 21.1K. Likes: 407. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DZGaVSWPc9E/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DZGaVSWPc9E/?hl=es",
        orientation: "vertical"
      }
    ]
  },

  "gsocials": {
    name: "Gsocials",
    category: "DIGITAL CONTENT",
    description: "Audiovisual content developed for digital communication and social media.",
    projects: [
      {
        title: "Willie Mays",
        description: "Audiovisual project. Views: 2616. Likes: 122. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DNRWVGUPv4s/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DNRWVGUPv4s/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Promocion Willie Mays",
        description: "Audiovisual project. Views: 1929. Likes: 110. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DNohe1sPQpa/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DNohe1sPQpa/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dia Del Gamer",
        description: "Audiovisual project. Views: 2441. Likes: 93. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DN9JIzhj7-L/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DN9JIzhj7-L/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Batman Gsocials",
        description: "Audiovisual project. Views: 3675. Likes: 181. Position: Editor",
        instagram: "https://www.instagram.com/reel/DO1HpCnEQWn/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DO1HpCnEQWn/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Se Acabaron Las Excusas",
        description: "Audiovisual project. Views: 1633. Likes: 62. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPr4riTD-Oi/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPr4riTD-Oi/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Perros Calientes",
        description: "Audiovisual project. Views: 3788. Likes: 165. Position: Editor",
        instagram: "https://www.instagram.com/reel/DRLK8zEDw0c/",
        instagramEmbed: "https://www.instagram.com/reel/DRLK8zEDw0c/",
        orientation: "vertical"
      },
      {
        title: "Pasa El Link",
        description: "Audiovisual project. Views: 39.5K. Likes: 160. Position: Editor",
        instagram: "https://www.instagram.com/reel/DRAzteKj2TZ/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRAzteKj2TZ/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Willie Mays 2",
        description: "Audiovisual project. Views: 2668. Likes: 97. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DRVaFK6j2qs/",
        instagramEmbed: "https://www.instagram.com/reel/DRVaFK6j2qs/",
        orientation: "vertical"
      },
      {
        title: "Asi Resuelves",
        description: "Audiovisual project. Views: 1586. Likes: 67. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DRsmma5D80y/",
        instagramEmbed: "https://www.instagram.com/reel/DRsmma5D80y/",
        orientation: "vertical"
      }
    ]
  },

  "gohner": {
    name: "Gohner Venezuela",
    category: "BRANDED CONTENT",
    description: "Selected branded audiovisual content.",
    projects: [
      {
        title: "Intriga Nueva Imagen",
        description: "Audiovisual project. Views: 3548. Likes: 69. Position: Filmmaker and Editor",
        instagram: "https://www.instagram.com/reel/DPUmuFUDMOs/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPUmuFUDMOs/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Nueva Imagen",
        description: "Audiovisual project. Views: 1689. Likes: 46. Position: Editor",
        instagram: "https://www.instagram.com/reel/DTTQhROkg1w/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTTQhROkg1w/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Sobre San Valentin",
        description: "Audiovisual project. Views: 4315. Likes: 60. Position: Editor",
        instagram: "https://www.instagram.com/reel/DUlFVGLjKAS/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUlFVGLjKAS/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Nueva Imagen 2",
        description: "Audiovisual project. Views: 40.1K. Likes: 935. Position: Filmmaker",
        instagram: "https://www.instagram.com/reel/DP6s_w4jFV7/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DP6s_w4jFV7/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Trend Letty",
        description: "Audiovisual project. Views: 2101. Likes: 49. Position: Filmmaker and Editor",
        instagram: "https://www.instagram.com/reel/DTvkIwVkm9H/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTvkIwVkm9H/?hl=es",
        orientation: "vertical"
      }
    ]
  },

  "borifor": {
    name: "Borifor",
    category: "BRANDED CONTENT",
    description: "A selection of twelve audiovisual projects created for Borifor.",
      projects: [
      {
        title: "Dinamica Vinotinto",
        description: "Audiovisual project. Views: 2996. Likes: 63. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DOYy4FmgpJ_/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DOYy4FmgpJ_/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Frescura Y Comodidad",
        description: "Audiovisual project. Views: 2515. Likes: 76. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPKXNYYkp9h/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPKXNYYkp9h/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Transition Borifor",
        description: "Audiovisual project. Views: 2950. Likes: 107. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DPe9qi9jDnT/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DPe9qi9jDnT/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Parkour",
        description: "Audiovisual project. Views: 1843. Likes: 65. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DRVaHSPCJyp/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRVaHSPCJyp/?hl=es",
        orientation: "vertical"
      },
         
      {
        title: "Parkour 2",
        description: "Audiovisual project. Views: 1765. Likes: 106. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DRvKBI0EtZF/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRvKBI0EtZF/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Transition Borifor 2",
        description: "Audiovisual project. Views: 2706. Likes: 55. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DSa7nJSDjop/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DSa7nJSDjop/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Comenzar Rutina Crossfit",
        description: "Audiovisual project. Views: 3047. Likes: 153. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DTgdC_YEgz7/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DTgdC_YEgz7/?hl=es",
        orientation: "vertical"
      },
      
      {
        title: "Cosas Para Saber Crossfit",
        description: "Audiovisual project. Views: 2799. Likes: 124. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DT3oOa4kt-Y/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DT3oOa4kt-Y/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Borifor Te Mantiene Fresco",
        description: "Audiovisual project. Views: 1716. Likes: 48. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DUJpxINkpBJ/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DUJpxINkpBJ/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Se Viene Semana Santa",
        description: "Audiovisual project. Views: 4059. Likes: 125. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DVRw1-hEQPn/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DVRw1-hEQPn/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Se Viene Semana Santa 2",
        description: "Audiovisual project. Views: 8224. Likes: 108. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWCrFywlPzq/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWCrFywlPzq/?hl=es",
        orientation: "vertical"
      },
         
      {
        title: "Transition Borifor 3",
        description: "Audiovisual project. Views: 16K. Likes: 228. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWKZedahxlO/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWKZedahxlO/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Entrenar Con Borifor",
        description: "Audiovisual project. Views: 962. Likes: 18. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DWXRcb-B_QX/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DWXRcb-B_QX/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dia Del Ciclista",
        description: "Audiovisual project. Views: 22K. Likes: 1483. Position: Editor",
        instagram: "https://www.instagram.com/reel/DXKuUQTkTLh/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXKuUQTkTLh/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Dinamica Borifor",
        description: "Audiovisual project. Views: 12.1K. Likes: 504. Position: Editor",
        instagram: "https://www.instagram.com/reel/DXVEk8qBa__/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DXVEk8qBa__/?hl=es",
        orientation: "vertical"
      }
    ]
  },

  "procarton": {
    name: "Procarton",
    category: "COMMERCIAL CONTENT",
    description: "Selected commercial audiovisual content.",
    projects: [
      {
        title: "Como Se Hace Una Caja De Carton",
        description: "Audiovisual project. Views: 40.9K. Likes: 542. Position: Editor",
        instagram: "https://www.instagram.com/reel/DSLhK94khe_/",
        instagramEmbed: "https://www.instagram.com/reel/DSLhK94khe_/",
        orientation: "vertical"
      },
      {
        title: "Como Cotizar Con Nosotros",
        description: "Audiovisual project. Views: 9151. Likes: 101. Position: Editor",
        instagram: "https://www.instagram.com/reel/DU9JsDLAWTJ/",
        instagramEmbed: "https://www.instagram.com/reel/DU9JsDLAWTJ/",
        orientation: "vertical"
      },
      {
        title: "Fabricacion De Tu Caja",
        description: "Audiovisual project. Views: 11.9K. Likes: 104. Position: Editor",
        instagram: "https://www.instagram.com/reel/DXh4hbjDxLT/",
        instagramEmbed: "https://www.instagram.com/reel/DXh4hbjDxLT/",
        orientation: "vertical"
      },
      {
        title: "Cajas Resistentes",
        description: "Audiovisual project. Views: 11.7K. Likes: 76. Position: Filmmaker & Editor",
        instagram: "https://www.instagram.com/reel/DYVbioAPF0E/",
        instagramEmbed: "https://www.instagram.com/reel/DYVbioAPF0E/",
        orientation: "vertical"
      }
    ]
  },

  "panales-mimos": {
    name: "Pañales Mimos",
    category: "BRANDED CONTENT",
    description: "Selected branded audiovisual content.",
    projects: [
      {
        title: "Feliz Dia De Las Madres",
        description: "Audiovisual project. Views: 3841. Likes: 289. Position: Editor",
        instagram: "https://www.instagram.com/reel/DYJ9xzklLvo/",
        instagramEmbed: "https://www.instagram.com/reel/DYJ9xzklLvo/",
        orientation: "vertical"
      },
      {
        title: "Cuantos Pañales Necesita Tu Bebe",
        description: "Audiovisual project. Views: 8381. Likes: 258. Position: Editor",
        instagram: "https://www.instagram.com/reel/DYVcdLohhAy/",
        instagramEmbed: "https://www.instagram.com/reel/DYVcdLohhAy/",
        orientation: "vertical"
      },
      {
        title: "El Tesoro Al Final Del ArcoIris",
        description: "Audiovisual project. Views: 8381. Likes: 258. Position: Filmmaker",
        instagram: "https://www.instagram.com/reel/DY5gnyiRgW3/",
        instagramEmbed: "https://www.instagram.com/reel/DY5gnyiRgW3/",
        orientation: "vertical"
      }
    ]
  },

  "casa-ronald": {
    name: "Casa Ronald",
    category: "SOCIAL PROJECT",
    description: "Audiovisuals projects created in connection with Casa Ronald.",
    projects: [ 
       {
        title: "La Casa Ronald",
        description: "Audiovisual project. Views: 22.2K. Likes: 404. Position: Filmmaker and Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DQ7p9bSicKf/",
        instagramEmbed: "https://www.instagram.com/reel/DQ7p9bSicKf/",
        orientation: "vertical"
      },
      {
        title: "Bienvenidos a Casa Ronald",
        description: "Audiovisual project. Views: 8531. Likes: 522. Position: Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DQnCcmnCT4o/",
        instagramEmbed: "https://www.instagram.com/reel/DQnCcmnCT4o/",
        orientation: "vertical"
      },
      {
        title: "Visita A La Casa Ronald",
        description: "Audiovisual project. Views: 3540. Likes: 191. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DRLGdpCCYAB/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRLGdpCCYAB/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Madres De La Casa Ronald",
        description: "Audiovisual project. Views: 3504. Likes: 207. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DRX_QiqiSIa/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRX_QiqiSIa/?hl=es",
        orientation: "vertical"
      },
      {
        title: "Campaña Casa Ronald",
        description: "Audiovisual project. Views: 2215. Likes: 95. Position: Filmmaker & Editor",
        video: "",
        instagram: "https://www.instagram.com/reel/DRpJfIfEYl3/?hl=es",
        instagramEmbed: "https://www.instagram.com/reel/DRpJfIfEYl3/?hl=es",
        orientation: "vertical"
      }
    ]
  }

};


/* =========================================================
   BRAND GALLERY — ELEMENTS
   ========================================================= */

const galleryDialog = document.querySelector("#gallery-dialog");
const galleryTitle = document.querySelector("#gallery-title");
const galleryCategory = document.querySelector("#gallery-category");
const galleryDescription = document.querySelector("#gallery-description");
const galleryGrid = document.querySelector("#gallery-grid");


/* =========================================================
   STOP GALLERY VIDEOS
   Removing the iframe stops playback completely.
   ========================================================= */

function stopGalleryVideos() {
  galleryGrid?.querySelectorAll("iframe").forEach(iframe => {
    // YouTube supports the stopVideo command. Instagram is stopped by
    // removing its embedded iframe from the document.
    if (iframe.dataset.player === "youtube") {
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({
            event: "command",
            func: "stopVideo",
            args: []
          }),
          "*"
        );
      } catch (error) {
        // The iframe may already be unavailable.
      }
    }

    iframe.remove();
  });
}


/* =========================================================
   CREATE INDIVIDUAL GALLERY PROJECT
   ========================================================= */

function createGalleryProject(project) {
  const article = document.createElement("article");
  article.className = "gallery-project";

  const media = document.createElement("div");
  media.className = "gallery-project-media";

  // Vertical is the default orientation.
  const orientation =
    project.orientation === "horizontal" ? "horizontal" : "vertical";

  article.dataset.orientation = orientation;
  media.dataset.orientation = orientation;

  const player = createProjectPlayer(project, project.title);

  if (player) {
    media.appendChild(player);
  } else {
    media.textContent = "VIDEO / IMAGE PLACEHOLDER";
  }

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description || "";

  article.append(media, title, description);

  if (project.instagram) {
    const instagramLink = document.createElement("a");

    instagramLink.className = "instagram-link";
    instagramLink.href = project.instagram;
    instagramLink.target = "_blank";
    instagramLink.rel = "noopener noreferrer";
    instagramLink.textContent = "VIEW ON INSTAGRAM ↗";

    article.appendChild(instagramLink);
  }

  return article;
}


/* =========================================================
   OPEN BRAND GALLERY
   One project = full-width layout.
   Multiple projects = existing grid layout.
   ========================================================= */

function openBrandGallery(brandId) {
  const brand = brandGalleries[brandId];

  if (!brand || !galleryDialog || !galleryGrid) return;

  // Stop and remove any previous video players.
  stopGalleryVideos();

  galleryTitle.textContent = brand.name;
  galleryCategory.textContent = brand.category;
  galleryDescription.textContent = brand.description;

  galleryGrid.replaceChildren();

  // Apply a special layout when there is only one project.
  galleryGrid.classList.toggle(
    "single-project",
    brand.projects.length === 1
  );

  if (brand.projects.length) {
    brand.projects.forEach(project => {
      galleryGrid.appendChild(createGalleryProject(project));
    });
  } else {
    const emptyMessage = document.createElement("p");

    emptyMessage.className = "gallery-empty";
    emptyMessage.textContent = "Projects for this client will be added soon.";

    galleryGrid.appendChild(emptyMessage);
  }

  if (!galleryDialog.open) {
    galleryDialog.showModal();
  }
}


/* =========================================================
   BRAND CARDS — CLICK EVENTS
   ========================================================= */

document.querySelectorAll("[data-brand]").forEach(button => {
  button.addEventListener("click", () => {
    openBrandGallery(button.dataset.brand);
  });
});


/* =========================================================
   GALLERY DIALOG — CLOSE BUTTON
   ========================================================= */

document.querySelector(".gallery-close")?.addEventListener("click", () => {
  galleryDialog?.close();
});


/* =========================================================
   GALLERY DIALOG — CLICK OUTSIDE
   ========================================================= */

galleryDialog?.addEventListener("click", event => {
  if (event.target === galleryDialog) {
    galleryDialog.close();
  }
});


/* =========================================================
   GALLERY DIALOG — STOP PLAYBACK ON EVERY CLOSE
   Covers X button, backdrop click and Escape key.
   ========================================================= */

galleryDialog?.addEventListener("close", () => {
  stopGalleryVideos();

  // Clear the gallery so no old player remains in the DOM.
  galleryGrid?.replaceChildren();
  galleryGrid?.classList.remove("single-project");
});
