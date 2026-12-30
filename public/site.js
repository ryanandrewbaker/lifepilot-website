// The small-screen menu is a native <details>. Close it after a link, Escape or a tap elsewhere.
const menu = document.querySelector(".nav-menu");

if (menu) {
  document.addEventListener("click", (event) => {
    if (event.target.closest(".nav-menu a") || !menu.contains(event.target)) menu.open = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
}
