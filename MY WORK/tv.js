const API_KEY = "19d0e474686efba55a4170bf1a672016";
const IMG = "https://image.tmdb.org/t/p/w500";

let allMovies = [];

// Fetch movies
async function fetchMovies(query, containerId) {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${query}`
  );
  const data = await res.json();

  displayMovies(data.results, containerId);
}

// Display movies
function displayMovies(movies, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  movies.forEach(movie => {
    if (!movie.poster_path) return;

    allMovies.push(movie);

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${IMG}${movie.poster_path}" alt="${movie.name}">
      <div class="card-buttons">
        <button class="play-btn">▶</button>
        <button class="list-btn">+ My List</button>
      </div>
    `;

    // PLAY BUTTON
    div.querySelector(".play-btn").addEventListener("click", () => {
      alert("Playing " + movie.name);
    });

    // ADD TO LIST
    const listBtn = div.querySelector(".list-btn");
    listBtn.addEventListener("click", () => {
      let list = JSON.parse(localStorage.getItem("myList")) || [];

      if (!list.find(item => item.id === movie.id)) {
        list.push(movie);
        localStorage.setItem("myList", JSON.stringify(list));
        listBtn.classList.add("active");
        listBtn.innerText = "✓ Added";
      }
    });

    container.appendChild(div);
  });
}

// Load categories
fetchMovies("cartoon", "kids");
fetchMovies("teen drama", "teens");
fetchMovies("crime", "adults");

// SEARCH FUNCTION
document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  const allCards = document.querySelectorAll(".card");

  allCards.forEach((card, index) => {
    const movie = allMovies[index];

    if (movie && movie.name.toLowerCase().includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});