document.addEventListener("DOMContentLoaded", () => {
  const navList = document.getElementById("nav-list");
  const hamIcon = document.getElementById("hamburger-icon");
  const bars = hamIcon.querySelectorAll(".bar");
  const brandText = document.getElementById("brand-text");
  const navLinks = document.querySelectorAll(".nav-link");

  // Utility: Toggle class list for multiple elements
  const toggleClasses = (el, ...classes) => classes.forEach(cls => el.classList.toggle(cls));

  // Animate brand text span-by-span
  brandText.innerHTML = [...brandText.textContent]
    .map(letter => `<span class="inline-block">${letter}</span>`)
    .join("");

  // Particle background
  tsParticles.load("tsparticles", {
    fullScreen: { enable: true },
    background: { color: "#000000" },
    particles: {
      number: { value: 80, density: { enable: true, area: 800 } },
      color: { value: "#ffffff" },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      move: {
        enable: true,
        speed: 1,
        outModes: { default: "bounce" }
      },
      links: {
        enable: true,
        distance: 150,
        color: "#ffffff",
        opacity: 0.4,
        width: 1,
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" },
      },
      modes: {
        repulse: { distance: 100 },
        push: { quantity: 4 },
      },
    },
    detectRetina: true,
  });

  // Header animation
  anime({
    targets: "header",
    translateY: [-100, 0],
    opacity: [0, 1],
    duration: 1000,
    easing: "easeOutExpo",
  });

  // Hero section timeline
  anime.timeline({ easing: "easeOutExpo", duration: 800 })
    .add({ targets: "#hero p:first-of-type", translateY: [30, 0], opacity: [0, 1] })
    .add({ targets: "#hero h2", translateY: [40, 0], opacity: [0, 1] }, "-=400")
    .add({ targets: "#hero p:last-of-type", translateY: [30, 0], opacity: [0, 1] }, "-=400")
    .add({
      targets: "#hero a",
      scale: [0.8, 1],
      opacity: [0, 1],
      delay: anime.stagger(200),
      easing: "easeOutBack",
      duration: 1000,
    }, "-=200");

  // Brand hover animation
  brandText.addEventListener("mouseenter", () => {
    anime({
      targets: "#brand-text span",
      rotateY: [0, 360],
      duration: 600,
      delay: anime.stagger(50),
      easing: "easeOutBack",
    });
  });

  brandText.addEventListener("mouseleave", () => {
    anime.set("#brand-text span", {
      translateY: 0,
      scale: 1,
      opacity: 1,
      rotateY: 0,
      color: "#ffffff",
    });
  });

  // Navbar link underline animation

  document.querySelectorAll(".underline-bar")
  .forEach((bar) => {
    const link = bar.parentElement;
    link.addEventListener("mouseenter", () => {
      anime({ targets: bar, width: [0, "100%"], duration: 300, easing: "easeOutQuad" });
    });
    link.addEventListener("mouseleave", () => {
      anime({ targets: bar, width: ["100%", 0], duration: 300, easing: "easeInQuad" });
    });
  });

  // Toggle mobile menu
  hamIcon.addEventListener("click", () => {
    toggleClasses(bars[0], "rotate-45", "translate-y-2");
    toggleClasses(bars[1], "opacity-0");
    toggleClasses(bars[2], "-rotate-45", "-translate-y-2");
    toggleClasses(navList, "max-h-0", "max-h-80", "opacity-0");
  });

  // Smooth scroll with menu hide
  navLinks.forEach(link => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    link.addEventListener("click", (e) => {
      e.preventDefault();

      // Close menu with animation
      toggleClasses(bars[0], "rotate-45", "translate-y-2");
      toggleClasses(bars[1], "opacity-0");
      toggleClasses(bars[2], "-rotate-45", "-translate-y-2");
      toggleClasses(navList, "max-h-0", "max-h-80", "opacity-0");

      // Delay scrolling to sync with menu hide
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 400); // match transition timing
    });
  });
});
