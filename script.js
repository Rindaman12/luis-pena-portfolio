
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
    "category": "ADVERTISING · SOCIAL MEDIA DYNAMIC",
    "title": "Tigo Holy Week Dynamic",
    "description": "Social-first audiovisual content created for Tigo's Holy Week social media dynamic. The project recorded 580.9K views.",
    "role": "Filmmaker & Video Editor",
    "video": "B3s9Q4wlHuY",
    "instagramEmbed": "",
    "views": 580900,
    "orientation": "vertical"
  },
  "navidad-tigo": {
    "category": "ADVERTISING · SEASONAL CONTENT",
    "title": "Tigo Christmas Dynamic",
    "description": "Seasonal audiovisual content created for Tigo's Christmas communication. The project recorded 441K views.",
    "role": "Video Editor",
    "video": "L9zdsgeC3lo",
    "instagramEmbed": "",
    "views": 441000,
    "orientation": "vertical"
  },
  "gaitas": {
    "category": "DIGITAL CONTENT · SOCIAL MEDIA DYNAMIC",
    "title": "San Ignacio Gaitas Social Media Dynamic",
    "description": "Audiovisual content created for the San Ignacio Gaitas social media dynamic. The project recorded 175K views.",
    "role": "Video Editor",
    "video": "5G8jw9RwEwM",
    "instagramEmbed": "",
    "views": 175000,
    "orientation": "vertical"
  },
  "once-once": {
    "category": "DIGITAL CONTENT · SOCIAL MEDIA DYNAMIC",
    "title": "Once Once San Ignacio Mall Social Media Dynamic",
    "description": "Promotional video content created for a social media dynamic at San Ignacio Shopping Mall. The project recorded 144K views.",
    "role": "Video Editor",
    "video": "JnoCjuDzI2Q",
    "instagramEmbed": "",
    "views": 144000,
    "orientation": "vertical"
  },
  "cake-temptation": {
    "category": "COMMERCIAL CONTENT",
    "title": "Cake Temptation",
    "description": "Commercial video content created for a seasonal product promotion. The project recorded 87.2K views.",
    "role": "Video Editor",
    "video": "",
    "instagramEmbed": "https://www.instagram.com/reel/DTd_haxjqG7/",
    "views": 87200,
    "orientation": "vertical"
  },
  "panque": {
    "category": "COMMERCIAL CONTENT",
    "title": "Panque Temptation",
    "description": "Commercial audiovisual content developed for brand communication. The project recorded 86.4K views.",
    "role": "Video Editor",
    "video": "3dccTrIYEg8",
    "instagramEmbed": "",
    "views": 86400,
    "orientation": "vertical"
  },
  "share-the-link": {
    "category": "DIGITAL CONTENT · SOCIAL MEDIA",
    "title": "Share the Link",
    "description": "Social media video content created for Gsocials. The project recorded 39.5K views.",
    "role": "Video Editor",
    "video": "",
    "instagramEmbed": "https://www.instagram.com/reel/DRAzteKj2TZ/",
    "views": 39500,
    "orientation": "vertical"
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
  "cake-temptation": "https://www.instagram.com/reel/DTd_haxjqG7/",
  "panque": "https://youtube.com/watch?v=3dccTrIYEg8",
  "share-the-link": "https://www.instagram.com/reel/DRAzteKj2TZ/"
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
    "name": "Arcos Dorados",
    "category": "BRAND / COMMERCIAL",
    "description": "Selected audiovisual projects created for Arcos Dorados.",
    "projects": [
      {
        "title": "Open House Ping Pong",
        "description": "3,816 views · 215 likes · Filmmaker & Video Editor.",
        "video": "A4BjIBzjLsY",
        "instagram": "https://www.instagram.com/cooltura_ve/reel/DPcXt2OCfN4/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 3816,
        "likes": 215,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Cooltura: Emotional Connection",
        "description": "3,605 views · 173 likes · Video Editor.",
        "video": "sZh34seZdJc",
        "instagram": "https://www.instagram.com/cooltura_ve/reel/DNrKQuu0LZt/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 3605,
        "likes": 173,
        "role": "Video Editor"
      },
      {
        "title": "Arcos Dorados Impostor Challenge",
        "description": "2,764 views · 74 likes · Video Editor.",
        "video": "ZnnoOAow9cY",
        "instagram": "https://www.instagram.com/reel/DXDPjPWkUbg/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 2764,
        "likes": 74,
        "role": "Video Editor"
      },
      {
        "title": "2026 Tips",
        "description": "2,523 views · 88 likes · Filmmaker & Video Editor.",
        "video": "so7Tf9u1n1s",
        "instagram": "https://www.instagram.com/cooltura_ve/reel/DTv6c-NCbY5/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 2523,
        "likes": 88,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Youth Day",
        "description": "2,274 views · 125 likes · Filmmaker & Video Editor.",
        "video": "uS4_jy2dTAY",
        "instagram": "https://www.instagram.com/reels/DUqkb72Efk9/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 2274,
        "likes": 125,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "MCampus Community",
        "description": "2,103 views · 74 likes · Video Editor.",
        "video": "4p87DtpqC8Q",
        "instagram": "https://www.instagram.com/cooltura_ve/reel/DUg6bUoCdc8/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 2103,
        "likes": 74,
        "role": "Video Editor"
      }
    ]
  },
  "tigo": {
    "name": "Tigo",
    "category": "DIGITAL CAMPAIGNS",
    "description": "Commercial and social media content created for Tigo.",
    "projects": [
      {
        "title": "Tigo Holy Week Dynamic",
        "description": "580.9K views · 8,901 likes · Filmmaker & Video Editor.",
        "video": "B3s9Q4wlHuY",
        "instagram": "https://www.tiktok.com/@tigovenezuela/video/7625031598743883029",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 580900,
        "likes": 8901,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Tigo Christmas Dynamic",
        "description": "441K views · 61 likes · Video Editor.",
        "video": "L9zdsgeC3lo",
        "instagram": "https://www.instagram.com/reel/DSpufETERTy/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 441000,
        "likes": 61,
        "role": "Video Editor"
      }
    ]
  },
  "once-once": {
    "name": "Once Once",
    "category": "BRAND / COMMERCIAL",
    "description": "Selected commercial and social media projects created for Once Once.",
    "projects": [
      {
        "title": "San Ignacio Gaitas Dynamic",
        "description": "175K views · 5,525 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DRajMoNDvB7/",
        "instagramEmbed": "https://www.instagram.com/reel/DRajMoNDvB7/",
        "orientation": "vertical",
        "views": 175000,
        "likes": 5525,
        "role": "Video Editor"
      },
      {
        "title": "Once Once San Ignacio Mall Dynamic",
        "description": "144K views · 7,853 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DTYvazAjvPN/",
        "instagramEmbed": "https://www.instagram.com/reel/DTYvazAjvPN/",
        "orientation": "vertical",
        "views": 144000,
        "likes": 7853,
        "role": "Video Editor"
      },
      {
        "title": "Cake Temptation",
        "description": "87.2K views · 4,616 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DTd_haxjqG7/?hl=es",
        "orientation": "vertical",
        "views": 87200,
        "likes": 4616,
        "role": "Video Editor"
      },
      {
        "title": "Marielitas Christmas Campaign",
        "description": "38.7K views · 1,546 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DSpvEPUjYrm/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DSpvEPUjYrm/?hl=es",
        "orientation": "vertical",
        "views": 38700,
        "likes": 1546,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "SpongeBob Collaboration Dynamic",
        "description": "35.9K views · 634 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DS07TsDjapB/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DS07TsDjapB/?hl=es",
        "orientation": "vertical",
        "views": 35900,
        "likes": 634,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "SpongeBob Collaboration",
        "description": "32.7K views · 444 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DSnzIwiksZr/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DSnzIwiksZr/?hl=es",
        "orientation": "vertical",
        "views": 32700,
        "likes": 444,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "SpongeBob Movie Theaters Recap",
        "description": "24.7K views · 463 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DT_ZllBDuEj/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DT_ZllBDuEj/?hl=es",
        "orientation": "vertical",
        "views": 24700,
        "likes": 463,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "La Guaira Beach Dynamic 3",
        "description": "24.7K views · 729 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DWHW8QTDtvZ/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DWHW8QTDtvZ/?hl=es",
        "orientation": "vertical",
        "views": 24700,
        "likes": 729,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Plan B Dynamic",
        "description": "17.3K views · 351 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DXSe71Xjohz/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DXSe71Xjohz/?hl=es",
        "orientation": "vertical",
        "views": 17300,
        "likes": 351,
        "role": "Video Editor"
      },
      {
        "title": "Kurios Competition Dynamic",
        "description": "15.8K views · 305 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DWUslwtjvhh/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DWUslwtjvhh/?hl=es",
        "orientation": "vertical",
        "views": 15800,
        "likes": 305,
        "role": "Video Editor"
      },
      {
        "title": "Marielitas Temptation",
        "description": "15.4K views · 345 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DT1IWLBkmEq/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DT1IWLBkmEq/?hl=es",
        "orientation": "vertical",
        "views": 15400,
        "likes": 345,
        "role": "Video Editor"
      },
      {
        "title": "Cake Temptation 1",
        "description": "14.1K views · 311 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DPKjVwvjOb2/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DPKjVwvjOb2/?hl=es",
        "orientation": "vertical",
        "views": 14100,
        "likes": 311,
        "role": "Video Editor"
      },
      {
        "title": "La Guaira Beach Dynamic 4",
        "description": "12.2K views · 381 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DWxBOCqDh1T/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DWxBOCqDh1T/?hl=es",
        "orientation": "vertical",
        "views": 12200,
        "likes": 381,
        "role": "Video Editor"
      },
      {
        "title": "Panettone Temptation 2",
        "description": "10.5K views · 300 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DQxmu5BDAmE/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DQxmu5BDAmE/?hl=es",
        "orientation": "vertical",
        "views": 10500,
        "likes": 300,
        "role": "Video Editor"
      },
      {
        "title": "Marielitas Christmas Temptation",
        "description": "7,234 views · 124 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DSdnFwkDhUw/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DSdnFwkDhUw/?hl=es",
        "orientation": "vertical",
        "views": 7234,
        "likes": 124,
        "role": "Video Editor"
      },
      {
        "title": "La Guaira Beach Dynamic",
        "description": "5,533 views · 120 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DU_umsDDlNw/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DU_umsDDlNw/?hl=es",
        "orientation": "vertical",
        "views": 5533,
        "likes": 120,
        "role": "Video Editor"
      },
      {
        "title": "La Guaira Beach Dynamic 2",
        "description": "5,201 views · 118 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DVPMA7ujo5_/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DVPMA7ujo5_/?hl=es",
        "orientation": "vertical",
        "views": 5201,
        "likes": 118,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "San Ignacio Recap",
        "description": "2,569 views · 104 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DUs19Jsjj5A/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DUs19Jsjj5A/?hl=es",
        "orientation": "vertical",
        "views": 2569,
        "likes": 104,
        "role": "Filmmaker & Video Editor"
      }
    ]
  },
  "toyota": {
    "name": "Toyota",
    "category": "COMMERCIAL / BRAND",
    "description": "Selected audiovisual work created for Toyota.",
    "projects": []
  },
  "gsocials": {
    "name": "Gsocials",
    "category": "DIGITAL CONTENT",
    "description": "Audiovisual content created for digital communication and social media.",
    "projects": [
      {
        "title": "Share the Link",
        "description": "39.5K views · 160 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DRAzteKj2TZ/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DRAzteKj2TZ/?hl=es",
        "orientation": "vertical",
        "views": 39500,
        "likes": 160,
        "role": "Video Editor"
      },
      {
        "title": "Hot Dogs",
        "description": "3,788 views · 165 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DRLK8zEDw0c/",
        "instagramEmbed": "https://www.instagram.com/reel/DRLK8zEDw0c/",
        "orientation": "vertical",
        "views": 3788,
        "likes": 165,
        "role": "Video Editor"
      },
      {
        "title": "Batman Gsocials",
        "description": "3,675 views · 181 likes · Video Editor.",
        "instagram": "https://www.instagram.com/reel/DO1HpCnEQWn/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DO1HpCnEQWn/?hl=es",
        "orientation": "vertical",
        "views": 3675,
        "likes": 181,
        "role": "Video Editor"
      },
      {
        "title": "Willie Mays 2",
        "description": "2,668 views · 97 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DRVaFK6j2qs/",
        "instagramEmbed": "https://www.instagram.com/reel/DRVaFK6j2qs/",
        "orientation": "vertical",
        "views": 2668,
        "likes": 97,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Willie Mays",
        "description": "2,616 views · 122 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DNRWVGUPv4s/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DNRWVGUPv4s/?hl=es",
        "orientation": "vertical",
        "views": 2616,
        "likes": 122,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Gamer's Day",
        "description": "2,441 views · 93 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DN9JIzhj7-L/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DN9JIzhj7-L/?hl=es",
        "orientation": "vertical",
        "views": 2441,
        "likes": 93,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Willie Mays Promotion",
        "description": "1,929 views · 110 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DNohe1sPQpa/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DNohe1sPQpa/?hl=es",
        "orientation": "vertical",
        "views": 1929,
        "likes": 110,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "No More Excuses",
        "description": "1,633 views · 62 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DPr4riTD-Oi/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DPr4riTD-Oi/?hl=es",
        "orientation": "vertical",
        "views": 1633,
        "likes": 62,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "This Is How You Solve It",
        "description": "1,586 views · 67 likes · Filmmaker & Video Editor.",
        "instagram": "https://www.instagram.com/reel/DRsmma5D80y/",
        "instagramEmbed": "https://www.instagram.com/reel/DRsmma5D80y/",
        "orientation": "vertical",
        "views": 1586,
        "likes": 67,
        "role": "Filmmaker & Video Editor"
      }
    ]
  },
  "gohner": {
    "name": "Gohner Venezuela",
    "category": "BRANDED CONTENT",
    "description": "Selected branded audiovisual content created for Gohner Venezuela.",
    "projects": [
      {
        "title": "Project 01",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 02",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 03",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      }
    ]
  },
  "borifor": {
    "name": "Borifor",
    "category": "BRANDED CONTENT",
    "description": "A selection of twelve audiovisual projects created for Borifor.",
    "projects": [
      {
        "title": "Project 01",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 02",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 03",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 04",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 05",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 06",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 07",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 08",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 09",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 10",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 11",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 12",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      }
    ]
  },
  "procarton": {
    "name": "Procarton",
    "category": "COMMERCIAL CONTENT",
    "description": "Selected commercial audiovisual content created for Procarton.",
    "projects": [
      {
        "title": "Do You Know How a Cardboard Box Is Made?",
        "description": "2,930 views · 61 likes · Video Editor.",
        "video": "nt95LjF7Yng",
        "instagram": "https://www.instagram.com/procartonvzla/reel/DSLhK94khe_/",
        "instagramEmbed": "",
        "orientation": "vertical",
        "views": 2930,
        "likes": 61,
        "role": "Video Editor"
      }
    ]
  },
  "panales-mimos": {
    "name": "Pañales Mimos",
    "category": "BRANDED CONTENT",
    "description": "Selected branded audiovisual content created for Pañales Mimos.",
    "projects": [
      {
        "title": "Project 01",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 02",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "Project 03",
        "description": "Video project. Visual assets and project details will be added.",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "vertical"
      }
    ]
  },
  "casa-ronald": {
    "name": "Casa Ronald",
    "category": "SOCIAL IMPACT PROJECT",
    "description": "Audiovisual projects created in collaboration with Casa Ronald.",
    "projects": [
      {
        "title": "The Ronald House",
        "description": "22.2K views · 404 likes · Filmmaker & Video Editor.",
        "video": "",
        "instagram": "https://www.instagram.com/reel/DQ7p9bSicKf/",
        "instagramEmbed": "https://www.instagram.com/reel/DQ7p9bSicKf/",
        "orientation": "vertical",
        "views": 22200,
        "likes": 404,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Welcome to Casa Ronald",
        "description": "8,531 views · 522 likes · Video Editor.",
        "video": "",
        "instagram": "https://www.instagram.com/reel/DQnCcmnCT4o/",
        "instagramEmbed": "https://www.instagram.com/reel/DQnCcmnCT4o/",
        "orientation": "vertical",
        "views": 8531,
        "likes": 522,
        "role": "Video Editor"
      },
      {
        "title": "A Visit to Casa Ronald",
        "description": "3,540 views · 191 likes · Filmmaker & Video Editor.",
        "video": "",
        "instagram": "https://www.instagram.com/reel/DRLGdpCCYAB/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DRLGdpCCYAB/?hl=es",
        "orientation": "vertical",
        "views": 3540,
        "likes": 191,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Mothers at Casa Ronald",
        "description": "3,504 views · 207 likes · Filmmaker & Video Editor.",
        "video": "",
        "instagram": "https://www.instagram.com/reel/DRX_QiqiSIa/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DRX_QiqiSIa/?hl=es",
        "orientation": "vertical",
        "views": 3504,
        "likes": 207,
        "role": "Filmmaker & Video Editor"
      },
      {
        "title": "Casa Ronald Campaign",
        "description": "2,215 views · 95 likes · Filmmaker & Video Editor.",
        "video": "",
        "instagram": "https://www.instagram.com/reel/DRpJfIfEYl3/?hl=es",
        "instagramEmbed": "https://www.instagram.com/reel/DRpJfIfEYl3/?hl=es",
        "orientation": "vertical",
        "views": 2215,
        "likes": 95,
        "role": "Filmmaker & Video Editor"
      }
    ]
  },
  "independent-projects": {
    "name": "Independent Projects",
    "category": "NARRATIVE / CINEMA & THEATRE",
    "description": "Selected narrative and stage productions, including independent film and school theatre work.",
    "projects": [
      {
        "title": "2100 — The Pygmalion Effect",
        "description": "A dystopian vertical series developed as an audiovisual narrative project, with a related theatrical stage production. Role: Director of Photography, video editor and screenwriter for the series; assistant theatre director for the stage production.",
        "video": "tXLO0AafVKA",
        "instagram": "https://www.instagram.com/p/DencoxjxC6s/",
        "instagramEmbed": "",
        "orientation": "vertical"
      },
      {
        "title": "T-Jireh School",
        "description": "A cinema-theatre production for T-Jireh School in Caracas, combining stage performance with a cinematographic visual approach. Role: Camera operator and Director of Photography.",
        "video": "Vk9UXniGd88",
        "instagram": "",
        "instagramEmbed": "",
        "orientation": "horizontal"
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
    instagramLink.textContent = "VIEW ORIGINAL POST ↗";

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
    const sortedProjects = [...brand.projects].sort(
      (a, b) => (b.views ?? -1) - (a.views ?? -1)
    );

    sortedProjects.forEach(project => {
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
