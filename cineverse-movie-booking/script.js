const movies = [
  {
    id: 1,
    title: "The Last Horizon",
    genre: "Sci-Fi",
    language: "English",
    duration: "2h 18m",
    rating: "8.9",
    cert: "UA 13+",
    tag: "TRENDING",
    hot: true,
    price: 220,
    poster:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1000&q=85",
    description:
      "A journey beyond the stars. One final mission could change everything.",
  },
  {
    id: 2,
    title: "Crimson Protocol",
    genre: "Action",
    language: "English",
    duration: "2h 06m",
    rating: "8.4",
    cert: "A",
    tag: "NEW RELEASE",
    hot: true,
    price: 250,
    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
    description: "A rogue agent. A city on edge. A clock that won't stop.",
  },
  {
    id: 3,
    title: "The Quiet Between",
    genre: "Drama",
    language: "Hindi",
    duration: "2h 11m",
    rating: "9.1",
    cert: "UA",
    tag: "CRITICS' PICK",
    hot: false,
    price: 190,
    poster:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
    description: "Some stories are told in the spaces between words.",
  },
  {
    id: 4,
    title: "Neon City",
    genre: "Thriller",
    language: "English",
    duration: "1h 58m",
    rating: "8.2",
    cert: "A",
    tag: "LIMITED SHOWS",
    hot: false,
    price: 210,
    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
    description: "Every light hides a secret. Every shadow tells a lie.",
  },
  {
    id: 5,
    title: "Little Big Dreams",
    genre: "Animation",
    language: "Japanese",
    duration: "1h 49m",
    rating: "8.7",
    cert: "U",
    tag: "FAMILY PICK",
    hot: false,
    price: 180,
    poster:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=85",
    description: "A little imagination can take you a very long way.",
  },
  {
    id: 6,
    title: "Monsoon Letters",
    genre: "Drama",
    language: "Hindi",
    duration: "2h 02m",
    rating: "8.6",
    cert: "UA",
    tag: "AUDIENCE LOVE",
    hot: false,
    price: 200,
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
    description: "A forgotten letter. A familiar rain. A love that waited.",
  },
  {
    id: 7,
    title: "Velocity",
    genre: "Action",
    language: "Kannada",
    duration: "2h 14m",
    rating: "8.3",
    cert: "UA 16+",
    tag: "BLOCKBUSTER",
    hot: true,
    price: 230,
    poster:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",
    description: "No brakes. No backup. No second chances.",
  },
  {
    id: 8,
    title: "Orbit 9",
    genre: "Sci-Fi",
    language: "English",
    duration: "2h 21m",
    rating: "8.8",
    cert: "UA 13+",
    tag: "COMING SOON",
    hot: false,
    price: 260,
    poster:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=700&q=85",
    hero: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85",
    description: "Out there, silence is the loudest warning of all.",
  },
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const movieGrid = $("#movieGrid");
const noResults = $("#noResults");
const toast = $("#toast");
let activeGenre = "All";
let activeQuery = "";
let activeLanguage = "All";
let currentMovie = movies[0];
let currentDate = null;
let currentTime = "10:30 AM";
let selectedSeats = new Set();
let toastTimer;
const savedMovies = new Set(
  JSON.parse(localStorage.getItem("cineverse-watchlist") || "[]"),
);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}
function renderMovies() {
  const filtered = movies.filter((movie) => {
    const matchesGenre = activeGenre === "All" || movie.genre === activeGenre;
    const matchesLanguage =
      activeLanguage === "All" || movie.language === activeLanguage;
    const haystack =
      `${movie.title} ${movie.genre} ${movie.language} ${movie.duration}`.toLowerCase();
    return (
      matchesGenre &&
      matchesLanguage &&
      haystack.includes(activeQuery.toLowerCase())
    );
  });
  movieGrid.innerHTML = filtered
    .map(
      (movie, index) => `
    <article class="movie-card" style="animation-delay:${index * 45}ms">
      <div class="movie-poster-wrap">
        <img class="movie-poster" src="${movie.poster}" alt="${movie.title} poster" loading="lazy" onerror="this.style.opacity='.2'">
        <div class="poster-gradient"></div>
        <div class="poster-topline"><span class="tag ${movie.hot ? "hot" : ""}">${movie.tag}</span><button class="watchlist ${savedMovies.has(movie.id) ? "saved" : ""}" data-watch="${movie.id}" aria-label="${savedMovies.has(movie.id) ? "Remove from" : "Add to"} watchlist" title="Save to watchlist">${savedMovies.has(movie.id) ? "♥" : "♡"}</button></div>
        <div class="poster-rating">★ ${movie.rating} <small>/ 10</small></div>
      </div>
      <div class="movie-info">
        <div class="movie-title-row"><h3 class="movie-title" title="${movie.title}">${movie.title}</h3><span class="movie-cert">${movie.cert}</span></div>
        <p class="movie-meta"><span>${movie.genre}</span><span class="bullet">•</span><span>${movie.language}</span><span class="bullet">•</span><span>${movie.duration}</span></p>
        <div class="movie-actions"><span class="movie-price">From <strong>${money(movie.price)}</strong></span><button class="book-small" data-book="${movie.id}">Book tickets</button></div>
      </div>
    </article>`,
    )
    .join("");
  noResults.hidden = filtered.length > 0;
  movieGrid.hidden = filtered.length === 0;
  const countChip = $('[data-genre="All"]');
  if (countChip)
    countChip.innerHTML = `All movies <span>${String(movies.length).padStart(2, "0")}</span>`;
}
function setHero(index) {
  currentMovie = movies[index % movies.length];
  $("#heroTitle").innerHTML =
    currentMovie.title === "The Last Horizon"
      ? "Stories worth<br><em>watching.</em>"
      : `${currentMovie.title.split(" ").slice(0, -1).join(" ") || currentMovie.title}<br><em>${currentMovie.title.split(" ").slice(-1)[0]}</em>`;
  $("#heroDescription").textContent = currentMovie.description;
  $("#heroGenre").textContent =
    `${currentMovie.genre} · ${currentMovie.language}`;
  $("#heroPoster").src = currentMovie.hero;
  $(".rating-badge").textContent = `★ ${currentMovie.rating}`;
  $$(".hero-dot").forEach((dot, i) =>
    dot.classList.toggle("active", i === index % 3),
  );
  $("#slideCounter").innerHTML =
    `${String((index % 3) + 1).padStart(2, "0")} <i>/ 03</i>`;
  $("#heroBook").dataset.book = currentMovie.id;
}
function setFiltersFromSearch() {
  activeQuery = $("#quickSearchInput").value.trim();
  activeLanguage = $("#languageFilter").value;
  activeGenre = "All";
  $$(".filter-chip").forEach((c) =>
    c.classList.toggle("active", c.dataset.genre === "All"),
  );
  renderMovies();
  $("#movies").scrollIntoView({ behavior: "smooth", block: "start" });
}
function openDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog && !dialog.open) dialog.showModal();
}
function closeDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog?.open) dialog.close();
}
function createDateOptions() {
  const holder = $("#dateOptions");
  const options = [];
  const now = new Date();
  for (let i = 0; i < 5; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() + i);
    options.push(date);
  }
  currentDate = options[0];
  holder.innerHTML = options
    .map(
      (date, i) =>
        `<button class="date-option ${i === 0 ? "active" : ""}" data-date="${date.toISOString()}"><span>${i === 0 ? "TODAY" : date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()}</span><strong>${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</strong></button>`,
    )
    .join("");
}
function openBooking(movieId) {
  const movie = movies.find((m) => m.id === Number(movieId)) || currentMovie;
  currentMovie = movie;
  $("#bookingPoster").src = movie.poster;
  $("#bookingMovieTitle").textContent = movie.title;
  $("#bookingMovieMeta").textContent =
    `${movie.genre} · ${movie.language} · ${movie.duration}`;
  $("#bookingRating").textContent = movie.rating;
  createDateOptions();
  currentTime = "10:30 AM";
  $$(".time-option").forEach((t) =>
    t.classList.toggle("active", t.dataset.time === currentTime),
  );
  openDialog("bookingDialog");
}
function buildSeatMap() {
  selectedSeats = new Set();
  const rows = ["A", "B", "C", "D", "E", "F"];
  const occupied = new Set([
    "A3",
    "A4",
    "B6",
    "C2",
    "C8",
    "D5",
    "D6",
    "E1",
    "E10",
    "F4",
    "F7",
  ]);
  $("#seatMap").innerHTML = rows
    .map(
      (row) =>
        `<div class="seat-row"><span class="row-label">${row}</span>${Array.from(
          { length: 10 },
          (_, i) => {
            const seat = `${row}${i + 1}`;
            return `<button class="seat-button ${i === 4 ? "aisle" : ""}" data-seat="${seat}" ${occupied.has(seat) ? "disabled" : ""} aria-label="Seat ${seat}${occupied.has(seat) ? " occupied" : ""}">${i + 1}</button>`;
          },
        ).join("")}</div>`,
    )
    .join("");
  updateSeatSummary();
}
function updateSeatSummary() {
  const seats = [...selectedSeats].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );
  $("#selectedSeatNames").textContent = seats.length
    ? seats.join(", ")
    : "None selected";
  $("#seatPrice").textContent = seats.length
    ? `${seats.length} × ${money(currentMovie.price)} = ${money(seats.length * currentMovie.price)}`
    : "Choose seats to see total";
  $("#confirmBooking").disabled = seats.length === 0;
}
function showSeatDialog() {
  $("#seatMovieTitle").textContent = currentMovie.title;
  const dateText = currentDate.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  $("#seatShowDetails").textContent = `${dateText} · ${currentTime}`;
  buildSeatMap();
  closeDialog("bookingDialog");
  openDialog("seatDialog");
}
function confirmBooking() {
  const seats = [...selectedSeats].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );
  const cinema = $("#cinemaSelect").value;
  const dateText = currentDate.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const total = seats.length * currentMovie.price;
  $("#confirmPoster").src = currentMovie.poster;
  $("#confirmTitle").textContent = currentMovie.title;
  $("#confirmCinema").textContent = cinema;
  $("#confirmDateTime").textContent = `${dateText} · ${currentTime}`;
  $("#confirmSeats").textContent = `Seats: ${seats.join(", ")}`;
  $("#confirmTotal").textContent = money(total);
  $("#bookingReference").textContent =
    `CV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  closeDialog("seatDialog");
  openDialog("confirmationDialog");
}
function resetFilters() {
  activeGenre = "All";
  activeQuery = "";
  activeLanguage = "All";
  $("#quickSearchInput").value = "";
  $("#languageFilter").value = "All";
  $$(".filter-chip").forEach((c) =>
    c.classList.toggle("active", c.dataset.genre === "All"),
  );
  renderMovies();
}
movieGrid.addEventListener("click", (event) => {
  const book = event.target.closest("[data-book]");
  const watch = event.target.closest("[data-watch]");
  if (book) openBooking(book.dataset.book);
  if (watch) {
    const id = Number(watch.dataset.watch);
    if (savedMovies.has(id)) {
      savedMovies.delete(id);
      showToast("Removed from your watchlist");
    } else {
      savedMovies.add(id);
      showToast("Added to your watchlist");
    }
    localStorage.setItem(
      "cineverse-watchlist",
      JSON.stringify([...savedMovies]),
    );
    renderMovies();
  }
});
$("#heroBook").addEventListener("click", () =>
  openBooking($("#heroBook").dataset.book),
);
$$(".hero-dot").forEach((dot) =>
  dot.addEventListener("click", () => setHero(Number(dot.dataset.slide))),
);
$$(".filter-chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    activeGenre = chip.dataset.genre;
    $$(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
    renderMovies();
  }),
);
$("#findMovies").addEventListener("click", setFiltersFromSearch);
$("#quickSearchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") setFiltersFromSearch();
});
$("#languageFilter").addEventListener("change", setFiltersFromSearch);
$("#viewAllMovies").addEventListener("click", () => {
  resetFilters();
  $("#movies").scrollIntoView({ behavior: "smooth" });
});
$("#resetFilters").addEventListener("click", resetFilters);
$("#continueSeats").addEventListener("click", showSeatDialog);
$("#dateOptions").addEventListener("click", (e) => {
  const button = e.target.closest("[data-date]");
  if (!button) return;
  currentDate = new Date(button.dataset.date);
  $$(".date-option").forEach((b) => b.classList.toggle("active", b === button));
});
$("#timeOptions").addEventListener("click", (e) => {
  const button = e.target.closest("[data-time]");
  if (!button) return;
  currentTime = button.dataset.time;
  $$(".time-option").forEach((b) => b.classList.toggle("active", b === button));
});
$("#seatMap").addEventListener("click", (e) => {
  const button = e.target.closest("[data-seat]");
  if (!button || button.disabled) return;
  const seat = button.dataset.seat;
  if (selectedSeats.has(seat)) selectedSeats.delete(seat);
  else if (selectedSeats.size >= 8)
    return showToast("You can select up to 8 seats per booking.");
  else selectedSeats.add(seat);
  button.classList.toggle("selected", selectedSeats.has(seat));
  updateSeatSummary();
});
$("#confirmBooking").addEventListener("click", confirmBooking);
$("#doneBooking").addEventListener("click", () => {
  closeDialog("confirmationDialog");
  showToast("Enjoy the show! This was a demo booking.");
});
$$("[data-close]").forEach((button) =>
  button.addEventListener("click", () => closeDialog(button.dataset.close)),
);
$$("dialog").forEach((dialog) =>
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  }),
);
$("#openSearch").addEventListener("click", () => {
  $("#modalSearchInput").value = $("#quickSearchInput").value;
  openDialog("searchDialog");
  setTimeout(() => $("#modalSearchInput").focus(), 80);
});
$("#modalSearchSubmit").addEventListener("click", () => {
  $("#quickSearchInput").value = $("#modalSearchInput").value;
  activeQuery = $("#modalSearchInput").value.trim();
  activeLanguage = "All";
  $("#languageFilter").value = "All";
  activeGenre = "All";
  $$(".filter-chip").forEach((c) =>
    c.classList.toggle("active", c.dataset.genre === "All"),
  );
  renderMovies();
  closeDialog("searchDialog");
  $("#movies").scrollIntoView({ behavior: "smooth" });
});
$("#modalSearchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    $("#modalSearchSubmit").click();
  }
});
$("#profileButton").addEventListener("click", () =>
  openDialog("profileDialog"),
);
$("#locationButton").addEventListener("click", () =>
  openDialog("locationDialog"),
);
$("#saveCity").addEventListener("click", () => {
  const city = $("#citySelect").value;
  $(".location-pill span:not(.chevron)").textContent = city;
  closeDialog("locationDialog");
  showToast(`Cinema location updated to ${city}`);
});
$("#mobileMenu").addEventListener("click", () =>
  $("#mobileNav").classList.toggle("open"),
);
$$(".mobile-nav a").forEach((a) =>
  a.addEventListener("click", () => $("#mobileNav").classList.remove("open")),
);
$("#exploreCinemas").addEventListener("click", () =>
  showToast("Cinema locations are demo options. Choose one when booking."),
);
$$(".copy-code").forEach((button) =>
  button.addEventListener("click", async () => {
    const code = button.dataset.code;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Code ${code} copied!`);
    } catch {
      showToast(`Use offer code: ${code}`);
    }
  }),
);
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openDialog("searchDialog");
    $("#modalSearchInput").focus();
  }
});
renderMovies();
setHero(0);
