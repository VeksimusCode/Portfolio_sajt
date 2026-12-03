const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#glavni-meni");
const mobileLayout = window.matchMedia("(max-width: 48rem)");

function setMenu(open) {
  toggle.hidden = !mobileLayout.matches;
  toggle.setAttribute("aria-expanded", String(open && mobileLayout.matches));
  navigation.hidden = mobileLayout.matches && !open;
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!mobileLayout.matches || !link) return;

  setMenu(false);
  document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;

  setMenu(false);
  toggle.focus();
});

document.addEventListener("focusin", (event) => {
  if (toggle.getAttribute("aria-expanded") === "true" && event.target !== toggle && !navigation.contains(event.target)) {
    setMenu(false);
  }
});

document.addEventListener("click", (event) => {
  if (toggle.getAttribute("aria-expanded") !== "true" || toggle.contains(event.target) || navigation.contains(event.target)) return;

  const focusWasInMenu = navigation.contains(document.activeElement);
  setMenu(false);
  if (focusWasInMenu) toggle.focus();
});

mobileLayout.addEventListener("change", () => setMenu(false));
setMenu(false);
