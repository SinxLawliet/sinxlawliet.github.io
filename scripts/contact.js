(() => {
  const contactCopy = [
    { element: document.getElementById("contact-heading"), delay: 0 },
    { element: document.getElementById("contact-message"), delay: 220 }
  ].filter(({ element }) => element);
  const accessPanel = document.querySelector(".github-access-panel");
  const accessButton = document.getElementById("github-access-button");
  const accessStatus = document.getElementById("github-lock-status");
  const accessCells = Array.from(document.querySelectorAll("#github-access-code i"));
  const githubLink = document.getElementById("github-profile-link");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
  let copyTimers = [];
  let accessTimers = [];

  const scramble = (text, resolved = 0) => [...text]
    .map((character, index) => {
      if (character === " " || /[.,!?]/.test(character) || index < resolved) return character;
      return symbols[Math.floor(Math.random() * symbols.length)];
    })
    .join("");

  const clearCopyTimers = () => {
    copyTimers.forEach((timer) => {
      window.clearTimeout(timer);
      window.clearInterval(timer);
    });
    copyTimers = [];
  };

  const revealContactCopy = () => {
    clearCopyTimers();
    contactCopy.forEach(({ element, delay }) => {
      const text = element.dataset.copy || element.textContent.trim();

      if (prefersReducedMotion) {
        element.textContent = text;
        return;
      }

      element.classList.add("is-scrambling");
      element.textContent = scramble(text);
      const startTimer = window.setTimeout(() => {
        let resolved = 0;
        const revealTimer = window.setInterval(() => {
          resolved += 2;
          element.textContent = scramble(text, resolved);
          if (resolved >= text.length) {
            window.clearInterval(revealTimer);
            element.textContent = text;
            element.classList.remove("is-scrambling");
          }
        }, 30);
        copyTimers.push(revealTimer);
      }, delay);
      copyTimers.push(startTimer);
    });
  };

  const resetAccessTimers = () => {
    accessTimers.forEach((timer) => window.clearTimeout(timer));
    accessTimers = [];
  };

  const unlockGitHub = () => {
    accessPanel.classList.add("is-unlocked");
    accessStatus.textContent = "ACCESS KEY ACCEPTED // DESTINATION UNLOCKED";
    accessButton.disabled = true;
    accessButton.textContent = "ACCESS GRANTED";
    githubLink.hidden = false;
  };

  if (contactCopy.length) {
    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#contact") revealContactCopy();
      else clearCopyTimers();
    });
    if (window.location.hash === "#contact") revealContactCopy();
  }

  if (!accessPanel || !accessButton || !accessStatus || !accessCells.length || !githubLink) return;

  accessButton.addEventListener("click", () => {
    resetAccessTimers();
    accessButton.disabled = true;
    accessButton.textContent = "ENTERING ACCESS KEY...";
    accessStatus.textContent = "KEY ENTRY IN PROGRESS // LOCAL NODE 07";
    accessPanel.classList.remove("is-unlocked");
    githubLink.hidden = true;
    accessCells.forEach((cell) => {
      cell.textContent = "?";
      cell.classList.remove("is-entered");
    });

    const enterCode = () => {
      const code = "0516";
      if (prefersReducedMotion) {
        accessCells.forEach((cell, index) => {
          cell.textContent = code[index];
          cell.classList.add("is-entered");
        });
        unlockGitHub();
        return;
      }

      accessCells.forEach((cell, index) => {
        const timer = window.setTimeout(() => {
          cell.textContent = code[index];
          cell.classList.add("is-entered");
          if (index === accessCells.length - 1) unlockGitHub();
        }, (index + 1) * 260);
        accessTimers.push(timer);
      });
    };

    enterCode();
  });
})();
