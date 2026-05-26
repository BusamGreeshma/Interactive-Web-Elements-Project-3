// Venture India: Interactive Travel Planner & Budget Dashboard Logic

// Destination Presets Database
const DEST_PRESETS = {
  "ooty-kodaikanal": {
    name: "Ooty & Kodaikanal Hills",
    themeClass: "theme-ooty-kodaikanal",
    budget: 25000,
    expenses: [
      { id: "e1", name: "Cab from Bangalore to Ooty", amount: 6000, category: "flights" },
      { id: "e2", name: "Ooty Resort Stay (2 Nights)", amount: 8000, category: "hotels" },
      { id: "e3", name: "Kodaikanal Lakeview Cottage (1 Night)", amount: 4500, category: "hotels" },
      { id: "e4", name: "Famous Ooty Homemade Chocolates", amount: 1500, category: "shopping" },
      { id: "e5", name: "Dining at Ooty Heritage Club", amount: 2000, category: "food" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "09:00 AM", name: "Arrive in Ooty & check in to resort", cost: 0, done: true },
        { id: "a2", time: "02:00 PM", name: "Walk through Government Botanical Garden", cost: 100, done: false },
        { id: "a3", time: "05:00 PM", name: "Boating & cycling around Ooty Lake", cost: 350, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "09:30 AM", name: "Panoramic views from Doddabetta Peak", cost: 50, done: false },
        { id: "a5", time: "01:30 PM", name: "Explore Pykara Lake, Dam & Waterfalls", cost: 200, done: false },
        { id: "a6", time: "06:00 PM", name: "Chocolates & spices shopping on Commercial Rd", cost: 1200, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "08:00 AM", name: "Scenic drive to Kodaikanal (Western Ghats)", cost: 3000, done: false },
        { id: "a8", time: "03:00 PM", name: "Walk down Coaker's Walk (Misty Cliffs)", cost: 50, done: false },
        { id: "a9", time: "05:30 PM", name: "Sunset pedal boating at Kodaikanal Lake", cost: 300, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Warm Woolen Sweater / Jacket", category: "clothes", checked: true },
      { id: "p2", name: "Comfortable trekking / walking shoes", category: "clothes", checked: true },
      { id: "p3", name: "Umbrella (for sudden mountain mist/drizzle)", category: "gear", checked: false },
      { id: "p4", name: "Camera with extra memory card", category: "gear", checked: false },
      { id: "p5", name: "Lip balm & cold cream", category: "toiletries", checked: false },
      { id: "p6", name: "Hotel & Cab booking vouchers", category: "docs", checked: true }
    ]
  },
  "temples": {
    name: "Majestic Temples Trail",
    themeClass: "theme-temples",
    budget: 30000,
    expenses: [
      { id: "e1", name: "Train Ticket (Chennai to Madurai)", amount: 1800, category: "flights" },
      { id: "e2", name: "Heritage Hotel Stay in Madurai", amount: 5500, category: "hotels" },
      { id: "e3", name: "Temple Tour Guide & Puja Offerings", amount: 2000, category: "activities" },
      { id: "e4", name: "Thanjavur Bronze Art Plates & Dolls", amount: 4500, category: "shopping" },
      { id: "e5", name: "Traditional Meals on Banana Leaves", amount: 1200, category: "food" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "08:00 AM", name: "Arrive in Madurai, traditional breakfast", cost: 200, done: true },
        { id: "a2", time: "10:30 AM", name: "Madurai Meenakshi Amman Temple Darshan", cost: 100, done: false },
        { id: "a3", time: "05:00 PM", name: "Thirumalai Nayakkar Palace light & sound show", cost: 150, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "08:30 AM", name: "Travel to temple town Thanjavur", cost: 1800, done: false },
        { id: "a5", time: "02:30 PM", name: "Tour Brihadisvara Temple (UNESCO Big Temple)", cost: 0, done: false },
        { id: "a6", time: "05:30 PM", name: "Visit Thanjavur Palace Museum & art galleries", cost: 100, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "07:00 AM", name: "Drive to sacred Rameswaram Island", cost: 3000, done: false },
        { id: "a8", time: "11:00 AM", name: "Ramanathaswamy Temple Holy Bath (22 Wells)", cost: 250, done: false },
        { id: "a9", time: "04:00 PM", name: "Drive to ghost town Dhanushkodi (Land's End)", cost: 1000, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Traditional Indian attire (Kurta/Dhoti/Sari)", category: "clothes", checked: true },
      { id: "p2", name: "Slip-on sandals (easy to remove at temples)", category: "clothes", checked: false },
      { id: "p3", name: "Hand sanitizer & wipes", category: "toiletries", checked: false },
      { id: "p4", name: "Aadhaar Card / ID Proof (Needed for temple lines)", category: "docs", checked: true },
      { id: "p5", name: "Cash in low denominations (for donation/shops)", category: "docs", checked: false }
    ]
  },
  "golden-triangle": {
    name: "Golden Triangle India",
    themeClass: "theme-golden-triangle",
    budget: 45000,
    expenses: [
      { id: "e1", name: "Flight to New Delhi", amount: 7500, category: "flights" },
      { id: "e2", name: "Agra Hotel Stay near Taj Mahal", amount: 3800, category: "hotels" },
      { id: "e3", name: "Jaipur Heritage Haveli Booking", amount: 6500, category: "hotels" },
      { id: "e4", name: "Taj Mahal & Red Fort Entry Fees", amount: 1500, category: "activities" },
      { id: "e5", name: "Jaipur Block-print Textiles & Jutis", amount: 4800, category: "shopping" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "09:30 AM", name: "Arrive in Delhi, tour Qutub Minar & India Gate", cost: 500, done: true },
        { id: "a2", time: "02:00 PM", name: "Rickshaw ride in busy Chandni Chowk bazaar", cost: 250, done: false },
        { id: "a3", time: "05:00 PM", name: "Drive to Agra via Yamuna Expressway", cost: 2500, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "06:00 AM", name: "Sunrise visit to the iconic Taj Mahal", cost: 1100, done: false },
        { id: "a5", time: "11:30 AM", name: "Explore grand Red Agra Fort", cost: 600, done: false },
        { id: "a6", time: "03:00 PM", name: "Drive to Jaipur Pink City via Fatehpur Sikri", cost: 3500, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "09:00 AM", name: "Jeep ride up to historic Amber Fort", cost: 800, done: false },
        { id: "a8", time: "02:00 PM", name: "See Hawa Mahal & explore Jaipur City Palace", cost: 700, done: false },
        { id: "a9", time: "06:30 PM", name: "Dinner & cultural show at Chokhi Dhani village", cost: 1200, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Sunscreen lotion SPF 50+", category: "toiletries", checked: true },
      { id: "p2", name: "Light cotton breathable garments", category: "clothes", checked: true },
      { id: "p3", name: "Sunglasses & wide sun hat", category: "gear", checked: false },
      { id: "p4", name: "Comfortable sneakers for fort walking", category: "clothes", checked: false },
      { id: "p5", name: "E-tickets printed / on phone", category: "docs", checked: true }
    ]
  },
  "kerala": {
    name: "Lush Kerala Escape",
    themeClass: "theme-kerala",
    budget: 40000,
    expenses: [
      { id: "e1", name: "Kochi Airport Taxi Transfers", amount: 2500, category: "flights" },
      { id: "e2", name: "Munnar Tea Valley Treehouse Stay", amount: 9000, category: "hotels" },
      { id: "e3", name: "Alleppey Backwaters Houseboat Booking", amount: 11000, category: "hotels" },
      { id: "e4", name: "Kathakali Art Center Show Tickets", amount: 1000, category: "activities" },
      { id: "e5", name: "Pure Spices, Tea & Sandalwood oil", amount: 3500, category: "shopping" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "09:00 AM", name: "Arrive in Kochi, drive to Munnar Hills", cost: 3000, done: true },
        { id: "a2", time: "03:30 PM", name: "Walk through Lockhart Tea Plantation", cost: 150, done: false },
        { id: "a3", time: "06:30 PM", name: "Traditional Kerala Ayurvedic Massage", cost: 2000, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "08:30 AM", name: "Drive to Alleppey Houseboat boarding point", cost: 2800, done: false },
        { id: "a5", time: "12:30 PM", name: "Check-in & cruise through backwater canals", cost: 0, done: false },
        { id: "a6", time: "07:00 PM", name: "Seafood dinner & overnight on houseboat", cost: 500, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "09:00 AM", name: "Drive to historic Fort Kochi beach town", cost: 1500, done: false },
        { id: "a8", time: "11:30 AM", name: "See Chinese Fishing Nets & Dutch Palace", cost: 100, done: false },
        { id: "a9", time: "04:30 PM", name: "Souvenir shopping at Fort Kochi Jew Town", cost: 1000, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Mosquito repellent roll-on", category: "toiletries", checked: true },
      { id: "p2", name: "Light linen / cotton pants", category: "clothes", checked: true },
      { id: "p3", name: "Folding umbrella (tropical shower protection)", category: "gear", checked: false },
      { id: "p4", name: "Power bank for camera/phone charging", category: "gear", checked: false },
      { id: "p5", name: "Personal prescription medicines", category: "toiletries", checked: true }
    ]
  },
  "ladakh": {
    name: "Ladakh Mountain Adventure",
    themeClass: "theme-ladakh",
    budget: 60000,
    expenses: [
      { id: "e1", name: "Flights (Delhi - Leh - Delhi)", amount: 15000, category: "flights" },
      { id: "e2", name: "Leh Guesthouse & Hunder Camps", amount: 11000, category: "hotels" },
      { id: "e3", name: "Inner Line Permit & Environment Fees", amount: 1200, category: "docs" },
      { id: "e4", name: "Private 4x4 Cab Charter (3 Days)", amount: 17500, category: "flights" },
      { id: "e5", name: "Pashmina Shawl & Tibetan Artifacts", amount: 5000, category: "shopping" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "08:00 AM", name: "Fly into Leh (3,500m), REST for acclimatization", cost: 0, done: true },
        { id: "a2", time: "04:30 PM", name: "Climb to Shanti Stupa for evening mountain views", cost: 50, done: false },
        { id: "a3", time: "07:30 PM", name: "Hot Tibetan Thukpa & Momo dinner at Leh Market", cost: 400, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "07:30 AM", name: "Drive to Nubra Valley via Khardung La Pass", cost: 0, done: false },
        { id: "a5", time: "03:00 PM", name: "Double-humped Camel Ride at Hunder Dunes", cost: 350, done: false },
        { id: "a6", time: "06:30 PM", name: "Camping under cold starry sky in Nubra", cost: 0, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "06:30 AM", name: "Drive to Pangong Lake (High Altitude Lake)", cost: 0, done: false },
        { id: "a8", time: "11:30 AM", name: "Walk & photos along the shore of Pangong Lake", cost: 200, done: false },
        { id: "a9", time: "02:30 PM", name: "Drive back to Leh via Chang La Pass", cost: 0, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Heavy Down Jacket (Wind/Snowproof)", category: "clothes", checked: true },
      { id: "p2", name: "Thermal Innerwear Set", category: "clothes", checked: true },
      { id: "p3", name: "Diamox Tablet (Acclimatization support)", category: "toiletries", checked: true },
      { id: "p4", name: "Inner Line Permit copies", category: "docs", checked: false },
      { id: "p5", name: "Woolen beanie, gloves & scarf", category: "clothes", checked: false }
    ]
  },
  "goa": {
    name: "Goa Coastal Escape",
    themeClass: "theme-goa",
    budget: 30000,
    expenses: [
      { id: "e1", name: "Scooter rental & fuel for 3 days", amount: 1500, category: "flights" },
      { id: "e2", name: "Beachside Boutique Resort in Calangute", amount: 9500, category: "hotels" },
      { id: "e3", name: "Scuba diving & banana boat adventure", amount: 4800, category: "activities" },
      { id: "e4", name: "Cashew nuts & local Goan feni", amount: 2000, category: "shopping" },
      { id: "e5", name: "Dinner & drinks at Curlies, Anjuna", amount: 2500, category: "food" }
    ],
    itinerary: {
      "Day 1": [
        { id: "a1", time: "11:00 AM", name: "Arrive in Goa, pick up scooter rental", cost: 0, done: true },
        { id: "a2", time: "03:00 PM", name: "Check-in at hotel, beach sunbathing", cost: 0, done: false },
        { id: "a3", time: "06:30 PM", name: "Sunset party at Thalassa cliffside restaurant", cost: 1800, done: false }
      ],
      "Day 2": [
        { id: "a4", time: "08:00 AM", name: "Snorkeling & boat cruise to Grand Island", cost: 0, done: false },
        { id: "a5", time: "04:30 PM", name: "Visit historic Aguada Fort & lighthouse", cost: 200, done: false },
        { id: "a6", time: "08:30 PM", name: "Mandovi river luxury dinner cruise", cost: 2500, done: false }
      ],
      "Day 3": [
        { id: "a7", time: "09:30 AM", name: "Heritage walk in Fontainhas Latin Quarter", cost: 100, done: false },
        { id: "a8", time: "01:00 PM", name: "Spice Plantation tour & buffet lunch", cost: 600, done: false },
        { id: "a9", time: "05:00 PM", name: "Flea market shopping at Anjuna / Panaji", cost: 1200, done: false }
      ]
    },
    packing: [
      { id: "p1", name: "Swimwear / Quick dry clothes", category: "clothes", checked: true },
      { id: "p2", name: "Sunscreen lotion SPF 50", category: "toiletries", checked: false },
      { id: "p3", name: "Sunglasses & flip-flops", category: "clothes", checked: true },
      { id: "p4", name: "Waterproof dry bag for boat rides", category: "gear", checked: false },
      { id: "p5", name: "Driving license (for renting scooters)", category: "docs", checked: true }
    ]
  }
};

// Exchange Rates relative to 1 INR
const EXCHANGE_RATES = {
  INR: 1.0,
  USD: 0.012,
  EUR: 0.011
};

const CURRENCY_SYMBOLS = {
  INR: "₹",
  USD: "$",
  EUR: "€"
};

// Global App State
let appState = {
  preset: "ooty-kodaikanal",
  title: "My India Adventure",
  budget: 25000,
  expenses: [],
  itinerary: {},
  packing: [],
  activeDay: "Day 1",
  currency: "INR",
  packingFilter: "all"
};

// DOM References
const tripTitleInput = document.getElementById("trip-title-input");
const totalBudgetInput = document.getElementById("total-budget-input");
const budgetPrefix = document.getElementById("budget-prefix");
const spentValue = document.getElementById("spent-value");
const remainingValue = document.getElementById("remaining-value");
const chartCenterValue = document.getElementById("chart-center-value");
const chartCenterLabel = document.getElementById("chart-center-label");
const donutChart = document.getElementById("expense-donut");
const expenseListContainer = document.getElementById("expense-list-container");
const packingListContainer = document.getElementById("packing-list-container");
const packingProgressText = document.getElementById("packing-progress-text");
const packingProgressPercent = document.getElementById("packing-progress-percent");
const packingProgressBar = document.getElementById("packing-progress-bar");
const timelineContainer = document.getElementById("timeline-container");
const itineraryTabs = document.getElementById("itinerary-tabs");
const presetsGrid = document.getElementById("presets-grid");
const clearAllBtn = document.getElementById("clear-all-btn");

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  loadSavedState();
  setupEventListeners();
  applyPresetTheme(appState.preset);
  renderAll();
});

// Load state from localStorage or initialize with default preset
function loadSavedState() {
  const saved = localStorage.getItem("venture_india_planner");
  if (saved) {
    try {
      appState = JSON.parse(saved);
      // Ensure current active preset card displays active class in DOM
      updatePresetCardsActiveStatus();
      return;
    } catch (e) {
      console.error("Error parsing localstorage state, loading default.", e);
    }
  }
  // Initialize with Ooty as default
  loadPreset("ooty-kodaikanal");
}

function saveState() {
  localStorage.setItem("venture_india_planner", JSON.stringify(appState));
}

// Load preset values into active appState
function loadPreset(presetKey) {
  const preset = DEST_PRESETS[presetKey];
  if (!preset) return;

  appState.preset = presetKey;
  appState.title = `My ${preset.name} Trip`;
  appState.budget = preset.budget;
  
  // Clone structures to prevent reference sharing
  appState.expenses = JSON.parse(JSON.stringify(preset.expenses));
  appState.itinerary = JSON.parse(JSON.stringify(preset.itinerary));
  appState.packing = JSON.parse(JSON.stringify(preset.packing));
  
  // Set default active day
  const days = Object.keys(appState.itinerary);
  appState.activeDay = days.length > 0 ? days[0] : "Day 1";
  
  saveState();
  applyPresetTheme(presetKey);
  updatePresetCardsActiveStatus();
}

function applyPresetTheme(presetKey) {
  const preset = DEST_PRESETS[presetKey];
  if (!preset) return;
  
  // Remove other theme classes
  document.body.className = "";
  document.body.classList.add(preset.themeClass);
}

function updatePresetCardsActiveStatus() {
  const cards = presetsGrid.querySelectorAll(".dest-card");
  cards.forEach(card => {
    if (card.dataset.preset === appState.preset) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });
}

// Event Listeners Setup
function setupEventListeners() {
  // Trip Title Input
  tripTitleInput.addEventListener("input", (e) => {
    appState.title = e.target.value;
    saveState();
  });

  // Total Budget Input
  totalBudgetInput.addEventListener("change", (e) => {
    const enteredVal = parseFloat(e.target.value) || 0;
    // Convert entered value back to INR base if currency isn't INR
    const convertedBack = enteredVal / EXCHANGE_RATES[appState.currency];
    appState.budget = Math.max(0, Math.round(convertedBack));
    saveState();
    renderBudget();
  });

  // Currency Switchers
  const currencyBtns = document.querySelectorAll(".currency-btn");
  currencyBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      currencyBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      appState.currency = btn.dataset.currency;
      
      // Update Budget Inputs currency symbol indicators
      budgetPrefix.innerText = CURRENCY_SYMBOLS[appState.currency];
      document.querySelectorAll(".currency-label").forEach(lbl => {
        lbl.innerText = CURRENCY_SYMBOLS[appState.currency];
      });
      
      saveState();
      renderAll();
    });
  });

  // Presets selector
  const cards = presetsGrid.querySelectorAll(".dest-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const presetKey = card.dataset.preset;
      loadPreset(presetKey);
      renderAll();
    });
  });

  // Reset button
  clearAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset this trip to default preset values? Any custom changes will be lost.")) {
      loadPreset(appState.preset);
      renderAll();
    }
  });

  // Expense form submit
  const expenseForm = document.getElementById("expense-form");
  expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("expense-name");
    const amountEl = document.getElementById("expense-amount");
    const categoryEl = document.getElementById("expense-category");

    const name = nameEl.value.trim();
    const inputVal = parseFloat(amountEl.value) || 0;
    const category = categoryEl.value;

    if (!name || inputVal <= 0) return;

    // Convert input amount to INR base
    const amountInINR = Math.round(inputVal / EXCHANGE_RATES[appState.currency]);

    const newExpense = {
      id: "e_" + Date.now(),
      name: name,
      amount: amountInINR,
      category: category
    };

    appState.expenses.push(newExpense);
    saveState();
    
    // Reset fields
    nameEl.value = "";
    amountEl.value = "";
    
    renderBudget();
  });

  // Packing filters
  const packFilters = document.querySelectorAll(".packing-filter-btn");
  packFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      packFilters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      appState.packingFilter = btn.dataset.filter;
      renderPackingList();
    });
  });

  // Add custom packing item
  const packingForm = document.getElementById("packing-form");
  packingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputEl = document.getElementById("packing-item-name");
    const categoryEl = document.getElementById("packing-item-category");

    const name = inputEl.value.trim();
    const category = categoryEl.value;

    if (!name) return;

    const newItem = {
      id: "p_" + Date.now(),
      name: name,
      category: category,
      checked: false
    };

    appState.packing.push(newItem);
    saveState();
    inputEl.value = "";
    
    renderPackingList();
  });

  // Add itinerary activity
  const activityForm = document.getElementById("activity-form");
  activityForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("activity-name");
    const timeEl = document.getElementById("activity-time");
    const costEl = document.getElementById("activity-cost");

    const name = nameEl.value.trim();
    const time = timeEl.value.trim();
    const costInput = parseFloat(costEl.value) || 0;

    if (!name || !time) return;

    const costInINR = Math.round(costInput / EXCHANGE_RATES[appState.currency]);

    const newActivity = {
      id: "a_" + Date.now(),
      time: time,
      name: name,
      cost: costInINR,
      done: false
    };

    if (!appState.itinerary[appState.activeDay]) {
      appState.itinerary[appState.activeDay] = [];
    }

    appState.itinerary[appState.activeDay].push(newActivity);
    saveState();

    // Reset inputs
    nameEl.value = "";
    timeEl.value = "";
    costEl.value = "";

    renderItinerary(appState.activeDay);
  });
}

// Global Master Render
function renderAll() {
  // Title Input value sync
  tripTitleInput.value = appState.title;

  // Render sub components
  renderBudget();
  renderPackingList();
  renderItineraryTabs();
  renderItinerary(appState.activeDay);
}

// Currency formatting Helper
function formatCurrency(amountINR) {
  const rate = EXCHANGE_RATES[appState.currency];
  const symbol = CURRENCY_SYMBOLS[appState.currency];
  const converted = amountINR * rate;
  
  if (appState.currency === "INR") {
    // Format Indian Rupees system (Lakhs / Crores)
    return symbol + " " + Math.round(converted).toLocaleString('en-IN');
  } else {
    // Standard western formatting
    return symbol + " " + Math.round(converted).toLocaleString('en-US');
  }
}

// Budget Tracker Render
function renderBudget() {
  const totalBudget = appState.budget;
  
  // Set correct value on budget input box
  totalBudgetInput.value = Math.round(totalBudget * EXCHANGE_RATES[appState.currency]);
  
  // Sum up all expenses
  let totalSpent = 0;
  let categorySums = {
    flights: 0,
    hotels: 0,
    food: 0,
    activities: 0,
    shopping: 0
  };

  appState.expenses.forEach(exp => {
    totalSpent += exp.amount;
    if (categorySums[exp.category] !== undefined) {
      categorySums[exp.category] += exp.amount;
    }
  });

  const remaining = totalBudget - totalSpent;
  
  // Update texts
  spentValue.innerText = formatCurrency(totalSpent);
  remainingValue.innerText = formatCurrency(remaining);

  // Remaining Colors class adjustment
  remainingValue.className = "stat-value remaining";
  const spentRatio = totalBudget > 0 ? (totalSpent / totalBudget) : 0;
  if (spentRatio >= 1.0) {
    remainingValue.classList.add("danger");
  } else if (spentRatio >= 0.8) {
    remainingValue.classList.add("warning");
  } else {
    remainingValue.classList.add("safe");
  }

  // Update Donut Chart
  let spentPercent = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
  chartCenterValue.innerText = spentPercent + "%";
  if (spentPercent > 100) {
    chartCenterLabel.innerText = "Over!";
    chartCenterLabel.style.color = "var(--danger-color)";
    chartCenterValue.style.color = "var(--danger-color)";
  } else {
    chartCenterLabel.innerText = "Used";
    chartCenterLabel.style.color = "var(--text-muted)";
    chartCenterValue.style.color = "var(--text-primary)";
  }

  // Draw Conic Gradient
  if (totalSpent === 0) {
    donutChart.style.background = `conic-gradient(var(--text-muted) 0% 100%)`;
  } else {
    // Generate breakdown portions
    let gradientSegments = [];
    let currentOffset = 0;

    const categories = ['flights', 'hotels', 'food', 'activities', 'shopping'];
    categories.forEach(cat => {
      const shareVal = categorySums[cat];
      if (shareVal > 0) {
        const sharePercent = (shareVal / totalSpent) * 100;
        const colorVar = `var(--category-${cat})`;
        gradientSegments.push(`${colorVar} ${currentOffset}% ${currentOffset + sharePercent}%`);
        currentOffset += sharePercent;
      }
    });

    if (gradientSegments.length > 0) {
      donutChart.style.background = `conic-gradient(${gradientSegments.join(', ')})`;
    } else {
      donutChart.style.background = `conic-gradient(var(--text-muted) 0% 100%)`;
    }
  }

  // Render Expense List Items
  expenseListContainer.innerHTML = "";
  if (appState.expenses.length === 0) {
    expenseListContainer.innerHTML = `
      <div class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <p>No expenses added yet.</p>
      </div>
    `;
  } else {
    // Render list in reverse chronological order
    [...appState.expenses].reverse().forEach(exp => {
      const item = document.createElement("div");
      item.className = "list-item";
      item.innerHTML = `
        <div class="list-item-left">
          <div class="list-item-tag" style="background-color: var(--category-${exp.category});"></div>
          <div class="list-item-info">
            <h4>${exp.name}</h4>
            <p>${exp.category}</p>
          </div>
        </div>
        <div class="list-item-right">
          <span class="list-item-amount">${formatCurrency(exp.amount)}</span>
          <button class="delete-item-btn" data-id="${exp.id}" title="Delete Expense">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      `;

      // Bind delete button
      item.querySelector(".delete-item-btn").addEventListener("click", () => {
        deleteExpense(exp.id);
      });

      expenseListContainer.appendChild(item);
    });
  }
}

function deleteExpense(expenseId) {
  appState.expenses = appState.expenses.filter(e => e.id !== expenseId);
  saveState();
  renderBudget();
}

// Packing Checklist Render
function renderPackingList() {
  const filteredItems = appState.packing.filter(item => {
    if (appState.packingFilter === "all") return true;
    return item.category === appState.packingFilter;
  });

  // Calculate Progress Stats
  const totalItemsCount = appState.packing.length;
  const checkedItemsCount = appState.packing.filter(i => i.checked).length;
  const progressPercent = totalItemsCount > 0 ? Math.round((checkedItemsCount / totalItemsCount) * 100) : 0;

  packingProgressText.innerText = `${checkedItemsCount} of ${totalItemsCount} packed`;
  packingProgressPercent.innerText = `${progressPercent}%`;
  packingProgressBar.style.width = `${progressPercent}%`;

  packingListContainer.innerHTML = "";
  if (filteredItems.length === 0) {
    packingListContainer.innerHTML = `
      <div class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <polyline points="9 11 12 14 22 4"></polyline>
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
        </svg>
        <p>No items found in this category.</p>
      </div>
    `;
  } else {
    filteredItems.forEach(itemData => {
      const item = document.createElement("div");
      item.className = `pack-item ${itemData.checked ? 'checked' : ''}`;
      item.innerHTML = `
        <div class="pack-item-left">
          <div class="checkbox-custom">
            <svg viewBox="0 0 24 24">
              <path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z"/>
            </svg>
          </div>
          <span class="pack-item-name">${itemData.name}</span>
        </div>
        <button class="delete-item-btn" data-id="${itemData.id}" title="Remove Item">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;

      // Toggle check status on click of row (except delete button)
      item.addEventListener("click", (e) => {
        if (e.target.closest(".delete-item-btn")) return;
        togglePackingItem(itemData.id);
      });

      item.querySelector(".delete-item-btn").addEventListener("click", () => {
        deletePackingItem(itemData.id);
      });

      packingListContainer.appendChild(item);
    });
  }

  // Active filter button styles sync
  const filterBtns = document.querySelectorAll(".packing-filter-btn");
  filterBtns.forEach(btn => {
    if (btn.dataset.filter === appState.packingFilter) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function togglePackingItem(id) {
  const item = appState.packing.find(i => i.id === id);
  if (item) {
    item.checked = !item.checked;
    saveState();
    renderPackingList();
  }
}

function deletePackingItem(id) {
  appState.packing = appState.packing.filter(i => i.id !== id);
  saveState();
  renderPackingList();
}

// Itinerary Tabs Render
function renderItineraryTabs() {
  itineraryTabs.innerHTML = "";
  const days = Object.keys(appState.itinerary);

  days.forEach(day => {
    const tab = document.createElement("button");
    tab.className = `day-tab ${day === appState.activeDay ? 'active' : ''}`;
    tab.innerText = day;
    
    tab.addEventListener("click", () => {
      appState.activeDay = day;
      saveState();
      
      // Update active tabs styles
      document.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      renderItinerary(day);
    });

    itineraryTabs.appendChild(tab);
  });

  // Add "+" Day tab
  const addBtn = document.createElement("button");
  addBtn.className = "add-day-btn";
  addBtn.title = "Add new day";
  addBtn.innerText = "+";
  addBtn.addEventListener("click", () => {
    const currentDayCount = days.length;
    const nextDayName = `Day ${currentDayCount + 1}`;
    appState.itinerary[nextDayName] = [];
    appState.activeDay = nextDayName;
    saveState();
    renderItineraryTabs();
    renderItinerary(nextDayName);
  });

  itineraryTabs.appendChild(addBtn);
}

// Itinerary Timeline Render
function renderItinerary(day) {
  timelineContainer.innerHTML = "";
  const activities = appState.itinerary[day] || [];

  if (activities.length === 0) {
    timelineContainer.innerHTML = `
      <div class="empty-state" style="padding: 4rem 1rem;">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        <p>No activities scheduled for ${day}.</p>
        <p style="font-size: 0.75rem;">Add one below to build your schedule!</p>
      </div>
    `;
  } else {
    // Render events
    activities.forEach(act => {
      const event = document.createElement("div");
      event.className = `timeline-event ${act.done ? 'visited' : ''}`;
      
      event.innerHTML = `
        <div class="event-card">
          <div class="event-info">
            <span class="event-time">${act.time}</span>
            <span class="event-title">${act.name}</span>
            ${act.cost > 0 ? `<span class="event-cost">Est. Cost: ${formatCurrency(act.cost)}</span>` : '<span class="event-cost">Free Activity</span>'}
          </div>
          <div class="event-actions">
            <button class="btn-visited">${act.done ? 'Visited' : 'Mark Visited'}</button>
            <button class="delete-item-btn" data-id="${act.id}" title="Remove Activity">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      `;

      // visited toggle
      event.querySelector(".btn-visited").addEventListener("click", () => {
        toggleActivityVisited(day, act.id);
      });

      // delete button
      event.querySelector(".delete-item-btn").addEventListener("click", () => {
        deleteActivity(day, act.id);
      });

      timelineContainer.appendChild(event);
    });
  }
}

function toggleActivityVisited(day, id) {
  const act = appState.itinerary[day].find(a => a.id === id);
  if (act) {
    act.done = !act.done;
    saveState();
    renderItinerary(day);
  }
}

function deleteActivity(day, id) {
  appState.itinerary[day] = appState.itinerary[day].filter(a => a.id !== id);
  saveState();
  renderItinerary(day);
}
