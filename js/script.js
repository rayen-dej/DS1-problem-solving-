const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
// second contribution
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

const renderSeatStatus = () => {
  cards.forEach((card) => {
    const capacity = Number(card.dataset.capacity);
    const reserved = Number(card.dataset.reserved);

    if (!capacity || Number.isNaN(reserved)) {
      return;
    }

    const safeReserved = Math.max(0, Math.min(reserved, capacity));
    const remaining = Math.max(0, capacity - safeReserved);
    const percent = Math.round((safeReserved / capacity) * 100);
    const isFull = remaining === 0;

    const seatWrap = document.createElement("div");
    seatWrap.className = "seat-wrap";
    seatWrap.innerHTML = `
      <div class="seat-row">
        <span class="seat-text">Reserved ${safeReserved}/${capacity} seats</span>
        <span class="seat-status ${isFull ? "full" : "available"}">${isFull ? "Full" : `${remaining} seats left`}</span>
      </div>
      <div class="seat-track" aria-hidden="true">
        <div class="seat-fill ${isFull ? "full" : ""}" style="width: ${percent}%;"></div>
      </div>
    `;

    card.appendChild(seatWrap);
  });
};

renderSeatStatus();

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
         } else if (storedTheme === "light") {
           applyTheme(false);
         } else {
           const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
           applyTheme(prefersDark);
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
// highlight active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});