const sampleEvents = [
  {
    id: "evt-001",
    title: "AI & Future Panel",
    type: "talk",
    dateLabel: "March 31, 16:00",
    startsAt: "2026-03-31T16:00:00+01:00",
    location: "Auditorium A",
    description: "Industry leaders discuss the impact of AI on society.",
    capacity: 150,
    reserved: 120
  },
  {
    id: "evt-002",
    title: "WebDev Bootcamp",
    type: "workshop",
    dateLabel: "April 2, 10:00",
    startsAt: "2026-04-02T10:00:00+01:00",
    location: "Lab 3",
    description: "Hands-on session building modern web apps without frameworks.",
    capacity: 40,
    reserved: 40
  },
  {
    id: "evt-003",
    title: "Startup Mixer",
    type: "network",
    dateLabel: "April 5, 18:30",
    startsAt: "2026-04-05T18:30:00+01:00",
    location: "Student Hub",
    description: "Connect with campus founders and local investors.",
    capacity: 80,
    reserved: 60
  },
  {
    id: "evt-004",
    title: "Cybersecurity 101",
    type: "workshop",
    dateLabel: "March 29, 14:00",
    startsAt: "2026-03-29T14:00:00+01:00",
    location: "Lab 2",
    description: "Basics of network defense and personal security.",
    capacity: 35,
    reserved: 15
  },
  {
    id: "evt-005",
    title: "Alumni Stories",
    type: "talk",
    dateLabel: "April 10, 15:00",
    startsAt: "2026-04-10T15:00:00+01:00",
    location: "Main Hall",
    description: "Successful graduates share their post-graduation journeys.",
    capacity: 200,
    reserved: 190
  }
];

const state = {
  events: [],
  favorites: new Set(),
  filters: { text: "", type: "all" },
  sort: "date-asc",
  theme: "light"
};

const els = {
  themeToggle: document.getElementById('theme-toggle'),
  themeText: document.querySelector('.theme-text'),
  menuBtn: document.getElementById('mobile-menu-btn'),
  mobileDrawer: document.getElementById('mobile-drawer'),
  eventsGrid: document.getElementById('events-grid'),
  emptyState: document.getElementById('empty-state'),
  searchInput: document.getElementById('search-input'),
  sortSelect: document.getElementById('sort-select'),
  filterChips: document.querySelectorAll('.chip'),
  kpiTotal: document.getElementById('kpi-total'),
  kpiSeats: document.getElementById('kpi-seats'),
  kpiFull: document.getElementById('kpi-full'),
  backToTop: document.getElementById('back-to-top'),
  form: document.getElementById('contact-form'),
  messageInput: document.getElementById('message'),
  charCount: document.getElementById('char-count'),
  formSuccess: document.getElementById('form-success'),
  navLinks: document.querySelectorAll('.nav-link, .mobile-nav-link')
};

const starIconEmpty = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
const starIconFilled = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;

function init() {
  initTheme();
  loadStoredData();
  validateData();
  setupEventListeners();
  setupIntersectionObserver();
  render();
  setInterval(updateTimers, 60000);
}

function loadStoredData() {
  try {
    const storedFavs = localStorage.getItem('favoriteEvents');
    if (storedFavs) {
      state.favorites = new Set(JSON.parse(storedFavs));
    }
  } catch (e) { console.error("Failed to load favorites", e); }
}

function saveFavorites() {
  localStorage.setItem('favoriteEvents', JSON.stringify([...state.favorites]));
}

function validateData() {
  state.events = sampleEvents.map(evt => {
    const cap = Math.max(0, evt.capacity);
    const res = Math.max(0, Math.min(evt.reserved, cap));
    return { ...evt, capacity: cap, reserved: res };
  });
}

function render() {
  let filtered = state.events.filter(evt => {
    const lowerText = state.filters.text.toLowerCase();
    const textMatch = !lowerText || 
      evt.title.toLowerCase().includes(lowerText) ||
      evt.location.toLowerCase().includes(lowerText) ||
      evt.description.toLowerCase().includes(lowerText) ||
      evt.type.toLowerCase().includes(lowerText);
    
    const typeMatch = state.filters.type === 'all' || 
      (state.filters.type === 'favorites' && state.favorites.has(evt.id)) ||
      evt.type === state.filters.type;
      
    return textMatch && typeMatch;
  });

  filtered.sort((a, b) => {
    const timeA = new Date(a.startsAt).getTime();
    const timeB = new Date(b.startsAt).getTime();
    const seatsA = a.capacity - a.reserved;
    const seatsB = b.capacity - b.reserved;
    switch(state.sort) {
      case 'date-asc': return timeA - timeB;
      case 'cap-asc': return a.capacity - b.capacity;
      case 'seats-asc': return seatsA - seatsB;
      case 'type-asc': return a.type.localeCompare(b.type);
      default: return 0;
    }
  });

  updateKPIs(filtered);

  if (filtered.length === 0) {
    els.eventsGrid.innerHTML = '';
    els.emptyState.classList.remove('display-none');
  } else {
    els.emptyState.classList.add('display-none');
    els.eventsGrid.innerHTML = filtered.map(createCardHTML).join('');
  }
}

function createCardHTML(evt) {
  const isFav = state.favorites.has(evt.id);
  const seatsLeft = evt.capacity - evt.reserved;
  const occPct = evt.capacity === 0 ? 100 : (evt.reserved / evt.capacity) * 100;
  
  let statusClass = 'seat-status-open';
  let fillClass = 'fill-green';
  let statusText = 'Open';
  
  if (seatsLeft === 0) {
    statusClass = 'seat-status-full';
    fillClass = 'fill-red';
    statusText = 'Full';
  } else if (occPct >= 80) {
    statusClass = 'seat-status-almost';
    fillClass = 'fill-yellow';
    statusText = 'Almost full';
  }

  const timerText = getCountdownText(evt.startsAt);

  return `
    <article class="event-card">
      <div class="card-head">
        <h3 class="card-title">${escapeHTML(evt.title)}</h3>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${evt.id}" aria-label="Toggle favorite">
          ${isFav ? starIconFilled : starIconEmpty}
        </button>
      </div>
      <div class="card-meta">
        <span>${escapeHTML(evt.dateLabel)}</span>
        <span>${escapeHTML(evt.location)}</span>
      </div>
      <div class="badge-row">
        <span class="badge badge-type">${escapeHTML(evt.type)}</span>
        <span class="badge badge-timer" data-time="${evt.startsAt}">${timerText}</span>
      </div>
      <p class="card-desc">${escapeHTML(evt.description)}</p>
      <div class="seat-tracking">
        <div class="seat-header">
          <span>Reserved ${evt.reserved}/${evt.capacity}</span>
          <span class="${statusClass}">${statusText}</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${occPct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill ${fillClass}" style="width: ${occPct}%"></div>
        </div>
      </div>
    </article>
  `;
}

function updateKPIs(events) {
  els.kpiTotal.textContent = events.length;
  let totalSeats = 0, nearFull = 0;
  
  events.forEach(evt => {
    totalSeats += (evt.capacity - evt.reserved);
    const occPct = evt.capacity === 0 ? 100 : (evt.reserved / evt.capacity) * 100;
    if (occPct >= 80) nearFull++;
  });
  
  els.kpiSeats.textContent = totalSeats;
  els.kpiFull.textContent = nearFull;
}

function updateTimers() {
  document.querySelectorAll('.badge-timer').forEach(t => {
    t.textContent = getCountdownText(t.getAttribute('data-time'));
  });
}

function getCountdownText(isoStr) {
  const diff = new Date(isoStr).getTime() - new Date().getTime();
  if (diff <= 0) return "Started or completed";
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return `Starts in ${d}d ${h}h`;
}

function setupEventListeners() {
  let debounceTimeout;
  els.searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      state.filters.text = e.target.value;
      render();
    }, 300);
  });

  els.filterChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      els.filterChips.forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      state.filters.type = e.target.getAttribute('data-filter');
      render();
    });
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });

  els.eventsGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('.fav-btn');
    if (favBtn) {
      const id = favBtn.getAttribute('data-id');
      state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
      saveFavorites();
      
      if (state.filters.type === 'favorites') {
        render();
      } else {
        favBtn.classList.toggle('active');
        favBtn.innerHTML = state.favorites.has(id) ? starIconFilled : starIconEmpty;
      }
    }
  });

  els.themeToggle.addEventListener('click', () => setTheme(state.theme === 'light' ? 'dark' : 'light'));

  els.menuBtn.addEventListener('click', () => {
    els.mobileDrawer.classList.toggle('open');
    els.menuBtn.setAttribute('aria-expanded', els.mobileDrawer.classList.contains('open'));
  });

  els.mobileDrawer.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') els.mobileDrawer.classList.remove('open');
  });

  window.addEventListener('scroll', () => {
    els.backToTop.classList.toggle('visible', window.scrollY > 320);
    
    let current = '';
    document.querySelectorAll('section').forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
    });

    els.navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href').substring(1) === current);
    });
  }, { passive: true });

  els.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  els.messageInput.addEventListener('input', (e) => els.charCount.textContent = e.target.value.length);

  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
      els.formSuccess.classList.remove('display-none');
      els.form.reset();
      els.charCount.textContent = '0';
      setTimeout(() => els.formSuccess.classList.add('display-none'), 5000);
    }
  });

  // Handle forms removing error class and text on focus
  const fields = ['name', 'email', 'topic', 'message'];
  fields.forEach(f => {
    const input = document.getElementById(f);
    input.addEventListener('input', () => {
      input.classList.remove('input-error');
      document.getElementById(`${f}-error`).textContent = '';
    });
  });
}

function validateForm() {
  let isValid = true;
  ['name', 'email', 'topic', 'message'].forEach(f => {
    const input = document.getElementById(f);
    const errorEl = document.getElementById(`${f}-error`);
    
    if (!input.checkValidity()) {
      isValid = false;
      input.classList.add('input-error');
      if (input.validity.valueMissing) errorEl.textContent = 'This field is required';
      else if (input.validity.typeMismatch) errorEl.textContent = 'Please enter a valid value';
      else if (input.validity.tooShort) errorEl.textContent = `Minimum length is ${input.minLength}`;
    }
  });
  return isValid;
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) setTheme(saved);
  else setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  els.themeText.textContent = theme === 'light' ? 'Dark' : 'Light';
}

function setupIntersectionObserver() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function escapeHTML(str) {
  const p = document.createElement('p');
  p.appendChild(document.createTextNode(str));
  return p.innerHTML;
}

document.addEventListener('DOMContentLoaded', init);
