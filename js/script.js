const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const floatTop = document.getElementById("floatTop");
const currentYear = document.getElementById("currentYear");

const cardsContainer = document.getElementById("eventCards");
const chips = document.querySelectorAll(".chip");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section[id]");

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const messageInput = document.getElementById("message");
const messageCounter = document.getElementById("messageCounter");

const kpiEvents = document.getElementById("kpiEvents");
const kpiSeats = document.getElementById("kpiSeats");
const kpiCritical = document.getElementById("kpiCritical");

const eventData = [
  {
    id: "git-bootcamp",
    title: "Git and GitHub Bootcamp",
    type: "workshop",
    dateLabel: "March 31, 16:00",
    startsAt: "2026-03-31T16:00:00",
    location: "Lab 3",
    description: "Hands-on branch, PR, and conflict resolution practice.",
    capacity: 40,
    reserved: 26,
  },
  {
    id: "devops-talk",
    title: "DevOps Starter Talk",
    type: "talk",
    dateLabel: "April 2, 14:30",
    startsAt: "2026-04-02T14:30:00",
    location: "Hall B",
    description: "Introduction to CI/CD, containers, and teamwork workflow.",
    capacity: 60,
    reserved: 60,
  },
  {
    id: "career-meetup",
    title: "Tech Career Meetup",
    type: "network",
    dateLabel: "April 5, 17:00",
    startsAt: "2026-04-05T17:00:00",
    location: "Library Patio",
    description: "Meet seniors, alumni, and discuss internship opportunities.",
    capacity: 35,
    reserved: 18,
  },
  {
    id: "frontend-sprint",
    title: "Frontend Mini Sprint",
    type: "workshop",
    dateLabel: "April 7, 15:00",
    startsAt: "2026-04-07T15:00:00",
    location: "Lab 1",
    description: "Build a static site in teams using HTML, CSS, and JavaScript.",
    capacity: 28,
    reserved: 24,
  },
];

const favoritesKey = "favoriteEvents";
const favoriteIds = new Set(JSON.parse(localStorage.getItem(favoritesKey) || "[]"));

const applyTheme = (isDark) => {
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light" : "Dark";
};

const initialTheme = localStorage.getItem("theme");
if (initialTheme === "dark") {
  applyTheme(true);
} else if (initialTheme === "light") {
  applyTheme(false);
} else {
  applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const safeNum = (value) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
};

const getEventMetrics = (event) => {
  const capacity = safeNum(event.capacity);
  const reserved = Math.min(safeNum(event.reserved), capacity);
  const remaining = Math.max(0, capacity - reserved);
  const percent = capacity > 0 ? Math.round((reserved / capacity) * 100) : 100;

  let status = "available";
  if (remaining === 0) {
    status = "full";
  } else if (percent >= 80) {
    status = "warning";
  }

  return { capacity, reserved, remaining, percent, status };
};

const getCountdown = (isoDate) => {
  // Event times are in Africa/Tunis timezone (UTC+1), append +01:00 to parse as absolute time
  const eventTime = new Date(isoDate + '+01:00').getTime();
  if (Number.isNaN(eventTime)) {
    return "Date unavailable";
  }

  const diff = eventTime - Date.now();
  if (diff <= 0) {
    return "Started or completed";
  }

  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return `Starts in ${days}d ${hours}h`;
};

const updateCountdownNodes = () => {
  cardsContainer.querySelectorAll("[data-starts-at]").forEach((node) => {
    node.textContent = getCountdown(node.getAttribute("data-starts-at"));
  });
};

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const createEventCard = (event) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  card.dataset.id = event.id;

  const metrics = getEventMetrics(event);
  const favorite = favoriteIds.has(event.id);

  card.innerHTML = `
    <div class="card-head">
      <h3>${event.title}</h3>
      <button class="fav-btn ${favorite ? "active" : ""}" type="button" aria-label="Favorite event" data-favorite="${event.id}">★</button>
    </div>
    <p class="meta">${event.dateLabel} · ${event.location}</p>
    <div class="badge-row">
      <span class="type-badge">${capitalize(event.type)}</span>
      <span class="status-badge ${metrics.status}">${metrics.status === "full" ? "Full" : metrics.status === "warning" ? "Almost full" : "Open"}</span>
      <span class="countdown" data-starts-at="${event.startsAt}">${getCountdown(event.startsAt)}</span>
    </div>
    <p>${event.description}</p>
    <div class="seat-wrap">
      <div class="seat-row">
        <span class="seat-text">Reserved ${metrics.reserved}/${metrics.capacity} seats</span>
        <span class="seat-status ${metrics.remaining === 0 ? "full" : "available"}">${metrics.remaining === 0 ? "Full" : `${metrics.remaining} seats left`}</span>
      </div>
      <div class="seat-track" aria-hidden="true">
        <div class="seat-fill ${metrics.remaining === 0 ? "full" : ""}" style="width:${metrics.percent}%;"></div>
      </div>
    </div>
  `;

  return card;
};

const getActiveFilter = () => {
  const activeChip = document.querySelector(".chip.active");
  return activeChip ? activeChip.dataset.filter : "all";
};

const getFilteredSortedEvents = () => {
  const filter = getActiveFilter();
  const query = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;

  let list = [...eventData];

  if (filter !== "all") {
    list = list.filter((event) => event.type === filter);
  }

  if (query) {
    list = list.filter((event) => {
      const target = `${event.title} ${event.location} ${event.description} ${event.type}`.toLowerCase();
      return target.includes(query);
    });
  }

  if (sort === "capacity") {
    list.sort((a, b) => getEventMetrics(a).capacity - getEventMetrics(b).capacity);
  } else if (sort === "remaining") {
    list.sort((a, b) => getEventMetrics(a).remaining - getEventMetrics(b).remaining);
  } else if (sort === "type") {
    list.sort((a, b) => a.type.localeCompare(b.type));
  } else {
    list.sort((a, b) => new Date(a.startsAt + '+01:00') - new Date(b.startsAt + '+01:00'));
  }

  return list;
};

const updateKpis = (events) => {
  const totals = events.reduce(
    (acc, event) => {
      const metrics = getEventMetrics(event);
      acc.seats += metrics.remaining;
      if (metrics.status !== "available") {
        acc.critical += 1;
      }
      return acc;
    },
    { seats: 0, critical: 0 }
  );

  kpiEvents.textContent = String(events.length);
  kpiSeats.textContent = String(totals.seats);
  kpiCritical.textContent = String(totals.critical);
};

const revealNow = (nodeList) => {
  if (!("IntersectionObserver" in window)) {
    nodeList.forEach((node) => node.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  nodeList.forEach((node) => observer.observe(node));
};

const renderEvents = () => {
  const list = getFilteredSortedEvents();
  cardsContainer.innerHTML = "";

  if (list.length === 0) {
    cardsContainer.innerHTML = `
      <article class="empty-state" role="status" aria-live="polite">
        <h3>No events found</h3>
        <p>Try another keyword, change sorting, or switch filter back to All.</p>
      </article>
    `;
    updateKpis(list);
    return;
  }

  list.forEach((event) => {
    cardsContainer.appendChild(createEventCard(event));
  });

  revealNow(cardsContainer.querySelectorAll(".reveal"));
  updateKpis(list);
};

const floatTop = document.getElementById("floatTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    floatTop.classList.add("show");
  } else {
    floatTop.classList.remove("show");
  }
});

floatTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => {
  observer.observe(el);
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((node) => node.classList.remove("active"));
    chip.classList.add("active");
    renderEvents();
  });
});

searchInput.addEventListener("input", renderEvents);
sortSelect.addEventListener("change", renderEvents);

cardsContainer.addEventListener("click", (event) => {
  const target = event.target.closest("[data-favorite]");
  if (!target) {
    return;
  }

  const id = target.getAttribute("data-favorite");
  if (!id) {
    return;
  }

  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
  } else {
    favoriteIds.add(id);
  }

  localStorage.setItem(favoritesKey, JSON.stringify([...favoriteIds]));
  renderEvents();
});

const updateCounter = () => {
  messageCounter.textContent = `${messageInput.value.length} / 260`;
};

messageInput.addEventListener("input", updateCounter);
updateCounter();

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formMessage.textContent = "Please complete all fields correctly.";
    formMessage.style.color = "#cc3f50";
    return;
  }

  formMessage.textContent = "Message sent successfully in demo mode.";
  formMessage.style.color = "#1b9a59";
  contactForm.reset();
  updateCounter();
});

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => navObserver.observe(section));
}

const updateScrollUi = () => {
  floatTop.classList.toggle("show", window.scrollY > 320);
};

window.addEventListener("scroll", updateScrollUi, { passive: true });
updateScrollUi();

floatTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

currentYear.textContent = String(new Date().getFullYear());

renderEvents();
setInterval(updateCountdownNodes, 60 * 1000);
revealNow(document.querySelectorAll(".hero-layout.reveal, .workflow-card.reveal, .board-preview.reveal, .tile.reveal, .contact-form.reveal"));