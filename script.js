const projects = [
  {
    id: "AS-001",
    title: "",
    category: "",
    description: "",
    longDescription: "",
    technologies: [],
    features: [],
    image: "",
    screenshots: [],
    role: "",
    challenges: "",
    outcome: "",
    demo: "",
    source: "",
    status: "Completed",
    year: "2026"
  }
];

/* Styles of all projects */

(function injectArchiveStyles() {
  if (document.getElementById("astrava-archive-styles")) return;

  const style = document.createElement("style");
  style.id = "astrava-archive-styles";

  style.textContent = `
        .archive-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            margin-bottom: 18px;
        }

        .archive-counter {
            color: var(--muted, #8b9bb0);
            font: 10px var(--mono, monospace);
        }

        .archive-controls {
            display: flex;
            gap: 8px;
        }

        .archive-arrow {
            width: 42px;
            height: 42px;
            color: var(--blue, #58a6ff);
            background: var(--panel, #101a29);
            border: 1px solid var(--border, #24364c);
            cursor: pointer;
            transition: .2s ease;
        }

        .archive-arrow:hover:not(:disabled) {
            background: #58a6ff18;
            border-color: var(--blue, #58a6ff);
        }

        .archive-arrow:disabled {
            opacity: .3;
            cursor: not-allowed;
        }

        .archive-carousel {
            display: grid;
            grid-auto-columns: minmax(260px, 340px);
            grid-auto-flow: column;
            gap: 16px;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 4px 3px 18px;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: thin;
            scrollbar-color: #426b93 #0b1320;
            overscroll-behavior-inline: contain;
        }

        .archive-card {
            display: flex;
            flex-direction: column;
            min-width: 0;
            min-height: 355px;
            padding: 20px;
            color: var(--text, #e2eaf4);
            text-align: left;
            background:
                linear-gradient(145deg, #122033, #0b121e 75%);
            border: 1px solid var(--border, #24364c);
            cursor: pointer;
            scroll-snap-align: start;
            transition: border-color .2s, transform .2s, box-shadow .2s;
        }

        .archive-card:hover,
        .archive-card:focus-visible {
            transform: translateY(-3px);
            border-color: var(--blue, #58a6ff);
            box-shadow: 0 12px 35px #0003;
            outline: none;
        }

        .archive-card-top,
        .archive-card-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            flex-wrap: wrap;
        }

        .archive-file-id,
        .archive-status,
        .archive-category,
        .archive-year {
            font: 9px var(--mono, monospace);
            letter-spacing: .06em;
        }

        .archive-file-id {
            color: var(--blue, #58a6ff);
        }

        .archive-status {
            color: var(--green, #65d6a3);
        }

        .archive-preview {
            display: grid;
            place-items: center;
            height: 150px;
            margin: 18px 0;
            overflow: hidden;
            color: #58a6ff99;
            background:
                radial-gradient(ellipse at center, #18365a88, transparent 70%),
                #080f1a;
            border: 1px solid var(--border, #24364c);
            font: 28px var(--mono, monospace);
        }

        .archive-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .archive-card h3 {
            margin-bottom: 8px;
            font-size: 19px;
            line-height: 1.35;
            overflow-wrap: anywhere;
        }

        .archive-card-description {
            display: -webkit-box;
            overflow: hidden;
            margin-bottom: 16px;
            color: var(--muted, #8b9bb0);
            font-size: 12px;
            line-height: 1.8;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
        }

        .archive-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: auto;
            margin-bottom: 18px;
        }

        .archive-tag {
            padding: 4px 7px;
            color: var(--blue-light, #a5d0ff);
            background: #58a6ff0c;
            border: 1px solid #58a6ff35;
            font: 9px var(--mono, monospace);
        }

        .archive-card-bottom {
            padding-top: 12px;
            border-top: 1px solid var(--border, #24364c);
        }

        .archive-category,
        .archive-year {
            color: var(--muted, #8b9bb0);
        }

        .archive-open-label {
            color: var(--blue, #58a6ff);
            font: 10px var(--mono, monospace);
        }

        .archive-empty {
            padding: 30px;
            color: var(--muted, #8b9bb0);
            border: 1px dashed var(--border, #24364c);
            font: 11px var(--mono, monospace);
        }

        .archive-modal {
            position: fixed;
            inset: 0;
            z-index: 1000;
            display: none;
            place-items: center;
            padding: 20px;
            background: #02060ddf;
            backdrop-filter: blur(9px);
        }

        .archive-modal.is-open {
            display: grid;
        }

        .archive-dialog {
            position: relative;
            width: min(760px, 100%);
            max-height: min(85vh, 850px);
            overflow-y: auto;
            padding: clamp(20px, 4vw, 36px);
            color: var(--text, #e2eaf4);
            background: #0b1320;
            border: 1px solid #426b93;
            box-shadow: 0 25px 100px #0009;
        }

        .archive-dialog:focus {
            outline: none;
        }

        .archive-modal-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 24px;
            padding-bottom: 14px;
            border-bottom: 1px solid var(--border, #24364c);
        }

        .archive-modal-label {
            color: var(--blue, #58a6ff);
            font: 10px var(--mono, monospace);
            letter-spacing: .08em;
        }

        .archive-close {
            width: 38px;
            height: 38px;
            flex: 0 0 auto;
            color: var(--text, #e2eaf4);
            background: transparent;
            border: 1px solid var(--border, #24364c);
            cursor: pointer;
        }

        .archive-close:hover {
            color: var(--blue, #58a6ff);
            border-color: var(--blue, #58a6ff);
        }

        .archive-dialog h2 {
            margin-bottom: 12px;
            font-size: clamp(26px, 5vw, 38px);
            line-height: 1.2;
            overflow-wrap: anywhere;
        }

        .archive-modal-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 9px 16px;
            margin-bottom: 24px;
            color: var(--green, #65d6a3);
            font: 10px var(--mono, monospace);
        }

        .archive-detail-image {
            margin: 20px 0;
        }

        .archive-detail-image img {
            display: block;
            width: 100%;
            max-height: 380px;
            object-fit: contain;
            background: #070c14;
            border: 1px solid var(--border, #24364c);
        }

        .archive-detail-image figcaption {
            margin-top: 7px;
            color: var(--muted, #8b9bb0);
            font: 9px var(--mono, monospace);
        }

        .archive-detail-section {
            margin-top: 25px;
        }

        .archive-detail-section h3 {
            margin-bottom: 10px;
            color: var(--blue, #58a6ff);
            font: 11px var(--mono, monospace);
            letter-spacing: .08em;
            text-transform: uppercase;
        }

        .archive-detail-section p {
            color: var(--muted, #8b9bb0);
            font-size: 13px;
            line-height: 1.9;
            white-space: pre-line;
            overflow-wrap: anywhere;
        }

        .archive-feature-list {
            display: grid;
            gap: 9px;
            padding-left: 20px;
            color: var(--muted, #8b9bb0);
            font-size: 12px;
        }

        .archive-feature-list li::marker {
            color: var(--blue, #58a6ff);
        }

        .archive-modal-links {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 28px;
            padding-top: 20px;
            border-top: 1px solid var(--border, #24364c);
        }

        .archive-modal-links a {
            display: inline-flex;
            padding: 10px 13px;
            color: var(--blue-light, #a5d0ff);
            border: 1px solid var(--border, #24364c);
            font-size: 11px;
        }

        .archive-modal-links a:hover {
            border-color: var(--blue, #58a6ff);
            background: #58a6ff0c;
        }

        body.archive-modal-open {
            overflow: hidden;
        }

        @media (max-width: 600px) {
            .archive-carousel {
                grid-auto-columns: minmax(0, 88%);
            }

            .archive-card {
                min-height: 340px;
            }

            .archive-modal {
                padding: 10px;
            }

            .archive-dialog {
                max-height: 92vh;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .archive-carousel {
                scroll-behavior: auto;
            }

            .archive-card {
                transition: none;
            }
        }
    `;

  document.head.appendChild(style);
})();

const projectGrid = document.getElementById("project-grid");
const filterContainer = document.getElementById("project-filters");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const currentYear = document.getElementById("current-year");

let activeFilter = "all";
let lastFocusedElement = null;


const archiveModal = document.createElement("div");
archiveModal.className = "archive-modal";
archiveModal.id = "archive-modal";
archiveModal.setAttribute("aria-hidden", "true");

archiveModal.innerHTML = `
    <section
        class="archive-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-detail-title"
        tabindex="-1"
    >
        <div class="archive-modal-top">
            <span class="archive-modal-label">ASTRAVA // PROJECT DOSSIER</span>
            <button class="archive-close" type="button" aria-label="Close project details">✕</button>
        </div>
        <div id="archive-detail-content"></div>
    </section>
`;

document.body.appendChild(archiveModal);

const archiveDialog = archiveModal.querySelector(".archive-dialog");
const archiveDetailContent = document.getElementById("archive-detail-content");
const archiveCloseButton = archiveModal.querySelector(".archive-close");

/* Helpers */
function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

function appendSection(parent, heading, content) {
  const section = createElement("section", "archive-detail-section");

  section.appendChild(createElement("h3", "", heading));

  if (typeof content === "string") {
    section.appendChild(createElement("p", "", content));
  } else if (content) {
    section.appendChild(content);
  }

  parent.appendChild(section);
  return section;
}

/* Create card */

function createProjectCard(project, index) {
  const card = createElement("button", "archive-card");
  card.type = "button";
  card.setAttribute("aria-haspopup", "dialog");
  card.setAttribute("aria-label", `Open project details: ${project.title}`);

  const top = createElement("div", "archive-card-top");
  top.append(
    createElement("span", "archive-file-id", `FILE // ${project.id || `AS-${String(index + 1).padStart(3, "0")}`}`),
    createElement("span", "archive-status", project.status || "RECOVERED")
  );

  const preview = createElement("div", "archive-preview");

  if (project.image) {
    const image = createElement("img");
    image.src = project.image;
    image.alt = `${project.title} preview`;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      image.remove();
      preview.textContent = "</>";
    }, { once: true });

    preview.appendChild(image);
  } else {
    preview.textContent = "</>";
    preview.setAttribute("aria-hidden", "true");
  }

  const title = createElement("h3", "", project.title);
  const description = createElement(
    "p",
    "archive-card-description",
    project.description || "No description has been added to this record."
  );

  const tags = createElement("div", "archive-tags");

  (project.technologies || []).forEach((technology) => {
    tags.appendChild(createElement("span", "archive-tag", technology));
  });

  const bottom = createElement("div", "archive-card-bottom");
  bottom.append(
    createElement("span", "archive-category", project.category || "Uncategorized"),
    createElement("span", "archive-year", project.year || "Undated"),
    createElement("span", "archive-open-label", "OPEN FILE ↗")
  );

  card.append(top, preview, title, description, tags, bottom);
  card.addEventListener("click", () => openProjectDetails(project, card));

  return card;
}

/* Render Carousel */

function renderProjects(filter = activeFilter) {
  if (!projectGrid) return;

  activeFilter = filter;
  projectGrid.replaceChildren();

  const toolbar = createElement("div", "archive-toolbar");
  const counter = createElement("span", "archive-counter");
  const controls = createElement("div", "archive-controls");

  const previousButton = createElement("button", "archive-arrow", "←");
  previousButton.type = "button";
  previousButton.setAttribute("aria-label", "Previous projects");

  const nextButton = createElement("button", "archive-arrow", "→");
  nextButton.type = "button";
  nextButton.setAttribute("aria-label", "Next projects");

  controls.append(previousButton, nextButton);
  toolbar.append(counter, controls);

  const carousel = createElement("div", "archive-carousel");
  carousel.id = "archive-carousel";
  carousel.setAttribute("aria-label", "Project archive carousel");
  carousel.tabIndex = 0;

  const selectedCategory = String(filter || "all")
    .trim()
    .toLowerCase();

  const filtered = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => {
      if (selectedCategory === "all") return true;

      const category = String(project.category || "")
        .trim()
        .toLowerCase();

      return category === selectedCategory;
    });

  counter.textContent = `${String(filtered.length).padStart(2, "0")} RECORD${filtered.length === 1 ? "" : "S"} FOUND`;

  if (filtered.length === 0) {
    const empty = createElement(
      "div",
      "archive-empty",
      "NO RECORDS FOUND // Try another classification."
    );
    projectGrid.append(toolbar, empty);
    return;
  }

  filtered.forEach(({ project, index }) => {
    carousel.appendChild(createProjectCard(project, index));
  });

  function updateControls() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    previousButton.disabled = carousel.scrollLeft <= 2;
    nextButton.disabled = carousel.scrollLeft >= maxScroll - 2;
  }

  function scrollCarousel(direction) {
    const card = carousel.querySelector(".archive-card");
    if (!card) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 16;
    carousel.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    });
  }

  previousButton.addEventListener("click", () => scrollCarousel(-1));
  nextButton.addEventListener("click", () => scrollCarousel(1));
  carousel.addEventListener("scroll", updateControls, { passive: true });

  projectGrid.append(toolbar, carousel);

  requestAnimationFrame(updateControls);
  window.addEventListener("resize", updateControls, { passive: true });
}

/* Project Details */

function openProjectDetails(project, trigger) {
  lastFocusedElement = trigger;
  archiveDetailContent.replaceChildren();

  const title = createElement("h2", "", project.title);
  title.id = "archive-detail-title";
  archiveDetailContent.appendChild(title);

  const meta = createElement("div", "archive-modal-meta");
  meta.append(
    createElement("span", "", `FILE: ${project.id || "UNASSIGNED"}`),
    createElement("span", "", `STATUS: ${project.status || "RECOVERED"}`),
    createElement("span", "", `CATEGORY: ${project.category || "Uncategorized"}`),
    createElement("span", "", `YEAR: ${project.year || "Undated"}`)
  );
  archiveDetailContent.appendChild(meta);

  // Build the image gallery from the thumbnail and extra screenshots.
  const galleryImages = [
    project.image,
    ...(Array.isArray(project.screenshots) ? project.screenshots : [])
  ].filter(Boolean);

  if (galleryImages.length) {
    let currentImage = 0;

    const gallery = createElement("section", "archive-gallery");
    gallery.setAttribute("aria-label", `${project.title} image gallery`);

    const mainImage = createElement("img", "archive-gallery-image");
    mainImage.alt = `${project.title} image 1 of ${galleryImages.length}`;
    mainImage.loading = "eager";

    const caption = createElement("p", "archive-gallery-caption");

    const controls = createElement("div", "archive-gallery-controls");
    const previous = createElement("button", "archive-gallery-arrow", "←");
    const next = createElement("button", "archive-gallery-arrow", "→");
    const counter = createElement("span", "archive-gallery-counter");

    previous.type = "button";
    next.type = "button";
    previous.setAttribute("aria-label", "Previous screenshot");
    next.setAttribute("aria-label", "Next screenshot");

    const thumbnails = createElement("div", "archive-gallery-thumbnails");
    thumbnails.setAttribute("aria-label", "Choose a screenshot");

    const thumbnailButtons = galleryImages.map((src, index) => {
      const button = createElement("button", "archive-gallery-thumb");
      button.type = "button";
      button.setAttribute("aria-label", `Show image ${index + 1}`);
      button.setAttribute("aria-pressed", "false");

      const image = createElement("img");
      image.src = src;
      image.alt = "";
      image.loading = "lazy";

      button.appendChild(image);
      button.addEventListener("click", () => showImage(index));
      thumbnails.appendChild(button);

      return button;
    });

    function showImage(index) {
      currentImage = (index + galleryImages.length) % galleryImages.length;

      mainImage.src = galleryImages[currentImage];
      mainImage.alt =
        `${project.title} image ${currentImage + 1} of ${galleryImages.length}`;

      caption.textContent = currentImage === 0 && project.image
        ? "PRIMARY PROJECT IMAGE"
        : `SCREENSHOT // ${String(currentImage + 1).padStart(2, "0")}`;

      counter.textContent = `${currentImage + 1} / ${galleryImages.length}`;

      thumbnailButtons.forEach((button, buttonIndex) => {
        const active = buttonIndex === currentImage;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      previous.disabled = galleryImages.length < 2;
      next.disabled = galleryImages.length < 2;
    }

    previous.addEventListener("click", () => showImage(currentImage - 1));
    next.addEventListener("click", () => showImage(currentImage + 1));

    // Clicking the large image advances to the next screenshot.
    mainImage.tabIndex = 0;
    mainImage.setAttribute("role", "button");
    mainImage.setAttribute("aria-label", "Show next screenshot");
    mainImage.addEventListener("click", () => showImage(currentImage + 1));
    mainImage.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showImage(currentImage + 1);
      }
    });

    controls.append(previous, counter, next);
    gallery.append(mainImage, caption, controls, thumbnails);
    archiveDetailContent.appendChild(gallery);

    mainImage.addEventListener("error", () => {
      mainImage.alt = "Image unavailable";
      caption.textContent = "IMAGE UNAVAILABLE // CHECK FILE PATH";
    });

    showImage(0);
  }

  appendSection(
    archiveDetailContent,
    "Mission Brief",
    project.description || "No project description has been recorded."
  );

  if (project.longDescription) {
    appendSection(archiveDetailContent, "Project Background", project.longDescription);
  }

  if (Array.isArray(project.features) && project.features.length) {
    const list = createElement("ul", "archive-feature-list");
    project.features.forEach((feature) => {
      list.appendChild(createElement("li", "", feature));
    });
    appendSection(archiveDetailContent, "Key Features", list);
  }

  if (Array.isArray(project.technologies) && project.technologies.length) {
    appendSection(
      archiveDetailContent,
      "Technology Stack",
      project.technologies.join(" · ")
    );
  }

  if (project.role) {
    appendSection(archiveDetailContent, "My Role", project.role);
  }

  if (project.challenges) {
    appendSection(archiveDetailContent, "Challenges & Solutions", project.challenges);
  }

  if (project.outcome) {
    appendSection(archiveDetailContent, "Outcome", project.outcome);
  }

  const links = createElement("div", "archive-modal-links");

  if (project.demo) {
    links.appendChild(createExternalLink("↗ OPEN LIVE DEMO", project.demo));
  }

  if (project.source) {
    links.appendChild(createExternalLink("⌘ VIEW SOURCE CODE", project.source));
  }

  if (links.children.length) {
    archiveDetailContent.appendChild(links);
  }

  archiveModal.classList.add("is-open");
  archiveModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("archive-modal-open");
  archiveCloseButton.focus();
}

function createExternalLink(label, url) {
  const link = createElement("a", "", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function closeProjectDetails() {
  archiveModal.classList.remove("is-open");
  archiveModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("archive-modal-open");

  if (lastFocusedElement && document.contains(lastFocusedElement)) {
    lastFocusedElement.focus();
  }
}

archiveCloseButton.addEventListener("click", closeProjectDetails);

archiveModal.addEventListener("click", (event) => {
  if (event.target === archiveModal) {
    closeProjectDetails();
  }
});

document.addEventListener("keydown", (event) => {
  if (!archiveModal.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeProjectDetails();
    return;
  }

  // Keep keyboard focus inside the modal while it is open.
  if (event.key === "Tab") {
    const focusable = archiveModal.querySelectorAll(
      'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

/* Category Filters */

if (filterContainer) {
  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    filterContainer.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderProjects(button.dataset.filter);
  });

  filterContainer.querySelectorAll(".filter-button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("active"))
    );
  });
}

/* Mobile Navigation */

function closeNavigation() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) closeNavigation();
  });
}

/* Footer + Initialization */

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

renderProjects();
