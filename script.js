/* ===================================================
   READIFY – Smart Book Suggestion App
   script.js
   =================================================== */

/* ── Config ─────────────────────────────────────── */
// Open-Meteo is used for geocoding + weather (no API key needed).
const GEO_API   = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

/* ── Book Data ───────────────────────────────────── */
const BOOK_DATA = {
  rainy: [
    {
      id: 'b1',
      title: 'The Silent Patient',
      author: 'Alex Michaelides',
      genre: 'Thriller',
      rating: 4.5,
      desc: 'A famous painter shoots her husband five times and then never speaks another word. A chilling psychological thriller you won\'t be able to put down.',
      why: 'Perfect for cozy rainy evenings with a cup of tea.',
      cover: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b2',
      title: 'Sherlock Holmes: The Complete Novels',
      author: 'Arthur Conan Doyle',
      genre: 'Mystery',
      rating: 4.8,
      desc: 'The complete adventures of the world\'s greatest detective. Dark alleys, clever deductions, and Victorian London — ideal for a stormy night.',
      why: 'Rain and mysteries are made for each other.',
      cover: 'https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b3',
      title: 'Rebecca',
      author: 'Daphne du Maurier',
      genre: 'Gothic Mystery',
      rating: 4.6,
      desc: 'Last night I dreamt I went to Manderley again. A hauntingly beautiful gothic mystery that weaves atmosphere and suspense into every page.',
      why: 'Its brooding atmosphere pairs perfectly with rain.',
      cover: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b4',
      title: 'And Then There Were None',
      author: 'Agatha Christie',
      genre: 'Mystery',
      rating: 4.7,
      desc: 'Ten strangers are lured to a remote island and begin to die one by one. Agatha Christie\'s masterpiece of mystery and tension.',
      why: 'An island, rain, and a killer — deliciously cozy.',
      cover: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b5',
      title: 'The Girl with the Dragon Tattoo',
      author: 'Stieg Larsson',
      genre: 'Crime',
      rating: 4.4,
      desc: 'A journalist and a young hacker investigate a 40-year-old disappearance in this gripping Scandinavian thriller.',
      why: 'Nordic noir was practically invented for rainy days.',
      cover: 'https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b6',
      title: 'Wuthering Heights',
      author: 'Emily Brontë',
      genre: 'Classic',
      rating: 4.3,
      desc: 'A wild, passionate romance set on the stormy Yorkshire moors. A timeless tale of love, obsession, and revenge.',
      why: 'Stormy weather matches this stormy love story.',
      cover: 'https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b7',
      title: 'In the Woods',
      author: 'Tana French',
      genre: 'Crime',
      rating: 4.2,
      desc: 'A detective investigating a murder in the Dublin woods must confront his own traumatic childhood. Atmospheric and deeply unsettling.',
      why: 'Dark, atmospheric, made for rainy afternoon reading.',
      cover: 'https://images.pexels.com/photos/256450/pexels-photo-256450.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'b8',
      title: 'Gone Girl',
      author: 'Gillian Flynn',
      genre: 'Thriller',
      rating: 4.3,
      desc: 'On the morning of their 5th anniversary, Nick Dunne\'s wife Amy goes missing. A pulse-pounding thriller about marriage, deception, and obsession.',
      why: 'Gripping twists — impossible to put down on a rainy day.',
      cover: 'https://images.pexels.com/photos/1148399/pexels-photo-1148399.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  sunny: [
    {
      id: 's1',
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      genre: 'Adventure',
      rating: 4.7,
      desc: 'A young shepherd journeys from Spain to Egypt in search of treasure, learning that the journey itself is the reward.',
      why: 'Sunny days deserve an adventure-filled page-turner.',
      cover: 'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's2',
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      genre: 'Fantasy',
      rating: 4.8,
      desc: 'Bilbo Baggins, a comfort-loving hobbit, is swept into an epic quest with a wizard and thirteen dwarves to reclaim a stolen mountain treasure.',
      why: 'Bright weather, bright imagination — adventure awaits!',
      cover: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's3',
      title: 'Harry Potter and the Philosopher\'s Stone',
      author: 'J.K. Rowling',
      genre: 'Fantasy',
      rating: 4.9,
      desc: 'A young orphan discovers he\'s a wizard and enters a magical world of wonder, friendship, and danger at Hogwarts School.',
      why: 'Sun-filled days call for magical adventures.',
      cover: 'https://images.pexels.com/photos/2099266/pexels-photo-2099266.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's4',
      title: 'Eat, Pray, Love',
      author: 'Elizabeth Gilbert',
      genre: 'Memoir',
      rating: 4.1,
      desc: 'After a devastating divorce, one woman travels the world — to Italy for food, India for spirituality, and Bali for love.',
      why: 'Energetic and inspired, like a perfect sunny morning.',
      cover: 'https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's5',
      title: 'Into the Wild',
      author: 'Jon Krakauer',
      genre: 'Adventure',
      rating: 4.3,
      desc: 'Christopher McCandless abandons his privileged life to hitchhike to Alaska and live alone in the wilderness. A true and unforgettable story.',
      why: 'Nature calls on sunny days — start here.',
      cover: 'https://images.pexels.com/photos/1591487/pexels-photo-1591487.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's6',
      title: 'The Secret',
      author: 'Rhonda Byrne',
      genre: 'Self-Help',
      rating: 4.0,
      desc: 'Unlock the secret that has been passed down through centuries, and harness the law of attraction to change your life.',
      why: 'A positive book for a positive sunny day.',
      cover: 'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's7',
      title: 'Treasure Island',
      author: 'Robert Louis Stevenson',
      genre: 'Adventure',
      rating: 4.4,
      desc: 'Young Jim Hawkins stumbles upon a treasure map and sails to a remote island filled with pirates, danger, and buried gold.',
      why: 'Sunny skies spark the spirit of adventure.',
      cover: 'https://images.pexels.com/photos/2765872/pexels-photo-2765872.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 's8',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      genre: 'Classic',
      rating: 4.5,
      desc: 'The glittering and tragic story of Jay Gatsby\'s pursuit of Daisy Buchanan in the dazzling Jazz Age of 1920s New York.',
      why: 'Golden afternoons deserve golden prose.',
      cover: 'https://images.pexels.com/photos/2908984/pexels-photo-2908984.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  cold: [
    {
      id: 'c1',
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      genre: 'Romance',
      rating: 4.7,
      desc: 'The sparkling romance between Elizabeth Bennet and the proud Mr. Darcy. Witty, warm, and endlessly charming.',
      why: 'Warm your heart on a cold winter\'s day.',
      cover: 'https://images.pexels.com/photos/256559/pexels-photo-256559.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c2',
      title: 'The Notebook',
      author: 'Nicholas Sparks',
      genre: 'Romance',
      rating: 4.4,
      desc: 'A timeless love story about Allie and Noah, two people from different worlds brought together by an undeniable attraction.',
      why: 'Cold nights are warmer with a love story.',
      cover: 'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c3',
      title: 'Little Women',
      author: 'Louisa May Alcott',
      genre: 'Classic',
      rating: 4.6,
      desc: 'The beloved story of the March sisters — Meg, Jo, Beth, and Amy — as they come of age in Civil War-era New England.',
      why: 'A warm, cozy classic perfect for winter reading.',
      cover: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c4',
      title: 'Me Before You',
      author: 'Jojo Moyes',
      genre: 'Romance',
      rating: 4.5,
      desc: 'Lou Clark takes a job caring for Will Traynor, a quadriplegic man, and discovers their unexpected connection changes them both forever.',
      why: 'A beautiful, heartwarming story for icy evenings.',
      cover: 'https://images.pexels.com/photos/1148399/pexels-photo-1148399.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c5',
      title: 'Jane Eyre',
      author: 'Charlotte Brontë',
      genre: 'Classic Romance',
      rating: 4.7,
      desc: 'An orphan girl grows into a strong, independent woman and falls into a mysterious and passionate love at Thornfield Hall.',
      why: 'Dark winter nights match this gothic romance.',
      cover: 'https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c6',
      title: 'The Kite Runner',
      author: 'Khaled Hosseini',
      genre: 'Literary Fiction',
      rating: 4.8,
      desc: 'A story of friendship, betrayal, guilt, and redemption set against the backdrop of Afghanistan\'s tumultuous history.',
      why: 'Deeply moving — perfect for quiet, cold evenings.',
      cover: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c7',
      title: 'Norwegian Wood',
      author: 'Haruki Murakami',
      genre: 'Literary Fiction',
      rating: 4.5,
      desc: 'A bittersweet and nostalgic story of young love, loss, and the complexity of human relationships in 1960s Tokyo.',
      why: 'Melancholic and beautiful — a perfect winter companion.',
      cover: 'https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'c8',
      title: 'Sense and Sensibility',
      author: 'Jane Austen',
      genre: 'Romance',
      rating: 4.6,
      desc: 'Sisters Elinor and Marianne Dashwood both experience heartache and romance in Georgian England, each navigating it in their very different ways.',
      why: 'Wrap up warm with Jane Austen\'s cozy brilliance.',
      cover: 'https://images.pexels.com/photos/256450/pexels-photo-256450.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ],
  cloudy: [
    {
      id: 'cl1',
      title: '1984',
      author: 'George Orwell',
      genre: 'Dystopian',
      rating: 4.7,
      desc: 'A terrifying vision of a totalitarian future where Big Brother watches everything and truth itself is controlled by the state.',
      why: 'Grey skies suit this grey, thought-provoking classic.',
      cover: 'https://images.pexels.com/photos/2099266/pexels-photo-2099266.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl2',
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      genre: 'Literary Fiction',
      rating: 4.8,
      desc: 'Through the eyes of young Scout Finch, a story about racial injustice, moral courage, and the loss of childhood innocence.',
      why: 'Timeless and reflective — perfect for pensive, cloudy days.',
      cover: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl3',
      title: 'Brave New World',
      author: 'Aldous Huxley',
      genre: 'Dystopian',
      rating: 4.5,
      desc: 'A dystopian society where humans are engineered and conditioned for happiness — until one man dares to question it all.',
      why: 'A cloudy day invites deep, philosophical reads.',
      cover: 'https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl4',
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      genre: 'Literary Fiction',
      rating: 4.2,
      desc: 'Holden Caulfield, expelled from prep school, wanders New York City in this seminal coming-of-age novel about alienation and identity.',
      why: 'Moody and introspective — like a cloudy afternoon.',
      cover: 'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl5',
      title: 'Flowers for Algernon',
      author: 'Daniel Keyes',
      genre: 'Sci-Fi',
      rating: 4.6,
      desc: 'A man with an intellectual disability undergoes an experiment that triples his IQ — but intelligence comes at a devastating price.',
      why: 'Emotional and profound — suits a reflective grey day.',
      cover: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl6',
      title: 'The Road',
      author: 'Cormac McCarthy',
      genre: 'Post-Apocalyptic',
      rating: 4.4,
      desc: 'A father and son journey through a burnt and ruined America, struggling to survive and preserve their humanity.',
      why: 'A grey world, a grey sky — powerful and haunting.',
      cover: 'https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl7',
      title: 'Slaughterhouse-Five',
      author: 'Kurt Vonnegut',
      genre: 'Sci-Fi Satire',
      rating: 4.5,
      desc: 'A darkly comic anti-war novel about Billy Pilgrim, who has become unstuck in time following the firebombing of Dresden.',
      why: 'Overcast days call for brilliant, satirical fiction.',
      cover: 'https://images.pexels.com/photos/2765872/pexels-photo-2765872.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'cl8',
      title: 'The Hitchhiker\'s Guide to the Galaxy',
      author: 'Douglas Adams',
      genre: 'Sci-Fi Comedy',
      rating: 4.7,
      desc: 'Seconds before Earth is demolished for a hyperspace bypass, Arthur Dent is swept into a hilarious cosmic adventure.',
      why: 'Cloudy day? The answer is definitely 42.',
      cover: 'https://images.pexels.com/photos/256559/pexels-photo-256559.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]
};

const TRENDING_BOOKS = [
  {
    id: 't1',
    title: 'Atomic Habits',
    author: 'James Clear',
    rating: 4.8,
    cover: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 't2',
    title: 'Fourth Wing',
    author: 'Rebecca Yarros',
    rating: 4.6,
    cover: 'https://images.pexels.com/photos/2908984/pexels-photo-2908984.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 't3',
    title: 'Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    rating: 4.5,
    cover: 'https://images.pexels.com/photos/1591487/pexels-photo-1591487.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 't4',
    title: 'Lessons in Chemistry',
    author: 'Bonnie Garmus',
    rating: 4.7,
    cover: 'https://images.pexels.com/photos/1148399/pexels-photo-1148399.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 't5',
    title: 'The Covenant of Water',
    author: 'Abraham Verghese',
    rating: 4.6,
    cover: 'https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 't6',
    title: 'Happy Place',
    author: 'Emily Henry',
    rating: 4.4,
    cover: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const QUOTES = [
  { text: 'Rainy days are perfect for mystery books and coffee.', mood: 'Rainy Mood', icon: '☔' },
  { text: 'Every book is a new adventure waiting to begin.', mood: 'Adventure Mood', icon: '⚡' },
  { text: 'A reader lives a thousand lives before he dies.', mood: 'All Moods', icon: '📚' },
  { text: 'There is no friend as loyal as a book.', mood: 'Cozy Mood', icon: '🕯️' },
  { text: 'The more that you read, the more things you will know.', mood: 'Sunny Mood', icon: '☀️' },
  { text: 'In winter, curl up with a good book and a warm blanket.', mood: 'Cold Mood', icon: '❄️' },
  { text: 'Books are mirrors of the soul.', mood: 'Reflective Mood', icon: '🌙' },
  { text: 'Reading is dreaming with open eyes.', mood: 'Cloudy Mood', icon: '☁️' }
];

const MOOD_MAP = {
  rainy:  { emoji: '🌧️', title: 'Cozy Mystery Mood', desc: 'The rain outside creates the perfect atmosphere for a gripping mystery or dark thriller. Curl up and let the story take you.', tags: ['Mystery', 'Thriller', 'Gothic', 'Dark'] },
  sunny:  { emoji: '☀️', title: 'Energetic Adventure Mood', desc: 'The bright sun fills you with energy and wanderlust! Perfect for epic adventures, inspiring memoirs, and magical fantasy.', tags: ['Adventure', 'Fantasy', 'Inspiring', 'Epic'] },
  cold:   { emoji: '❄️', title: 'Romantic Reading Mood', desc: 'Cold weather wraps you in a warm desire to feel connected. Dive into heartwarming romances and timeless love stories.', tags: ['Romance', 'Heartwarming', 'Classic', 'Emotional'] },
  cloudy: { emoji: '☁️', title: 'Relaxed Literary Mood', desc: 'Overcast skies invite deep thought and reflection. Explore literary masterpieces, dystopian worlds, and philosophical fiction.', tags: ['Literary', 'Dystopian', 'Philosophical', 'Reflective'] }
};

const WEATHER_QUOTES = {
  rainy:  'Rainy days are perfect for mystery books and a warm cup of tea.',
  sunny:  'The sun is shining — seize the day and let an adventure begin!',
  cold:   'Cold weather and warm stories — the perfect combination.',
  cloudy: 'Grey skies invite deep thoughts and brilliant books.'
};

/* ── State ───────────────────────────────────────── */
let currentMoodKey   = 'sunny';
let favorites        = JSON.parse(localStorage.getItem('readify_favorites') || '[]');
let searchHistory    = JSON.parse(localStorage.getItem('readify_history')   || '[]');
let lastCity         = localStorage.getItem('readify_last_city') || '';

/* ── Init ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyDarkModeFromStorage();
  renderTrending();
  renderQuotes();
  renderFavorites();
  setupNavScroll();
  setupSearchEvents();
  showWelcomeBack();
  showSearchHistory();
});

/* ── Dark Mode ───────────────────────────────────── */
function applyDarkModeFromStorage() {
  const dark = localStorage.getItem('readify_dark') === 'true';
  if (dark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('darkModeIcon').className = 'fas fa-sun';
  }
}

document.getElementById('darkModeToggle').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'default' : 'dark');
  document.getElementById('darkModeIcon').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('readify_dark', String(!isDark));
});

/* ── Nav scroll effect ───────────────────────────── */
function setupNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ── Search Events ───────────────────────────────── */
function setupSearchEvents() {
  const input = document.getElementById('cityInput');
  const btn   = document.getElementById('searchBtn');

  btn.addEventListener('click', searchCity);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchCity();
  });

  input.addEventListener('focus', showSearchHistory);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) hideSearchHistory();
  });
}

/* ── Welcome Back ────────────────────────────────── */
function showWelcomeBack() {
  if (!lastCity) return;
  const wb = document.getElementById('welcomeBack');
  document.getElementById('welcomeBackText').textContent = `Welcome back! Last searched: ${lastCity}`;
  wb.classList.remove('hidden');
  document.getElementById('cityInput').value = lastCity;
}

/* ── Search History UI ───────────────────────────── */
function showSearchHistory() {
  if (!searchHistory.length) return;
  const el = document.getElementById('searchHistory');
  el.innerHTML = `<div class="search-history-header"><i class="fas fa-history"></i> Recent Searches</div>`;
  searchHistory.slice(0, 5).forEach(city => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${city}`;
    item.addEventListener('click', () => {
      document.getElementById('cityInput').value = city;
      hideSearchHistory();
      searchCity();
    });
    el.appendChild(item);
  });
  el.classList.remove('hidden');
}

function hideSearchHistory() {
  document.getElementById('searchHistory').classList.add('hidden');
}

function addToSearchHistory(city) {
  searchHistory = [city, ...searchHistory.filter(c => c.toLowerCase() !== city.toLowerCase())].slice(0, 8);
  localStorage.setItem('readify_history', JSON.stringify(searchHistory));
}

/* ── Main Search Flow ────────────────────────────── */
async function searchCity() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    showError('Please enter a city name.');
    return;
  }

  showLoading(true);
  hideError();

  try {
    const coords = await geocodeCity(city);
    const weather = await fetchWeather(coords.lat, coords.lon);
    const moodKey = getMoodKey(weather);

    currentMoodKey = moodKey;
    lastCity = coords.name;

    localStorage.setItem('readify_last_city', coords.name);
    addToSearchHistory(coords.name);

    applyWeatherTheme(moodKey);
    displayWeatherCard(coords.name, weather, moodKey);
    displayMoodCard(moodKey);
    displayBooks(moodKey);
    updateHeroBadge(weather);

    document.getElementById('weatherSection').classList.remove('hidden');
    document.getElementById('weatherSection').scrollIntoView({ behavior: 'smooth', block: 'start' });

  } catch (err) {
    showError(err.message || 'Unable to fetch weather. Please try a different city name.');
  } finally {
    showLoading(false);
  }
}

/* ── Geocoding ───────────────────────────────────── */
async function geocodeCity(city) {
  const url = `${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const res  = await fetch(url);
  if (!res.ok) throw new Error('Geocoding failed. Check your connection.');
  const data = await res.json();
  if (!data.results || !data.results.length) throw new Error(`City "${city}" not found. Try a different name.`);
  const r = data.results[0];
  return { lat: r.latitude, lon: r.longitude, name: r.name + (r.country ? ', ' + r.country : '') };
}

/* ── Weather Fetch ───────────────────────────────── */
async function fetchWeather(lat, lon) {
  const url = `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&wind_speed_unit=kmh&temperature_unit=celsius`;
  const res  = await fetch(url);
  if (!res.ok) throw new Error('Weather data unavailable. Please try again.');
  const data = await res.json();
  const c = data.current;
  return {
    temp:       Math.round(c.temperature_2m),
    feelsLike:  Math.round(c.apparent_temperature),
    humidity:   c.relative_humidity_2m,
    windSpeed:  Math.round(c.wind_speed_10m),
    code:       c.weather_code
  };
}

/* ── WMO weather code → mood ─────────────────────── */
function getMoodKey(weather) {
  const code = weather.code;
  const temp = weather.temp;
  // Rain / snow / storm
  if ([51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(code)) return 'rainy';
  // Clear / sunny
  if ([0, 1].includes(code)) {
    if (temp <= 5) return 'cold';
    return 'sunny';
  }
  // Cloudy
  if ([2, 3, 45, 48].includes(code)) {
    if (temp <= 5) return 'cold';
    return 'cloudy';
  }
  // Freezing / very cold
  if (temp <= 0) return 'cold';
  return 'cloudy';
}

/* ── Weather icon emoji ──────────────────────────── */
function getWeatherEmoji(code, temp) {
  if ([0].includes(code)) return temp > 20 ? '☀️' : '🌤️';
  if ([1].includes(code)) return '🌤️';
  if ([2].includes(code)) return '⛅';
  if ([3].includes(code)) return '☁️';
  if ([45,48].includes(code)) return '🌫️';
  if ([51,53,55].includes(code)) return '🌦️';
  if ([61,63,65].includes(code)) return '🌧️';
  if ([71,73,75,77].includes(code)) return '❄️';
  if ([80,81,82].includes(code)) return '🌨️';
  if ([95,96,99].includes(code)) return '⛈️';
  return '🌡️';
}

function getWeatherConditionText(code) {
  const map = {
    0:'Clear sky', 1:'Mainly clear', 2:'Partly cloudy', 3:'Overcast',
    45:'Fog', 48:'Icy fog',
    51:'Light drizzle', 53:'Drizzle', 55:'Heavy drizzle',
    61:'Light rain', 63:'Rain', 65:'Heavy rain',
    71:'Light snow', 73:'Snow', 75:'Heavy snow', 77:'Snow grains',
    80:'Light showers', 81:'Showers', 82:'Heavy showers',
    85:'Snow showers', 86:'Heavy snow showers',
    95:'Thunderstorm', 96:'Thunderstorm with hail', 99:'Severe thunderstorm'
  };
  return map[code] || 'Unknown conditions';
}

/* ── Apply Weather Theme ─────────────────────────── */
function applyWeatherTheme(moodKey) {
  document.documentElement.setAttribute('data-weather', moodKey);
}

/* ── Display Weather Card ────────────────────────── */
function displayWeatherCard(cityName, weather, moodKey) {
  const emoji = getWeatherEmoji(weather.code, weather.temp);
  document.getElementById('weatherIconLarge').textContent = emoji;
  document.getElementById('cityDisplay').textContent      = cityName;
  document.getElementById('tempDisplay').textContent      = `${weather.temp}°C`;
  document.getElementById('conditionDisplay').textContent = getWeatherConditionText(weather.code);
  document.getElementById('humidityDisplay').textContent  = `${weather.humidity}%`;
  document.getElementById('windDisplay').textContent      = `${weather.windSpeed} km/h`;
  document.getElementById('feelsLikeDisplay').textContent = `${weather.feelsLike}°C`;

  // Quote
  document.getElementById('quoteText').textContent = WEATHER_QUOTES[moodKey];
}

/* ── Display Mood Card ───────────────────────────── */
function displayMoodCard(moodKey) {
  const mood = MOOD_MAP[moodKey];
  document.getElementById('moodEmoji').textContent = mood.emoji;
  document.getElementById('moodTitle').textContent = mood.title;
  document.getElementById('moodDesc').textContent  = mood.desc;

  const tagsEl = document.getElementById('moodTags');
  tagsEl.innerHTML = mood.tags.map(t => `<span class="mood-tag">${t}</span>`).join('');

  document.getElementById('recommendationsTitle').textContent = `Books for Your ${mood.title}`;
  document.getElementById('recommendationsSubtitle').textContent = mood.desc;
}

/* ── Update Hero Badge ───────────────────────────── */
function updateHeroBadge(weather) {
  document.getElementById('heroBadgeIcon').textContent = getWeatherEmoji(weather.code, weather.temp);
}

/* ── Display Books ───────────────────────────────── */
function displayBooks(moodKey) {
  const books = BOOK_DATA[moodKey] || BOOK_DATA.sunny;
  const grid  = document.getElementById('booksGrid');
  grid.innerHTML = '';

  books.forEach((book, i) => {
    const card = createBookCard(book, i * 80);
    grid.appendChild(card);
  });
}

function createBookCard(book, delay = 0) {
  const isFav = favorites.some(f => f.id === book.id);

  const card = document.createElement('article');
  card.className = 'book-card';
  card.style.animationDelay = `${delay}ms`;
  card.innerHTML = `
    <div class="book-cover-wrap">
      <img
        src="${book.cover}"
        alt="${book.title}"
        class="book-cover"
        loading="lazy"
        onerror="this.src='https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'"
      />
      <div class="book-overlay">
        <p class="book-why"><i class="fas fa-quote-left"></i> ${book.why}</p>
      </div>
      <span class="book-genre-tag">${book.genre}</span>
      <button
        class="book-fav-btn ${isFav ? 'active' : ''}"
        title="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
        onclick="toggleFavorite('${book.id}', this)"
        data-book-id="${book.id}"
      >
        <i class="fas fa-heart"></i>
      </button>
    </div>
    <div class="book-info">
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">${book.author}</p>
      <div class="book-rating">${renderStars(book.rating)}<span>${book.rating}</span></div>
      <p class="book-desc">${book.desc}</p>
    </div>
  `;
  return card;
}

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    '<i class="fas fa-star"></i>'.repeat(full) +
    (half ? '<i class="fas fa-star-half-alt"></i>' : '') +
    '<i class="far fa-star"></i>'.repeat(empty)
  );
}

/* ── Favorites ───────────────────────────────────── */
function toggleFavorite(bookId, btn) {
  const allBooks = Object.values(BOOK_DATA).flat();
  const book     = allBooks.find(b => b.id === bookId);
  if (!book) return;

  const idx = favorites.findIndex(f => f.id === bookId);
  if (idx === -1) {
    favorites.push(book);
    btn.classList.add('active');
    btn.title = 'Remove from favorites';
  } else {
    favorites.splice(idx, 1);
    btn.classList.remove('active');
    btn.title = 'Add to favorites';
  }

  localStorage.setItem('readify_favorites', JSON.stringify(favorites));
  renderFavorites();

  // sync all buttons with this book id across page
  document.querySelectorAll(`[data-book-id="${bookId}"]`).forEach(b => {
    b.classList.toggle('active', favorites.some(f => f.id === bookId));
  });
}

function renderFavorites() {
  const grid  = document.getElementById('favoritesGrid');
  const empty = document.getElementById('emptyFavorites');

  if (!favorites.length) {
    grid.innerHTML = '';
    grid.appendChild(empty);
    empty.classList.remove('hidden');
    return;
  }

  grid.innerHTML = '';
  favorites.forEach((book, i) => {
    const card = createBookCard(book, i * 60);
    grid.appendChild(card);
  });
}

function addFeaturedToFavorites() {
  const btn   = document.getElementById('featuredFavBtn');
  const featuredBook = {
    id:     'featured_alchemist',
    title:  'The Alchemist',
    author: 'Paulo Coelho',
    genre:  'Philosophical Fiction',
    rating: 4.7,
    desc:   'A magical story about following your dreams and listening to your heart.',
    why:    'An inspirational journey that transcends all moods.',
    cover:  'https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?auto=compress&cs=tinysrgb&w=400'
  };

  const idx = favorites.findIndex(f => f.id === featuredBook.id);
  if (idx === -1) {
    favorites.push(featuredBook);
    btn.innerHTML = '<i class="fas fa-heart"></i> Saved to Favorites';
    btn.classList.add('favorited');
  } else {
    favorites.splice(idx, 1);
    btn.innerHTML = '<i class="fas fa-heart"></i> Add to Favorites';
    btn.classList.remove('favorited');
  }

  localStorage.setItem('readify_favorites', JSON.stringify(favorites));
  renderFavorites();
}

/* ── Trending Books ──────────────────────────────── */
function renderTrending() {
  const grid = document.getElementById('trendingGrid');
  TRENDING_BOOKS.forEach((book, i) => {
    const card = document.createElement('article');
    card.className = 'trending-card';
    card.style.animationDelay = `${i * 70}ms`;
    card.innerHTML = `
      <div class="trending-cover-wrap">
        <img
          src="${book.cover}"
          alt="${book.title}"
          class="trending-cover"
          loading="lazy"
          onerror="this.src='https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'"
        />
        <span class="trending-rank">#${i + 1}</span>
      </div>
      <div class="trending-info">
        <h3 class="trending-title">${book.title}</h3>
        <p class="trending-author">${book.author}</p>
        <div class="trending-rating">${renderStars(book.rating)}<span>${book.rating}</span></div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ── Quotes ──────────────────────────────────────── */
function renderQuotes() {
  const grid = document.getElementById('quotesGrid');
  QUOTES.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.style.animationDelay = `${i * 80}ms`;
    card.innerHTML = `
      <span class="quote-card-icon">${q.icon}</span>
      <p class="quote-card-text">"${q.text}"</p>
      <span class="quote-card-mood">${q.mood}</span>
    `;
    grid.appendChild(card);
  });
}

/* ── Loading ─────────────────────────────────────── */
function showLoading(show) {
  document.getElementById('loading-screen').classList.toggle('hidden', !show);
}

/* ── Error Handling ──────────────────────────────── */
function showError(msg) {
  const toast = document.getElementById('error-toast');
  document.getElementById('error-message').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 5000);
}

function hideError() {
  document.getElementById('error-toast').classList.add('hidden');
}

function closeErrorToast() {
  document.getElementById('error-toast').classList.add('hidden');
}
