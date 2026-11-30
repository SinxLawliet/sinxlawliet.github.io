(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const deviceSidebar = document.querySelector(".device-sidebar");
  const deviceScreen = document.getElementById("device-screen");
  const screenLabel = document.getElementById("screen-label");
  const introScreen = document.getElementById("intro-screen");
  const introTyped = document.getElementById("intro-typed");
  const bootPhase = document.getElementById("boot-phase");
  const bootLog = document.getElementById("boot-log");
  const bootProgressBar = document.getElementById("boot-progress-bar");
  const terminalPhase = document.getElementById("terminal-phase");
  const siteShell = document.getElementById("site-shell");
  const devicePanels = deviceScreen
    ? Array.from(deviceScreen.querySelectorAll(":scope > section"))
    : [];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const scanner = document.createElement("div");
    scanner.id = "cursor-scanner";
    scanner.setAttribute("aria-hidden", "true");
    document.body.appendChild(scanner);

    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        scanner.style.left = `${pointerX}px`;
        scanner.style.top = `${pointerY}px`;
        scanner.classList.add("is-visible");
        pointerFrame = 0;
      });
    }, { passive: true });

    document.addEventListener("pointerout", (event) => {
      if (!event.relatedTarget) scanner.classList.remove("is-visible");
    });
    window.addEventListener("blur", () => scanner.classList.remove("is-visible"));
  }

  if (introScreen && introTyped && siteShell && bootPhase && bootLog && bootProgressBar && terminalPhase) {
    const introduction = "ACCESS GRANTED\nWelcome, Explorer.";
    const bootMessages = [
      "Power system .............. online",
      "Local storage ............. mounted",
      "Welcome message ........... loaded"
    ];
    let typingTimer;
    let finishTimer;
    let bootTimer;

    const enterArchive = () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(bootTimer);
      introScreen.classList.add("is-closing");
      introScreen.setAttribute("aria-hidden", "true");
      siteShell.style.display = "block";
      siteShell.removeAttribute("inert");
      siteShell.setAttribute("aria-hidden", "false");
      window.setTimeout(() => introScreen.remove(), 460);
    };

    const showTerminalIntro = () => {
      bootPhase.hidden = true;
      terminalPhase.hidden = false;

      if (prefersReducedMotion) {
        introTyped.textContent = introduction;
        finishTimer = window.setTimeout(enterArchive, 900);
        return;
      }

      introTyped.textContent = "";
      let character = 0;
      const typeNextCharacter = () => {
        introTyped.textContent += introduction[character];
        character += 1;
        if (character < introduction.length) {
          typingTimer = window.setTimeout(typeNextCharacter, 20);
        } else {
          finishTimer = window.setTimeout(enterArchive, 550);
        }
      };
      typingTimer = window.setTimeout(typeNextCharacter, 300);
    };

    if (prefersReducedMotion) {
      bootMessages.forEach((message) => {
        const line = document.createElement("p");
        line.className = "boot-line";
        line.textContent = message;
        bootLog.appendChild(line);
      });
      bootProgressBar.style.width = "100%";
      bootTimer = window.setTimeout(showTerminalIntro, 350);
    } else {
      let lineIndex = 0;
      const revealBootLine = () => {
        const line = document.createElement("p");
        line.className = "boot-line";
        line.textContent = bootMessages[lineIndex];
        bootLog.appendChild(line);
        lineIndex += 1;
        bootProgressBar.style.width = `${(lineIndex / bootMessages.length) * 100}%`;

        if (lineIndex < bootMessages.length) {
          bootTimer = window.setTimeout(revealBootLine, 280);
        } else {
          bootTimer = window.setTimeout(showTerminalIntro, 420);
        }
      };
      bootTimer = window.setTimeout(revealBootLine, 250);
    }
  }

  function activateDevicePanel() {
    if (!devicePanels.length) return;

    const requestedPanel = location.hash.slice(1);
    const activePanel = devicePanels.find((panel) => panel.id === requestedPanel)
      || devicePanels.find((panel) => panel.id === "home")
      || devicePanels[0];

    devicePanels.forEach((panel) => {
      const active = panel === activePanel;
      panel.hidden = !active;
      panel.setAttribute("aria-hidden", String(!active));
    });

    navLinks?.querySelectorAll("a[href^='#']").forEach((link) => {
      const active = link.hash === `#${activePanel.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (screenLabel) {
      const activeLink = navLinks?.querySelector(`a[href="#${activePanel.id}"]`);
      screenLabel.textContent = activeLink?.dataset.screenLabel || activePanel.id.toUpperCase();
    }

    deviceScreen?.classList.add("is-ready");
    deviceScreen?.scrollTo({ top: 0, behavior: "auto" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  if (devicePanels.length) {
    activateDevicePanel();
    window.addEventListener("hashchange", activateDevicePanel);
  }


  // Keep the mobile menu state and accessibility labels in sync.
  function closeNavigation() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    deviceSidebar?.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      deviceSidebar?.classList.toggle("open", open);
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
      if (window.innerWidth > 760) closeNavigation();
    });
  }
})();
