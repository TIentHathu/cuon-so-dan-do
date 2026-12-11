const pages = [...document.querySelectorAll(".page")];
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const dotsContainer = document.querySelector("#dots");
const book = document.querySelector(".book");

let currentPage = 0;
let isTurning = false;

pages.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot";
  dot.setAttribute("aria-label", `Đến trang ${index + 1}`);
  dot.addEventListener("click", () => goToPage(index));
  dotsContainer.appendChild(dot);
});

const dots = [...document.querySelectorAll(".dot")];

function updateBook() {
  pages.forEach((page, index) => {
    page.classList.toggle("active", index === currentPage);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentPage);
  });

  prevButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === pages.length - 1;
  nextButton.textContent = currentPage === pages.length - 1 ? "♥" : "→";
}

function goToPage(targetIndex) {
  if (isTurning || targetIndex < 0 || targetIndex >= pages.length || targetIndex === currentPage) return;

  isTurning = true;
  const movingForward = targetIndex > currentPage;

  if (movingForward) {
    pages[currentPage].classList.add("turn-next");
  }

  window.setTimeout(() => {
    if (movingForward) {
      pages[currentPage].classList.remove("active", "turn-next");
    }
    currentPage = targetIndex;
    updateBook();
    isTurning = false;
  }, movingForward ? 320 : 260);
}

prevButton.addEventListener("click", () => goToPage(currentPage - 1));
nextButton.addEventListener("click", () => goToPage(currentPage + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") goToPage(currentPage + 1);
  if (event.key === "ArrowLeft") goToPage(currentPage - 1);
});

let touchStartX = 0;

book.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

book.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) < 45) return;
  if (distance < 0) goToPage(currentPage + 1);
  if (distance > 0) goToPage(currentPage - 1);
}, { passive: true });

updateBook();
