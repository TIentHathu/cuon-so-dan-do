const pages = [...document.querySelectorAll(".page")];
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const dotsContainer = document.querySelector("#dots");
const book = document.querySelector(".book");
const passwordModal = document.querySelector("#passwordModal");
const passwordForm = document.querySelector("#passwordForm");
const passwordInput = document.querySelector("#passwordInput");
const passwordError = document.querySelector("#passwordError");
const passwordClose = document.querySelector("#passwordClose");
const proposalResult = document.querySelector("#proposalResult");
const proposalClose = document.querySelector("#proposalClose");

const PROPOSAL_PASSWORD = "29102006";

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
  nextButton.disabled = false;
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
nextButton.addEventListener("click", () => {
  if (currentPage === pages.length - 1) {
    openPasswordModal();
  } else {
    goToPage(currentPage + 1);
  }
});

function openPasswordModal() {
  passwordError.textContent = "";
  passwordInput.value = "";
  passwordModal.classList.add("open");
  passwordModal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => passwordInput.focus(), 100);
}

function closePasswordModal() {
  passwordModal.classList.remove("open");
  passwordModal.setAttribute("aria-hidden", "true");
  passwordError.textContent = "";
}

function closeProposal() {
  proposalResult.classList.remove("open");
  proposalResult.setAttribute("aria-hidden", "true");
}

passwordClose.addEventListener("click", closePasswordModal);
proposalClose.addEventListener("click", closeProposal);

passwordModal.addEventListener("click", (event) => {
  if (event.target === passwordModal) closePasswordModal();
});

proposalResult.addEventListener("click", (event) => {
  if (event.target === proposalResult) closeProposal();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value !== PROPOSAL_PASSWORD) {
    passwordError.textContent = "Mật khẩu chưa đúng, thử lại nha";
    passwordInput.select();
    return;
  }

  closePasswordModal();
  proposalResult.classList.add("open");
  proposalResult.setAttribute("aria-hidden", "false");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") goToPage(currentPage + 1);
  if (event.key === "ArrowLeft") goToPage(currentPage - 1);
});

document.querySelectorAll(".phone-link").forEach((phoneLink) => {
  phoneLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = phoneLink.href;
  });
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
