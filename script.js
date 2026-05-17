/**
 * When My Train — script.js
 * Pure JS: search, filter, history, typing animation
 */

// =============================================
// LOCAL TRAIN DATA
// =============================================
const TRAINS = [
  {
    train_name: "Kovai Express",
    train_number: "12675",
    from: "Salem",
    to: "Chennai",
    departure: "10:00 PM",
    arrival: "4:00 AM",
    duration: "6h 00m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22","2026-05-23"],
    departure_time: "22:00"
  },
  {
    train_name: "Shatabdi Express",
    train_number: "12027",
    from: "Chennai",
    to: "Coimbatore",
    departure: "6:00 AM",
    arrival: "12:20 PM",
    duration: "6h 20m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "06:00"
  },
  {
    train_name: "Rajdhani Express",
    train_number: "12431",
    from: "Delhi",
    to: "Mumbai",
    departure: "4:55 PM",
    arrival: "8:35 AM",
    duration: "15h 40m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "16:55"
  },
  {
    train_name: "Duronto Express",
    train_number: "12213",
    from: "Mumbai",
    to: "Delhi",
    departure: "11:10 PM",
    arrival: "2:00 PM",
    duration: "14h 50m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20"],
    departure_time: "23:10"
  },
  {
    train_name: "Mysuru Express",
    train_number: "12007",
    from: "Chennai",
    to: "Mysuru",
    departure: "6:20 AM",
    arrival: "1:40 PM",
    duration: "7h 20m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "06:20"
  },
  {
    train_name: "Intercity Express",
    train_number: "12083",
    from: "Coimbatore",
    to: "Chennai",
    departure: "7:30 AM",
    arrival: "1:15 PM",
    duration: "5h 45m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "07:30"
  },
  {
    train_name: "Bangalore Express",
    train_number: "12657",
    from: "Chennai",
    to: "Bangalore",
    departure: "11:00 PM",
    arrival: "5:00 AM",
    duration: "6h 00m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "23:00"
  },
  {
    train_name: "Vaigai Express",
    train_number: "12635",
    from: "Chennai",
    to: "Madurai",
    departure: "12:30 PM",
    arrival: "7:45 PM",
    duration: "7h 15m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "12:30"
  },
  {
    train_name: "Garib Rath Express",
    train_number: "12909",
    from: "Mumbai",
    to: "Bangalore",
    departure: "6:45 PM",
    arrival: "8:15 AM",
    duration: "13h 30m",
    available_dates: ["2026-05-17","2026-05-19","2026-05-21","2026-05-23"],
    departure_time: "18:45"
  },
  {
    train_name: "Navjeevan Express",
    train_number: "19036",
    from: "Ahmedabad",
    to: "Chennai",
    departure: "9:15 AM",
    arrival: "7:45 AM",
    duration: "46h 30m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19"],
    departure_time: "09:15"
  },
  {
    train_name: "Nilgiri Express",
    train_number: "12671",
    from: "Chennai",
    to: "Coimbatore",
    departure: "8:15 PM",
    arrival: "2:10 AM",
    duration: "5h 55m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "20:15"
  },
  {
    train_name: "Salem Express",
    train_number: "12677",
    from: "Chennai",
    to: "Salem",
    departure: "9:15 PM",
    arrival: "3:00 AM",
    duration: "5h 45m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "21:15"
  },
  {
    train_name: "Nellai Express",
    train_number: "12637",
    from: "Chennai",
    to: "Tirunelveli",
    departure: "6:45 PM",
    arrival: "4:30 AM",
    duration: "9h 45m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "18:45"
  },
  {
    train_name: "Pandian Express",
    train_number: "12667",
    from: "Chennai",
    to: "Madurai",
    departure: "9:30 PM",
    arrival: "4:45 AM",
    duration: "7h 15m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "21:30"
  },
  {
    train_name: "Brindavan Express",
    train_number: "12639",
    from: "Chennai",
    to: "Bangalore",
    departure: "7:50 AM",
    arrival: "1:40 PM",
    duration: "5h 50m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "07:50"
  },
  {
    train_name: "Yercaud Express",
    train_number: "16180",
    from: "Salem",
    to: "Bangalore",
    departure: "5:30 AM",
    arrival: "11:20 AM",
    duration: "5h 50m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21","2026-05-22"],
    departure_time: "05:30"
  },
  {
    train_name: "Kanyakumari Express",
    train_number: "16381",
    from: "Mumbai",
    to: "Kanyakumari",
    departure: "12:45 PM",
    arrival: "6:20 AM",
    duration: "41h 35m",
    available_dates: ["2026-05-17","2026-05-19","2026-05-21"],
    departure_time: "12:45"
  },
  {
    train_name: "Coimbatore Express",
    train_number: "12243",
    from: "Coimbatore",
    to: "Chennai",
    departure: "10:45 PM",
    arrival: "4:30 AM",
    duration: "5h 45m",
    available_dates: ["2026-05-17","2026-05-18","2026-05-19","2026-05-20","2026-05-21"],
    departure_time: "22:45"
  }
];

// =============================================
// DOM REFERENCES
// =============================================
const fromInput      = document.getElementById("fromStation");
const toInput        = document.getElementById("toStation");
const dateInput      = document.getElementById("journeyDate");
const timeInput      = document.getElementById("journeyTime");
const searchBtn      = document.getElementById("searchBtn");
const swapBtn        = document.getElementById("swapBtn");
const loaderSection  = document.getElementById("loaderSection");
const resultsSection = document.getElementById("resultsSection");
const resultsGrid    = document.getElementById("resultsGrid");
const resultsTitle   = document.getElementById("resultsTitle");
const resultsCount   = document.getElementById("resultsCount");
const emptyState     = document.getElementById("emptyState");
const recentSection  = document.getElementById("recentSection");
const recentList     = document.getElementById("recentList");
const historyToggle  = document.getElementById("historyToggle");

// =============================================
// SET DEFAULT DATE TO TODAY
// =============================================
const today = new Date().toISOString().split("T")[0];
dateInput.value = today;

// =============================================
// TYPING ANIMATION FOR HERO TITLE
// =============================================
const typingEl   = document.getElementById("typingText");
const phrases    = [
  "Find Your Train.",
  "Plan Your Journey.",
  "Travel Smarter.",
  "Never Miss a Train."
];
let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[phraseIdx];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typingEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }

  let delay = isDeleting ? 50 : 80;

  if (!isDeleting && charIdx === current.length) {
    delay = 1800; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx  = (phraseIdx + 1) % phrases.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();

// =============================================
// SWAP BUTTON
// =============================================
swapBtn.addEventListener("click", () => {
  const temp  = fromInput.value;
  fromInput.value = toInput.value;
  toInput.value   = temp;
});

// =============================================
// SEARCH HISTORY (localStorage)
// =============================================
const HISTORY_KEY = "wmt_recent_routes";
const MAX_HISTORY = 6;

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToHistory(from, to, date) {
  if (!from || !to) return;
  let history = getHistory();
  const key = `${from.trim()}→${to.trim()}`;
  // Remove duplicate
  history = history.filter(h => h.key !== key);
  history.unshift({ key, from: from.trim(), to: to.trim(), date });
  if (history.length > MAX_HISTORY) history = history.slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function renderHistory() {
  const history = getHistory();
  if (!history.length) {
    recentSection.style.display = "none";
    return;
  }
  recentSection.style.display = "";
  recentList.innerHTML = history.map(h => `
    <button class="recent-chip" data-from="${h.from}" data-to="${h.to}">
      <span class="chip-icon">🕒</span>
      ${h.from} → ${h.to}
    </button>
  `).join("");

  recentList.querySelectorAll(".recent-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      fromInput.value = chip.dataset.from;
      toInput.value   = chip.dataset.to;
      fromInput.focus();
    });
  });
}

historyToggle.addEventListener("click", () => {
  renderHistory();
  if (recentSection.style.display === "none" || !recentSection.style.display) {
    recentSection.style.display = "";
    historyToggle.classList.add("active");
  } else {
    recentSection.style.display = "none";
    historyToggle.classList.remove("active");
  }
});

// =============================================
// TIME COMPARISON HELPER
// "HH:MM" strings → comparable integers
// =============================================
function timeToMins(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

// =============================================
// SEARCH & FILTER
// =============================================
function searchTrains() {
  const from = fromInput.value.trim().toLowerCase();
  const to   = toInput.value.trim().toLowerCase();
  const date = dateInput.value;        // "YYYY-MM-DD"
  const time = timeInput.value;        // "HH:MM" or ""

  // Validate: at least from & to required
  if (!from || !to) {
    shakeInput(!from ? fromInput : toInput);
    return;
  }

  // Save to history
  saveToHistory(fromInput.value, toInput.value, date);

  // Show loader, hide previous results
  showLoader(true);

  // Simulate a short loading delay for UX
  setTimeout(() => {
    const results = TRAINS.filter(train => {
      const fromMatch = train.from.toLowerCase().includes(from);
      const toMatch   = train.to.toLowerCase().includes(to);

      // Date filter — if date is provided
      let dateMatch = true;
      if (date) {
        dateMatch = train.available_dates.includes(date);
      }

      // Time filter — if time is provided, show trains departing at or after
      let timeMatch = true;
      if (time) {
        timeMatch = timeToMins(train.departure_time) >= timeToMins(time);
      }

      return fromMatch && toMatch && dateMatch && timeMatch;
    });

    showLoader(false);
    renderResults(results, date);
    renderHistory(); // refresh recent panel
  }, 900);
}

// =============================================
// RENDER RESULTS
// =============================================
function renderResults(trains, selectedDate) {
  resultsGrid.innerHTML = "";

  if (!trains.length) {
    resultsSection.style.display = "none";
    emptyState.style.display = "";
    return;
  }

  emptyState.style.display = "none";
  resultsSection.style.display = "";
  resultsCount.textContent = `${trains.length} Train${trains.length > 1 ? "s" : ""} Found`;

  const routeLabel = `${fromInput.value} → ${toInput.value}`;
  resultsTitle.textContent = `Results: ${routeLabel}`;

  trains.forEach((train, i) => {
    const card = document.createElement("div");
    card.className = "train-card";
    card.style.animationDelay = `${i * 80}ms`;

    const isDateAvail = !selectedDate || train.available_dates.includes(selectedDate);
    const availTag = isDateAvail
      ? `<span class="avail-tag avail">✓ Available</span>`
      : `<span class="avail-tag unavail">✗ Full</span>`;

    const displayDate = selectedDate
      ? formatDate(selectedDate)
      : "Any Date";

    card.innerHTML = `
      <div class="card-header">
        <span class="train-name">🚆 ${train.train_name}</span>
        <span class="train-badge">#${train.train_number}</span>
      </div>
      <div class="card-body">
        <div class="route-display">
          <div class="station-block">
            <div class="station-time">${train.departure}</div>
            <div class="station-name">${train.from}</div>
          </div>
          <div class="journey-line">
            <span class="duration-badge">${train.duration}</span>
            <div class="line-track">
              <div class="dot"></div>
              <div class="dashes"></div>
              <div class="train-icon-mid">🚂</div>
              <div class="dashes"></div>
              <div class="dot"></div>
            </div>
          </div>
          <div class="station-block right">
            <div class="station-time">${train.arrival}</div>
            <div class="station-name">${train.to}</div>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <div class="date-info">
          📅 <span>${displayDate}</span>
        </div>
        ${availTag}
      </div>
    `;

    resultsGrid.appendChild(card);
  });
}

// =============================================
// UTILITIES
// =============================================
function showLoader(state) {
  loaderSection.style.display  = state ? "flex" : "none";
  resultsSection.style.display = state ? "none" : "";
  emptyState.style.display     = "none";
  if (state) resultsSection.style.display = "none";
}

function formatDate(dateStr) {
  if (!dateStr) return "Any Date";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function shakeInput(el) {
  el.style.animation = "none";
  el.style.borderColor = "var(--accent-red)";
  el.style.boxShadow  = "0 0 0 3px rgba(255,68,68,0.15)";
  el.focus();
  setTimeout(() => {
    el.style.borderColor = "";
    el.style.boxShadow  = "";
  }, 1500);
}

// =============================================
// EVENT LISTENERS
// =============================================
searchBtn.addEventListener("click", searchTrains);

// Allow Enter key to trigger search
[fromInput, toInput, dateInput, timeInput].forEach(el => {
  el.addEventListener("keydown", e => {
    if (e.key === "Enter") searchTrains();
  });
});

// =============================================
// INIT
// =============================================
// Show history if exists
renderHistory();
if (getHistory().length) {
  recentSection.style.display = "";
}
