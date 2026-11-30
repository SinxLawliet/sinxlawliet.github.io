(() => {
  const projects = [
    {
      id: "FILE-005",
      title: "PathoraAI",
      category: "WEB",
      description: "A progressive web application that classifies skin cancer images as benign or malignant.",
      longDescription:
        "A skin cancer classification application built with React. Its AI model was trained using YOLO and Roboflow to classify images as benign or malignant.",
      technologies: ["React", "YOLO", "Roboflow"],
      features: [
        "Skin cancer image classification",
        "Benign or malignant predictions",
        "AI model training with YOLO and Roboflow"
      ],
      image: "assets/PathoraAI/login.png",
      screenshots: [],
      demo: "",
      status: "Completed",
      year: "2025",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-001",
      title: "Document Tracker System",
      category: "WEB",
      description: "A system that helps departments within a school send and track documents.",
      longDescription: "Designed to support document handoffs across departments. It helps teams send and receive shared documents as they move through the organization.",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Document submission between departments",
        "Document status tracking",
        "Centralized document records"
      ],
      image: "assets/Document Tracker/Document 1.png",
      screenshots: [],
      demo: "",
      status: "Completed",
      year: "2023",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-003",
      title: "Inventory Management System",
      category: "Application",
      description: "A school equipment tracker for monitoring items borrowed by students.",
      longDescription: "Built to help a school keep track of equipment students borrow. It provides an organized way to monitor borrowed items and their loan records.",
      technologies: ["Java"],
      features: [
        "Equipment inventory records",
        "Student borrowing records",
        "Borrowing status monitoring"
      ],
      image: "assets/Inventory Management System/login.png",
      screenshots: ["assets/Inventory Management System/borrowing.png", "assets/Inventory Management System/equipment.png", "assets/Inventory Management System/requests.png", "assets/Inventory Management System/return.png"],
      demo: "",
      status: "Completed",
      year: "2024",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-002",
      title: "Calorizz",
      category: "WEB",
      description: "A personal health tracker for calories, BMI, body weight, and food intake.",
      longDescription: "Combines calorie and food tracking with BMI checks and weight logging in one place, helping users keep track of their health information over time.",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Calorie tracking",
        "BMI calculation",
        "Weight and food logging"
      ],
      image: "assets/Health Management/Home.png",
      screenshots: [],
      demo: "",
      status: "Completed",
      year: "2024",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-004",
      title: "Wordy Game",
      category: "GAME",
      description: "A word game that connects Java and Python components through CORBA.",
      longDescription: "This project uses CORBA to let Java and Python communicate with each other as part of a word game, exploring how components written in different languages can work together.",
      technologies: ["Java", "Python", "CORBA"],
      features: [
        "Word-based gameplay",
        "Java and Python integration",
        "Cross-language communication through CORBA"
      ],
      image: "assets/WordyGame/login.png",
      screenshots: ["assets/WordyGame/home.png", "assets/WordyGame/queue.png", "assets/WordyGame/in game.png", "assets/WordyGame/winner.png", "assets/WordyGame/game winner.png"],
      demo: "",
      status: "Completed",
      year: "2024",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-006",
      title: "Tweeter",
      category: "WEB",
      description: "A Twitter-inspired social media application built with PHP and Blade.",
      longDescription: "Users can create and view short posts in a shared feed. The project uses PHP for its server-side logic and Blade to render the interface.",
      technologies: ["PHP", "Laravel", "Blade"],
      features: [
        "Short-post publishing",
        "Shared post feed",
        "PHP-powered application"
      ],
      image: "assets/Tweeter/Home.png",
      screenshots: [],
      demo: "",
      status: "Completed",
      year: "2026",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-007",
      title: "Elden Ring Email Template",
      category: "WEB",
      description: "An email template inspired by Elden Ring’s dark fantasy world.",
      longDescription: "A themed email design that uses Elden Ring as its visual inspiration, presenting game-related content in a focused, atmospheric layout.",
      technologies: ["PHP", "Laravel", "Blade"],
      features: [
        "Elden Ring-inspired visual theme",
        "Email content layout",
        "Responsive design"
      ],
      image: "assets/Elden Ring/1.png",
      screenshots: [],
      demo: "",
      status: "Completed",
      year: "2026",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-008",
      title: "Sekiro Email Template",
      category: "WEB",
      description: "An email template inspired by Sekiro’s world and visual style.",
      longDescription: "A themed email design based on Sekiro, using its samurai setting as inspiration for the presentation and overall atmosphere.",
      technologies: ["PHP", "Laravel", "Blade"],
      features: [
        "Sekiro-inspired visual theme",
        "Email content layout",
        "Responsive design"
      ],
      image: "assets/Sekiro/1.png",
      screenshots: ["assets/Sekiro/2.png"],
      demo: "",
      status: "Completed",
      year: "2026",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-009",
      title: "Red Dead Redemption 2 Brochure",
      category: "WEB",
      description: "A brochure inspired by Red Dead Redemption 2 and its American frontier setting.",
      longDescription: "A themed brochure presenting Red Dead Redemption 2 through a western-inspired visual layout, drawing on the game’s frontier atmosphere.",
      technologies: ["PHP", "Laravel", "Blade"],
      features: [
        "Red Dead Redemption 2-inspired theme",
        "Brochure-style content layout",
        "Frontier-inspired visual design"
      ],
      image: "assets/Red Dead Brochure/1.png",
      screenshots: ["assets/Red Dead Brochure/2.png", "assets/Red Dead Brochure/3.png"],
      demo: "",
      status: "Completed",
      year: "2026",
      dateAdded: "2026-10-19"
    },
    {
      id: "FILE-010",
      title: "Red Dead Redemption 2 Fan Site",
      category: "WEB",
      description: "A fan website dedicated to the game Red Dead redemption 2.",
      longDescription: "A fan-made website celebrating Red Dead Redemption 2, bringing together game-related information in a western-inspired design that reflects the world and atmosphere of the game.",
      technologies: ["HTML", "CSS", "Javascript"],
      features: [
        "Red Dead Redemption 2-inspired theme",
        "Brochure-style content layout",
        "Frontier-inspired visual design"
      ],
      image: "assets/Red Dead Website/1.png",
      screenshots: ["assets/Red Dead Website/2.png", "assets/Red Dead Website/3.png", "assets/Red Dead Website/4.png", "assets/Red Dead Website/5.png"],
      demo: "",
      status: "Completed",
      year: "2026",
      dateAdded: "2026-10-19"
    }
  ];

  const projectGrid = document.getElementById("project-grid");
  const filterContainer = document.getElementById("project-filters");
  let activeFilter = "all";
  let lastFocusedElement = null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let recoveryObserver = null;
  let archiveResizeHandler = null;

  function clearArchiveResizeHandler() {
    if (!archiveResizeHandler) return;
    window.removeEventListener("resize", archiveResizeHandler);
    archiveResizeHandler = null;
  }

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    recoveryObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("archive-recover-pending");
        entry.target.classList.add("archive-recovered");
        observer.unobserve(entry.target);
        entry.target.addEventListener("animationend", () => {
          entry.target.classList.remove("archive-recovered");
        }, { once: true });
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -4% 0px" });
  }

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
        <span class="archive-modal-label">PROJECT DOSSIER</span>
        <button class="archive-close" type="button" aria-label="Close project details">✕</button>
      </div>
      <div id="archive-detail-content"></div>
    </section>
  `;

  document.body.appendChild(archiveModal);

  const archiveDetailContent = document.getElementById("archive-detail-content");
  const archiveCloseButton = archiveModal.querySelector(".archive-close");

  // Keep element creation and dossier sections consistent across project records.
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
  }

  // Build a project card that opens its matching dossier.
  function createProjectCard(project, index) {
    const card = createElement("button", "archive-card");
    if (recoveryObserver) {
      card.classList.add("archive-recover-pending");
      recoveryObserver.observe(card);
    }
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Open project details: ${project.title}`);

    const top = createElement("div", "archive-card-top");
    top.append(
      createElement("span", "archive-file-id", ` ${project.id || `AS-${String(index + 1).padStart(3, "0")}`}`),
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

  // Render the archive view and sync its controls with horizontal scrolling.
  function renderArchiveCarousel(filter = activeFilter) {
    if (!projectGrid) return;

    clearArchiveResizeHandler();
    activeFilter = filter;
    if (recoveryObserver) recoveryObserver.disconnect();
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

    const filtered = projectsForFilter(filter);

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
    archiveResizeHandler = updateControls;
    window.addEventListener("resize", archiveResizeHandler, { passive: true });
  }


  function projectsForFilter(filter) {
    const selectedCategory = String(filter || "all").trim().toLowerCase();
    return projects
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => {
        if (!String(project.title || "").trim()) return false;
        if (selectedCategory === "all") return true;
        return String(project.category || "").trim().toLowerCase() === selectedCategory;
      })
      .sort((a, b) => {
        const yearDifference = Number(b.project.year || 0) - Number(a.project.year || 0);
        if (yearDifference !== 0) return yearDifference;

        const addedDifference =
          Date.parse(b.project.dateAdded || 0) - Date.parse(a.project.dateAdded || 0);
        if (addedDifference !== 0) return addedDifference;

        return String(b.project.id || "").localeCompare(String(a.project.id || ""));
      });
  }

  function renderProjects(filter = activeFilter) {
    activeFilter = filter;
    filterContainer?.querySelectorAll("[data-filter]").forEach((button) => {
      const selected = button.dataset.filter === activeFilter;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    renderArchiveCarousel(filter);
  }

  // Populate the dossier dialog and return focus to the file that opened it.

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

    const links = createElement("div", "archive-modal-links");

    if (project.demo) {
      links.appendChild(createExternalLink("↗ OPEN LIVE DEMO", project.demo));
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

  // Filter projects and keep the selected category controls accessible.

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

  // Start with the archive carousel.
  renderProjects();

})();
