(() => {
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
      year: "2026",
      dateAdded: "2026-10-19"
    }
  ];


  const projectGrid = document.getElementById("project-grid");
  const filterContainer = document.getElementById("project-filters");
  const projectViewToggle = document.getElementById("project-view-toggle");
  const projectViewSwitch = document.getElementById("project-view-switch");
  const projectsSection = document.getElementById("projects");
  let activeFilter = "all";
  let activeProjectView = "browser";
  let lastFocusedElement = null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let recoveryObserver = null;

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
    if (recoveryObserver) {
      card.classList.add("archive-recover-pending");
      recoveryObserver.observe(card);
    }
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

  function renderArchiveCarousel(filter = activeFilter) {
    if (!projectGrid) return;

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
    window.addEventListener("resize", updateControls, { passive: true });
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
        const dateA = Date.parse(a.project.dateAdded || `${a.project.year || "0000"}-01-01`);
        const dateB = Date.parse(b.project.dateAdded || `${b.project.year || "0000"}-01-01`);
        return dateB - dateA;
      });
  }

  function renderFileBrowser(filter = activeFilter) {
    if (!projectGrid) return;
    if (recoveryObserver) recoveryObserver.disconnect();
    projectGrid.replaceChildren();

    const folders = [
      ["all", "ALL PROJECTS", "▦"],
      ["web", "WEB EXPERIMENTS", "▤"],
      ["php", "PHP SYSTEMS", "▤"],
      ["java", "JAVA PROGRAMS", "▤"],
      ["mobile", "MOBILE", "▤"]
    ];
    const catalog = projectsForFilter("all");
    const files = projectsForFilter(filter);

    const browser = createElement("div", "file-browser");
    const toolbar = createElement("div", "file-browser-toolbar");
    const path = createElement("div", "file-browser-path");
    path.innerHTML = '<span>LOCAL DRIVE</span><b>/</b><strong>PROJECT FILES</strong>';
    const search = createElement("input", "file-browser-search");
    search.type = "search";
    search.placeholder = "Search project files...";
    search.setAttribute("aria-label", "Search project files");
    toolbar.append(path, search);

    const body = createElement("div", "file-browser-body");
    const sidebar = createElement("nav", "file-browser-folders");
    sidebar.setAttribute("aria-label", "Project folders");
    sidebar.appendChild(createElement("p", "file-browser-section-label", "FOLDERS"));
    const count = createElement("span", "file-browser-count", `${files.length} ITEMS`);
    folders.forEach(([key, label, icon]) => {
      const total = key === "all" ? catalog.length
        : catalog.filter(({ project }) => String(project.category || "").toLowerCase() === key).length;
      const folder = createElement("button", `file-folder${key === filter ? " is-active" : ""}`);
      folder.type = "button";
      folder.dataset.folder = key;
      folder.setAttribute("aria-current", key === filter ? "page" : "false");
      folder.append(
        createElement("span", "file-folder-icon", icon),
        createElement("span", "file-folder-name", label),
        createElement("span", "file-folder-count", String(total).padStart(2, "0"))
      );
      folder.addEventListener("click", () => {
        activeFilter = key;
        renderProjects(key);
      });
      sidebar.appendChild(folder);
    });

    const listPanel = createElement("div", "file-browser-list-panel");
    const listHeader = createElement("div", "file-browser-list-header");
    listHeader.innerHTML = '<span>NAME</span><span>TYPE</span><span>DATE MODIFIED</span>';
    const rows = createElement("div", "file-browser-rows");
    const inspector = createElement("aside", "file-browser-inspector");
    inspector.setAttribute("aria-label", "Selected project details");
    listPanel.append(listHeader, rows);
    body.append(sidebar, listPanel, inspector);
    browser.append(toolbar, body);
    projectGrid.appendChild(browser);

    const updateInspector = (project, trigger) => {
      rows.querySelectorAll(".file-entry").forEach((row) => {
        const active = row === trigger;
        row.classList.toggle("is-selected", active);
        row.setAttribute("aria-pressed", String(active));
      });
      inspector.replaceChildren();
      if (!project) {
        inspector.append(
          createElement("div", "file-inspector-icon", "▤"),
          createElement("span", "file-inspector-kicker", "FILE PREVIEW"),
          createElement("h3", "", "No file selected"),
          createElement("p", "file-inspector-empty", "Select a project record to inspect its details.")
        );
        return;
      }
      inspector.append(
        createElement("div", "file-inspector-icon", "▤"),
        createElement("span", "file-inspector-kicker", "PROJECT RECORD"),
        createElement("h3", "", project.title),
        createElement("p", "file-inspector-description", project.description || "No description has been added to this record."),
        createElement("div", "file-inspector-meta", `FILE ID  ${project.id || "UNASSIGNED"}`),
        createElement("div", "file-inspector-meta", `TYPE  ${project.category || "UNCATEGORIZED"}`),
        createElement("div", "file-inspector-meta", `STATUS  ${project.status || "RECOVERED"}`)
      );
      const open = createElement("button", "file-open-button", "OPEN PROJECT RECORD ↗");
      open.type = "button";
      open.addEventListener("click", () => openProjectDetails(project, open));
      inspector.appendChild(open);
    };

    const renderRows = (query = "") => {
      rows.replaceChildren();
      const normalizedQuery = query.trim().toLowerCase();
      const visible = files.filter(({ project }) =>
        `${project.title} ${project.category || ""} ${project.id || ""} ${(project.technologies || []).join(" ")}`
          .toLowerCase().includes(normalizedQuery)
      );
      count.textContent = `${String(visible.length).padStart(2, "0")} ITEMS`;
      if (!visible.length) {
        const empty = createElement("div", "file-browser-empty");
        empty.append(
          createElement("span", "file-empty-icon", "▱"),
          createElement("strong", "", normalizedQuery ? "NO MATCHING FILES" : "FOLDER IS EMPTY"),
          createElement("span", "", normalizedQuery ? "Try another search term." : "No project records are indexed here yet.")
        );
        rows.appendChild(empty);
        updateInspector(null, null);
        return;
      }
      visible.forEach(({ project }) => {
        const row = createElement("button", "file-entry");
        row.type = "button";
        row.setAttribute("aria-pressed", "false");
        row.append(
          createElement("span", "file-entry-name", `▤  ${project.title}`),
          createElement("span", "file-entry-type", (project.category || "FILE").toUpperCase()),
          createElement("span", "file-entry-date", project.dateAdded || project.year || "—")
        );
        row.addEventListener("click", () => updateInspector(project, row));
        row.addEventListener("dblclick", () => openProjectDetails(project, row));
        rows.appendChild(row);
      });
      const firstRow = rows.querySelector(".file-entry");
      if (firstRow) updateInspector(visible[0].project, firstRow);
    };

    const listPanelHeading = createElement("div", "file-browser-list-title");
    listPanelHeading.append(createElement("strong", "", "PROJECT RECORDS"), count);
    listPanel.insertBefore(listPanelHeading, listHeader);
    search.addEventListener("input", () => renderRows(search.value));
    renderRows();
  }

  function renderProjects(filter = activeFilter) {
    activeFilter = filter;
    filterContainer?.querySelectorAll("[data-filter]").forEach((button) => {
      const selected = button.dataset.filter === activeFilter;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (projectsSection) projectsSection.dataset.projectView = activeProjectView;
    if (activeProjectView === "browser") renderFileBrowser(filter);
    else renderArchiveCarousel(filter);
  }

  function setProjectView(view) {
    activeProjectView = view === "archive" ? "archive" : "browser";
    const browserSelected = activeProjectView === "browser";
    projectViewToggle?.classList.toggle("is-browser", browserSelected);
    projectViewSwitch?.setAttribute("aria-checked", String(browserSelected));
    projectViewSwitch?.setAttribute(
      "aria-label",
      browserSelected ? "Switch to archive carousel" : "Switch to file explorer"
    );
    renderProjects(activeFilter);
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

  projectViewSwitch?.addEventListener("click", () => {
    setProjectView(activeProjectView === "browser" ? "archive" : "browser");
  });

  /* Initialization */

  renderProjects();

})();
