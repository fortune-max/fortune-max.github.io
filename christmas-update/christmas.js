// Snow: a fixed set of flakes, created once and animated by CSS on the compositor.
// (The old version added a new flake every 0.8s and never removed any.)
(() => {
  const container = document.querySelector(".snow-container");
  if (!container) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rand = (min, max) => Math.random() * (max - min) + min;
  const count = window.innerWidth < 600 ? 24 : 40;
  const flakes = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("img");
    flake.src = "/christmas-update/flake.svg";
    flake.alt = "";
    flake.className = "flake";
    const duration = rand(10, 25);
    flake.style.setProperty("--x", `${rand(4, 94).toFixed(1)}%`);
    flake.style.setProperty("--s", rand(0.25, 1).toFixed(2));
    flake.style.setProperty("--r", `${Math.floor(rand(0, 50))}deg`);
    flake.style.setProperty("--drift", `${Math.floor(rand(-30, 30))}px`);
    flake.style.setProperty("--dur", `${duration.toFixed(1)}s`);
    // negative delay: each flake starts part-way down, so the sky is full straight away
    flake.style.setProperty("--delay", `-${rand(0, duration).toFixed(1)}s`);
    flakes.appendChild(flake);
  }
  container.appendChild(flakes);
})();
