const btn_menu = document.querySelector(".btn");
const menu = document.querySelector(".menu");
const btn = document.querySelector(".btn-1");

function handleCloseMenu() {
  menu.classList.remove("active");
  menu.classList.add("active-2");
  document.body.style.backgroundColor = "white";
}

function handleShowMenu() {
  menu.classList.remove("active-2");
  menu.classList.toggle("active");
  document.body.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
}

btn.addEventListener("click", handleCloseMenu);
btn_menu.addEventListener("click", handleShowMenu);
