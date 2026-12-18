const menuToggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#primary-menu");
const mobileNav = window.matchMedia("(max-width: 760px)");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".nav-toggle")) return;
  if (!menu.contains(event.target) || event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

mobileNav.addEventListener("change", closeMenu);
