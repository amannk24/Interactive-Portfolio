/* ===============================
   GLOBAL SELECTORS
================================ */
const body = document.body;

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");

// Modal
const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("info-btn");
const closeModalBtn = document.getElementById("close-modal");

// Form
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const errorMsg = document.getElementById("error-msg");

/* ===============================
   FEATURE 1: THEME TOGGLE
================================ */
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");

  const isDark = body.classList.contains("dark-theme");
  themeToggle.setAttribute("aria-pressed", isDark);

  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-theme");
  themeToggle.setAttribute("aria-pressed", "true");
}

/* ===============================
   FEATURE 2: FORM VALIDATION
================================ */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValue = emailInput.value.trim();

  try {
    if (!validateEmail(emailValue)) {
      showError("Please enter a valid email address");
      return;
    }

    // Success
    errorMsg.textContent = "Message sent successfully!";
    errorMsg.style.color = "green";

    console.log("Form submitted:", emailValue);
    form.reset();

  } catch (error) {
    console.error("Form error:", error);
    showError("Something went wrong. Try again.");
  }
});

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.style.color = "red";
}

/* ===============================
   FEATURE 3: ACCESSIBLE MODAL
================================ */
let lastFocusedElement = null;

openModalBtn.addEventListener("click", () => {
  lastFocusedElement = document.activeElement;

  modal.setAttribute("aria-hidden", "false");
  modal.style.display = "flex";

  closeModalBtn.focus();
});

closeModalBtn.addEventListener("click", closeModal);

// Close modal with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    closeModal();
  }
});

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
  modal.style.display = "none";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

/* ===============================
   DEBUGGING HELP
================================ */
console.log("Script loaded successfully");
