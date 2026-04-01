let allDestinations = [];

const travelData = {
  countries: [
    { id: 1, name: "Japan", capital: "Tokyo", imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", description: "A land of ancient temples, futuristic cities, and breathtaking mountain landscapes.", timezone: "Asia/Tokyo", currency: "JPY", language: "Japanese" },
    { id: 2, name: "France", capital: "Paris", imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80", description: "Romance, art, cuisine, and the iconic Eiffel Tower await in the heart of Europe.", timezone: "Europe/Paris", currency: "EUR", language: "French" },
    { id: 3, name: "Brazil", capital: "Brasília", imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80", description: "Vibrant culture, lush Amazon rainforests, and stunning Carnival celebrations.", timezone: "America/Sao_Paulo", currency: "BRL", language: "Portuguese" },
    { id: 4, name: "Australia", capital: "Canberra", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", description: "Iconic Sydney Opera House, vast outback, and the Great Barrier Reef adventure.", timezone: "Australia/Sydney", currency: "AUD", language: "English" }
  ],
  beaches: [
    { id: 5, name: "Bali", country: "Indonesia", imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", description: "Tropical paradise with stunning rice terraces, spiritual temples, and crystal waters.", timezone: "Asia/Makassar", currency: "IDR", language: "Balinese" },
    { id: 6, name: "Maldives", country: "Maldives", imageUrl: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80", description: "Overwater bungalows, crystal-clear lagoons, and the most pristine beaches on earth.", timezone: "Indian/Maldives", currency: "MVR", language: "Dhivehi" },
    { id: 7, name: "Santorini", country: "Greece", imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80", description: "White-washed cliffs, blue-domed churches, and golden sunsets over the Aegean Sea.", timezone: "Europe/Athens", currency: "EUR", language: "Greek" },
    { id: 8, name: "Phuket", country: "Thailand", imageUrl: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?w=600&q=80", description: "Emerald waters, lively nightlife, and exotic Thai culture on a stunning island.", timezone: "Asia/Bangkok", currency: "THB", language: "Thai" }
  ],
  temples: [
    { id: 9, name: "Angkor Wat", country: "Cambodia", imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c8dd0d5?w=600&q=80", description: "The world's largest religious monument, an ancient Khmer temple rising from the jungle.", timezone: "Asia/Phnom_Penh", currency: "KHR", language: "Khmer" },
    { id: 10, name: "Machu Picchu", country: "Peru", imageUrl: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80", description: "The ancient Incan citadel perched high in the Andes Mountains of Peru.", timezone: "America/Lima", currency: "PEN", language: "Spanish" },
    { id: 11, name: "Petra", country: "Jordan", imageUrl: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=600&q=80", description: "The rose-red city carved into rock by the Nabataeans, a true wonder of the ancient world.", timezone: "Asia/Amman", currency: "JOD", language: "Arabic" },
    { id: 12, name: "Taj Mahal", country: "India", imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80", description: "An ivory-white marble mausoleum and symbol of eternal love in Agra, India.", timezone: "Asia/Kolkata", currency: "INR", language: "Hindi" }
  ]
};

function loadData() {
  allDestinations = [
    ...travelData.countries.map(d => ({ ...d, category: 'country' })),
    ...travelData.beaches.map(d => ({ ...d, category: 'beach' })),
    ...travelData.temples.map(d => ({ ...d, category: 'temple' }))
  ];
  renderPopular(travelData);
}

async function getLocalTime(timezone) {
  try {
    const res = await fetch(`https://worldtimeapi.org/api/timezone/${timezone}`);
    const data = await res.json();
    const date = new Date(data.datetime);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  } catch {
    return null;
  }
}

function renderPopular(data) {
  const grid = document.getElementById('popular-grid');
  if (!grid) return;

  const picks = [
    data.beaches[0],
    data.temples[0],
    data.countries[0],
    data.beaches[1]
  ];

  grid.innerHTML = picks.map(dest => `
    <div class="popular-card" onclick="quickSearch('${dest.name}')">
      <img src="${dest.imageUrl}" alt="${dest.name}" loading="lazy">
      <div class="overlay"></div>
      <div class="label">
        <h3>${dest.name}</h3>
        <span>${dest.country || dest.capital}</span>
      </div>
    </div>
  `).join('');
}

async function doSearch(query) {
  if (!query || query.trim() === '') {
    showError('Please enter a valid search term.');
    return;
  }

  hideError();
  showSpinner(true);

  const resultsSection = document.getElementById('search-results');
  const resultsGrid = document.getElementById('results-grid');
  const resultsLabel = document.getElementById('results-label');

  resultsSection.style.display = 'block';
  resultsGrid.innerHTML = '';

  const q = query.toLowerCase().trim();

  let matched = allDestinations.filter(d => {
    return (
      d.name.toLowerCase().includes(q) ||
      (d.country && d.country.toLowerCase().includes(q)) ||
      (d.capital && d.capital.toLowerCase().includes(q)) ||
      d.category.includes(q) ||
      d.description.toLowerCase().includes(q)
    );
  });

  if (q === 'beach' || q === 'beaches') {
    matched = allDestinations.filter(d => d.category === 'beach');
  } else if (q === 'temple' || q === 'temples') {
    matched = allDestinations.filter(d => d.category === 'temple');
  } else if (q === 'country' || q === 'countries') {
    matched = allDestinations.filter(d => d.category === 'country');
  }

  resultsLabel.innerHTML = `Showing results for <span>"${query}"</span>`;

  showSpinner(false);

  if (matched.length === 0) {
    resultsGrid.innerHTML = '<p class="no-results">No destinations found. Try "beach", "temple", or a country name.</p>';
    return;
  }

  const cardPromises = matched.map(async (dest) => {
    const time = await getLocalTime(dest.timezone);
    return buildCard(dest, time);
  });

  const cards = await Promise.all(cardPromises);
  resultsGrid.innerHTML = cards.join('');

  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function buildCard(dest, time) {
  const timeHtml = time
    ? `<div class="card-time">
        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2zm1 11H7v-2h4V7h2v6z"/></svg>
        Local time: ${time}
      </div>`
    : '';

  return `
    <div class="result-card">
      <img src="${dest.imageUrl}" alt="${dest.name}" loading="lazy">
      <div class="card-info">
        <h3>${dest.name}</h3>
        <div class="card-country">${dest.country || dest.capital} &bull; ${dest.category}</div>
        <p>${dest.description}</p>
        ${timeHtml}
      </div>
    </div>
  `;
}

function quickSearch(name) {
  const input = document.getElementById('search-input');
  if (input) input.value = name;
  doSearch(name);
}

function showError(msg) {
  const el = document.getElementById('search-error');
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

function hideError() {
  const el = document.getElementById('search-error');
  if (el) el.classList.remove('show');
}

function showSpinner(state) {
  const spinner = document.getElementById('spinner');
  if (spinner) spinner.style.display = state ? 'flex' : 'none';
}

function clearSearch() {
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  hideError();
  const resultsSection = document.getElementById('search-results');
  if (resultsSection) resultsSection.style.display = 'none';
}

function setupEvents() {
  const searchBtn = document.getElementById('search-btn');
  const clearBtn = document.getElementById('clear-btn');
  const input = document.getElementById('search-input');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      doSearch(input.value);
    });
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') doSearch(input.value);
    });
    input.addEventListener('input', () => {
      if (input.value === '') hideError();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearSearch);
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  await new Promise(resolve => setTimeout(resolve, 1500));

  form.style.display = 'none';
  success.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEvents();
});
