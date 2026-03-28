const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");

const applyTheme = (isDark) => {
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light" : "Dark";
};

const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  applyTheme(true);
}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Close menu after clicking a link on small screens.
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll("#eventCards .card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.type === filter;
      card.style.display = show ? "block" : "none";
    });
  });
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formMessage.textContent = "Please fill in all required fields correctly.";
    return;
  }

  formMessage.textContent = "Message sent successfully (demo mode).";
  contactForm.reset();
});
