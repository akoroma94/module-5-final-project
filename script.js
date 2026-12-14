const API_KEY = "56ec2468";
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

// Event Listener
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

sortSelect.addEventListener("change", (e) => {
  sortMovies(e.target.value);
}); 


// Skeleton Loading Cards
function showSkeletons() {
  const skeletons = Array(10)
    .fill(0)
    .map(
      () => `
  <div class="movie-card movie-card--skeleton">
    <div class="movie-card__img movie-card__img--skeleton"></div>
    <div class="movie-card__title movie-card__title--skeleton"></div>
    <div class="movie-card__year movie-card__year--skeleton"></div>
  </div>
  `,
    )
    .join("");
async function fetchMovies(searchTerm = "marvel") { 
}
  moviesGrid.innerHTML = skeletons;
}

// Fetch Movies From API
async function fetchMovies(searchTerm) {
  showSkeletons();

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const data = await res.json();

  if (data.Response === "True") {
    currentMovies = data.Search;
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = "default";
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = "<p>No movies found.</p>";
    currentMovies = [];
  }
}

// Display Movies
function displayMovies(movies) {
  const movieResults = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";

      return `
    <div class="movie-card">
      ${
        poster
          ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">`
          : `<div class="movie-card__poster-placeholder">No Poster Available</div>`
      }
      <h2 class="movie-card__title">${movie.Title}</h2>
      <p class="movie-card__year">${movie.Year}</p>
    </div>
    `;
    })
    .join("");

  moviesGrid.innerHTML = movieResults;
}

// Add error listeners after DOM insertion
moviesGrid.querySelectorAll(".movie-card__img").forEach((img) => {
  img.addEventListener("error", () => {
    const placeholder = document.createElement("div");
    placeholder.className = "movie-card__poster-placeholder";
    placeholder.innerHTML = "Movie Poster<br>Not Available";
    img.replaceWith(placeholder);
  });
});

sortSelect.addEventListener("change", (e) => {
  sortedMovies(e.target.value);
});

function sortMovies(sortType) {
  let sortedMovies = [...currentMovies];
  console.log("Sorting movies by:", sortType);
  console.log("Current movies:", sortedMovies);
  if (sortType === "a-z") {
    sortedMovies = sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    return displayMovies(sortedMovies);
  } else if (sortType === "z-a") {
    sortedMovies = sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    return displayMovies(sortedMovies);
  } else if (sortType === "newest") {
    sortedMovies = sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
    return displayMovies(sortedMovies);
  } else if (sortType === "oldest") {
    sortedMovies = sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
    return displayMovies(sortedMovies);
  } else if (sortType === "a-z") {
  }
}

fetchMovies();