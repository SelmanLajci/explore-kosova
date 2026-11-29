// Mobile menu
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) setMenu(false);
});

// Highlight the section being read in the navigation
const navLinks = [...nav.querySelectorAll("a")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navLinks.find((a) => a.hash === `#${entry.target.id}`);
      link.classList.toggle("active", entry.isIntersecting);
    });
  },
  { rootMargin: "-45% 0px -55% 0px" }
);
navLinks.forEach((a) => observer.observe(document.querySelector(a.hash)));

// Season picker
const seasons = {
  spring: "Mild days and full waterfalls. Good for cities and Mirusha, though snow can stay on high trails into June.",
  summer: "Hot in the cities, cooler up high. The best time for mountain hiking, and August brings DokuFest to Prizren.",
  autumn: "Clear air, autumn colours and the grape harvest in Rahovec. Many homes are roasting peppers for ajvar.",
  winter: "Cold, with snow in the mountains. Come for skiing at Brezovica and long evenings in warm cafés.",
};
const seasonButtons = document.querySelectorAll("[data-season]");
const seasonText = document.querySelector(".season-text");

seasonButtons.forEach((button) => {
  button.addEventListener("click", () => {
    seasonButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    seasonText.textContent = seasons[button.dataset.season];
  });
});
