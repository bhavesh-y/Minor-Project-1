// ============================================
// PGFinder – Main JavaScript
// ============================================

// PG Data (used for search)
const pgData = [
  {
    id: 1,
    name: "Shri Shyam PG",
    city: "Sohna Rural",
    locality: "Haryana",
    gender: "boys",
    price: 8500,
    rating: 4.6,
    amenities: ["WiFi", "Meals", "AC", "Laundry"],
    gradient: "linear-gradient(135deg,#667eea,#764ba2)",
    emoji: "🏠",
    available: 3
  },
  {
    id: 2,
    name: "SHAMBHU DAYAL PG",
    city: "Sohna",
    locality: "Haryana",
    gender: "boys",
    price: 7000,
    rating: 4.8,
    amenities: ["WiFi", "CCTV", "Gym"],
    gradient: "linear-gradient(135deg,#f093fb,#f5576c)",
    emoji: "🏡",
    available: 5
  },
  {
    id: 3,
    name: "SARPANCH PG",
    city: "gd goenka University",
    locality: "Haryana",
    gender: "unisex",
    price: 12000,
    rating: 4.9,
    amenities: ["WiFi", "Parking", "AC"],
    gradient: "linear-gradient(135deg,#4facfe,#00f2fe)",
    emoji: "🏘️",
    available: 2
  },
  {
    id: 4,
    name: "R.K. PG-Boy's PG",
    city: "Sohna",
    locality: "Haryana",
    gender: "boys",
    price: 6500,
    rating: 4.4,
    amenities: ["WiFi", "Meals", "TV"],
    gradient: "linear-gradient(135deg,#fa709a,#fee140)",
    emoji: "🏙️",
    available: 7
  },
  {
    id: 5,
    name: "Kk pg",
    city: "Sohna Rural",
    locality: "Haryana",
    gender: "girls",
    price: 9000,
    rating: 4.7,
    amenities: ["WiFi", "AC", "CCTV", "Meals"],
    gradient: "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    emoji: "🌸",
    available: 4
  },
  {
    id: 6,
    name: "Aayush pg",
    city: "Sohna Rural",
    locality: "Haryana",
    gender: "girls",
    price: 9000,
    rating: 4.7,
    amenities: ["WiFi", "AC", "CCTV", "Meals"],
    gradient: "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    emoji: "🌸",
    available: 4
  }
];

// ---- NAVBAR HAMBURGER ----
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

// ---- HOME SEARCH ----
function searchPGs() {
  const city = (document.getElementById('cityInput')?.value || '').toLowerCase().trim();
  const gender = document.getElementById('genderFilter')?.value || '';
  const budget = document.getElementById('budgetFilter')?.value || '';

  const results = pgData.filter(pg => {
    const matchCity = !city || pg.city.includes(city) || pg.locality.toLowerCase().includes(city) || pg.name.toLowerCase().includes(city);
    const matchGender = !gender || pg.gender === gender;
    const matchBudget = !budget || pg.price <= parseInt(budget);
    return matchCity && matchGender && matchBudget;
  });

  showSearchDropdown(results);
}

function showSearchDropdown(results) {
  const dropdown = document.getElementById('searchResults');
  if (!dropdown) return;

  if (results.length === 0) {
    dropdown.innerHTML = `
      <div class="search-result-item">
        <div class="result-icon" style="background:#fef3c7">😔</div>
        <div><h4>No PGs found</h4><p>Try a different city or adjust your filters</p></div>
      </div>`;
  } else {
    dropdown.innerHTML = results.map(pg => `
      <div class="search-result-item" onclick="window.location.href='detail.html'">
        <div class="result-icon" style="background:${pg.gradient}">${pg.emoji}</div>
        <div>
          <h4>${pg.name}</h4>
          <p><i class="fa-solid fa-location-dot" style="color:#FF6B35"></i> ${pg.locality}, ${pg.city.charAt(0).toUpperCase() + pg.city.slice(1)}</p>
        </div>
        <div>
          <div class="result-badge pg-badge ${pg.gender}" style="position:static;display:inline-block">${pg.gender}</div>
          <div style="font-family:'Clash Display',sans-serif;font-weight:700;font-size:15px;color:#FF6B35;text-align:right;margin-top:4px">₹${pg.price.toLocaleString('en-IN')}</div>
        </div>
      </div>`).join('');
  }

  dropdown.classList.remove('hidden');

  // Close on outside click
  document.addEventListener('click', function handler(e) {
    if (!dropdown.contains(e.target) && !e.target.closest('.search-box')) {
      dropdown.classList.add('hidden');
      document.removeEventListener('click', handler);
    }
  });
}

// Live search on input
const cityInput = document.getElementById('cityInput');
if (cityInput) {
  cityInput.addEventListener('input', function() {
    if (this.value.length >= 1) searchPGs();
    else document.getElementById('searchResults')?.classList.add('hidden');
  });
  cityInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') searchPGs();
  });
}

// ---- LISTINGS PAGE FILTER ----
function filterListings() {
  const city = (document.getElementById('cityInputL')?.value || '').toLowerCase().trim();
  const gender = document.getElementById('genderFilterL')?.value || '';
  const budget = document.getElementById('budgetFilterL')?.value || '';
  const rangeVal = document.getElementById('budgetRange')?.value || 25000;

  const cards = document.querySelectorAll('.listing-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardCity = card.dataset.city || '';
    const cardGender = card.dataset.gender || '';
    const cardPrice = parseInt(card.dataset.price) || 0;
    const cardName = card.querySelector('h3')?.textContent.toLowerCase() || '';

    const matchCity = !city || cardCity.includes(city) || cardName.includes(city);
    const matchGender = !gender || cardGender === gender;
    const matchBudget = !budget || cardPrice <= parseInt(budget);
    const matchRange = cardPrice <= parseInt(rangeVal);

    if (matchCity && matchGender && matchBudget && matchRange) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = `Showing ${visibleCount} PG${visibleCount !== 1 ? 's' : ''}`;

  const noResults = document.getElementById('noResults');
  if (noResults) {
    noResults.classList.toggle('hidden', visibleCount > 0);
  }
}

function resetFilters() {
  const cityInputL = document.getElementById('cityInputL');
  const genderFilterL = document.getElementById('genderFilterL');
  const budgetFilterL = document.getElementById('budgetFilterL');
  const budgetRange = document.getElementById('budgetRange');

  if (cityInputL) cityInputL.value = '';
  if (genderFilterL) genderFilterL.value = '';
  if (budgetFilterL) budgetFilterL.value = '';
  if (budgetRange) { budgetRange.value = 25000; document.getElementById('rangeVal').textContent = '25,000'; }

  document.querySelectorAll('.filter-group input[type=checkbox]').forEach(cb => cb.checked = false);
  filterListings();
}

function updateRange(el) {
  const val = parseInt(el.value);
  const rangeValEl = document.getElementById('rangeVal');
  if (rangeValEl) rangeValEl.textContent = val.toLocaleString('en-IN');
  filterListings();
}

// ---- LOGIN PAGE ----
function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const tabs = document.querySelectorAll('.auth-tab');

  if (tab === 'login') {
    loginForm?.classList.remove('hidden');
    signupForm?.classList.add('hidden');
    tabs[0]?.classList.add('active');
    tabs[1]?.classList.remove('active');
  } else {
    loginForm?.classList.add('hidden');
    signupForm?.classList.remove('hidden');
    tabs[0]?.classList.remove('active');
    tabs[1]?.classList.add('active');
  }
}

function doLogin() {
  const email = document.getElementById('loginEmail')?.value.trim();
  const pass = document.getElementById('loginPass')?.value;

  if (!email || !pass) {
    alert('Please enter your email and password.');
    return;
  }
  // Simulate login success
  alert(`Welcome back! Redirecting to your dashboard...`);
  setTimeout(() => window.location.href = 'listings.html', 500);
}

function doSignup() {
  alert('Account created successfully! Welcome to PGFinder.');
  setTimeout(() => window.location.href = 'listings.html', 500);
}

function togglePass(id, icon) {
  const input = document.getElementById(id);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

// ---- CONTACT FORM ----
function submitForm() {
  const fname = document.getElementById('fname')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const message = document.getElementById('message')?.value.trim();

  if (!fname || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  document.getElementById('contactForm')?.classList.add('hidden');
  document.getElementById('formSuccess')?.classList.remove('hidden');
}

// ---- URL PARAM SEARCH (for city links) ----
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const city = params.get('city');
  if (city) {
    const cityInputL = document.getElementById('cityInputL');
    if (cityInputL) {
      cityInputL.value = city.charAt(0).toUpperCase() + city.slice(1);
      filterListings();
    }
  }

  // Add scroll animation to elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.style.opacity = '1';
        el.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.pg-card, .city-card, .step, .testimonial, .listing-card, .value-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});
