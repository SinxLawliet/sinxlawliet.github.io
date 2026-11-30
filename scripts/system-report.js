(() => {
  const skillCards = Array.from(document.querySelectorAll("#skills .skill-card"));
  if (!skillCards.length) return;

  const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
  const timeouts = [];
  const intervals = [];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scramble = (label, resolved = 0) => [...label]
    .map((character, index) => {
      if (character === " " || index < resolved) return character;
      return symbols[Math.floor(Math.random() * symbols.length)];
    })
    .join("");

  const clearReveal = () => {
    timeouts.splice(0).forEach((timer) => window.clearTimeout(timer));
    intervals.splice(0).forEach((timer) => window.clearInterval(timer));
    skillCards.forEach((card) => card.classList.remove("is-decoding"));
  };

  const revealSkills = () => {
    clearReveal();

    skillCards.forEach((card) => {
      const heading = card.querySelector("h3");
      const label = heading.dataset.label || heading.textContent;
      heading.dataset.label = label;

      if (prefersReducedMotion) {
        heading.textContent = label;
        card.classList.add("is-decoded");
        return;
      }

      card.classList.remove("is-decoded");
      heading.textContent = scramble(label);
    });

    if (prefersReducedMotion) return;

    skillCards.forEach((card, cardIndex) => {
      const heading = card.querySelector("h3");
      const label = heading.dataset.label;
      const startTimer = window.setTimeout(() => {
        card.classList.add("is-decoding");
        let resolved = 0;
        const revealTimer = window.setInterval(() => {
          resolved += 1;
          heading.textContent = scramble(label, resolved);

          if (resolved >= label.length) {
            window.clearInterval(revealTimer);
            card.classList.remove("is-decoding");
            card.classList.add("is-decoded");
            heading.textContent = label;
          }
        }, 35);
        intervals.push(revealTimer);
      }, cardIndex * 180);

      timeouts.push(startTimer);
    });
  };

  const handlePageChange = () => {
    if (window.location.hash === "#skills") revealSkills();
    else clearReveal();
  };

  window.addEventListener("hashchange", handlePageChange);
  if (window.location.hash === "#skills") revealSkills();
})();
