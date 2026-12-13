const stage = document.querySelector("#modelStage");
const hero = document.querySelector(".hero-visual");

hero.addEventListener("mousemove", (event) => {
  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.transform = `rotateY(${x * 7}deg) rotateX(${y * -5}deg) translateZ(12px)`;
});
hero.addEventListener("mouseleave", () => {
  stage.style.transform = "rotateY(0deg) rotateX(0deg)";
});

const searchPanel = document.querySelector("#searchPanel");
const searchInput = document.querySelector("#searchInput");
document.querySelector("#searchButton").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchInput.focus();
});
document.querySelector("#closeSearch").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchPanel.classList.remove("open");
    searchPanel.setAttribute("aria-hidden", "true");
  }
});

let cartCount = 0;
const cartCountElement = document.querySelector("#cartCount");
const toast = document.querySelector("#toast");
let toastTimer;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    cartCountElement.textContent = cartCount;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  });
});

const productGrid = document.querySelector("#productGrid");
document.querySelector("#nextProduct").addEventListener("click", () => productGrid.scrollBy({ left:360, behavior:"smooth" }));
document.querySelector("#prevProduct").addEventListener("click", () => productGrid.scrollBy({ left:-360, behavior:"smooth" }));
