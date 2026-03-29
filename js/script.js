// DS1 contribution: minor improvements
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
// improvement by SmurfPutin
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

const cardsContainer = document.getElementById("eventCards");
const chips = document.querySelectorAll(".chip");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");

const eventData = [
  {
    title: "Git & GitHub Bootcamp",
    type: "workshop",
    date: "March 31, 16:00",
    location: "Lab 3",
    description: "Hands-on branch, PR, and conflict resolution practice.",
    capacity: 40,
    reserved: 26,
  },
  {
    title: "DevOps Starter Talk",
    type: "talk",
    date: "April 2, 14:30",
    location: "Hall B",
    description: "Introduction to CI/CD, containers, and teamwork workflow.",
    capacity: 60,
    reserved: 60,
  },
  {
    title: "Tech Career Meetup",
    type: "network",
    date: "April 5, 17:00",
    location: "Library Patio",
    description: "Meet seniors, alumni, and discuss internship opportunities.",
    capacity: 35,
    reserved: 18,
  },
  {
    title: "Frontend Mini Sprint",
    type: "workshop",
    date: "April 7, 15:00",
    location: "Lab 1",
    description: "Build a static site in teams using HTML, CSS, and JavaScript.",
    capacity: 28,
    reserved: 24,
  },
];

const sanitizeEventValue = (value) => {
  const number = Number(value);
  return Number.isNaN(number) || number < 0 ? 0 : number;
};

const createEventCard = (event) => {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.type = event.type;
  card.dataset.capacity = String(event.capacity);
  card.dataset.reserved = String(event.reserved);

  const safeReserved = Math.min(sanitizeEventValue(event.reserved), sanitizeEventValue(event.capacity));
  const capacityValue = sanitizeEventValue(event.capacity);
  const remaining = Math.max(0, capacityValue - safeReserved);
  const percent = capacityValue > 0 ? Math.round((safeReserved / capacityValue) * 100) : 100;
  const isFull = remaining === 0;

  let statusText = "Available";
  let statusType = "available";
  if (capacityValue === 0 || isFull) {
    statusText = "Full";
    statusType = "full";
  } else if (percent >= 80) {
    statusText = "Almost full";
    statusType = "warning";
  }

  card.innerHTML = `
    <h3>${event.title}</h3>
    <p class="meta">${event.date} · ${event.location}</p>
    <p class="status-badge ${statusType}">${statusText}</p>
    <p>${event.description}</p>
    <div class="seat-wrap">
      <div class="seat-row">
        <span class="seat-text">Reserved ${safeReserved}/${capacityValue} seats</span>
        <span class="seat-status ${isFull ? "full" : "available"}">${isFull ? "Full" : `${remaining} seats left`}</span>
      </div>
      <div class="seat-track" aria-hidden="true">
        <div class="seat-fill ${isFull ? "full" : ""}" style="width: ${percent}%;"></div>
      </div>
    </div>
  `;

  return card;
};

const renderEvents = (events) => {
  cardsContainer.innerHTML = "";
  events.forEach((event) => {
    cardsContainer.appendChild(createEventCard(event));
  });
};

const getFilteredAndSortedEvents = () => {
  const selectedFilter = document.querySelector(".chip.active").dataset.filter;
  const selectedSort = sortSelect.value;

  let filteredEvents = [...eventData];
  if (selectedFilter !== "all") {
    filteredEvents = filteredEvents.filter((event) => event.type === selectedFilter);
  }

  const query = searchInput.value.trim().toLowerCase();
  if (query) {
    filteredEvents = filteredEvents.filter((event) => {
      const target = `${event.title} ${event.location} ${event.description}`.toLowerCase();
      return target.includes(query);
    });
  }

  if (selectedSort === "capacity") {
    filteredEvents.sort((a, b) => a.capacity - b.capacity);
  } else if (selectedSort === "remaining") {
    filteredEvents.sort((a, b) => (a.capacity - a.reserved) - (b.capacity - b.reserved));
  } else if (selectedSort === "type") {
    filteredEvents.sort((a, b) => a.type.localeCompare(b.type));
  }

  return filteredEvents;
};

const refreshEvents = () => {
  renderEvents(getFilteredAndSortedEvents());
};

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
         } else if (storedTheme === "light") {
           applyTheme(false);
         } else {
           const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
           applyTheme(prefersDark);
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    refreshEvents();
  });
});

searchInput.addEventListener("input", refreshEvents);
sortSelect.addEventListener("change", refreshEvents);

renderEvents(eventData);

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
console.log("DS1 project running");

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