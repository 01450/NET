const API_KEY = "19d0e474686efba55a4170bf1a672016";
const IMG = "https://image.tmdb.org/t/p/w500";

let allMovies = [];

// FETCH MOVIES
async function fetchMovies(url, containerId) {
  const res = await fetch(url);
  const data = await res.json();
  displayMovies(data.results, containerId);
}

// DISPLAY
function displayMovies(movies, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  movies.forEach(movie => {
    if (!movie.poster_path) return;

    allMovies.push(movie);

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${IMG}${movie.poster_path}" alt="${movie.title}">
      <div class="card-buttons">
        <button class="play-btn">▶</button>
        <button class="list-btn">+ My List</button>
      </div>
    `;

    // PLAY
    div.querySelector(".play-btn").addEventListener("click", () => {
      alert("Playing " + movie.title);
    });

    // MY LIST
    const listBtn = div.querySelector(".list-btn");

    listBtn.addEventListener("click", () => {
      let list = JSON.parse(localStorage.getItem("myList")) || [];

      const exists = list.find(item => item.id === movie.id);

      if (!exists) {
        list.push(movie);
        localStorage.setItem("myList", JSON.stringify(list));
        listBtn.innerText = "✓ Added";
        listBtn.classList.add("active");
      } else {
        list = list.filter(item => item.id !== movie.id);
        localStorage.setItem("myList", JSON.stringify(list));
        listBtn.innerText = "+ My List";
        listBtn.classList.remove("active");
      }
    });

    container.appendChild(div);
  });
}

// LOAD DATA
fetchMovies(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`, "trending");

fetchMovies(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`, "action");

fetchMovies(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`, "comedy");

// SEARCH
document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    const movie = allMovies[index];

    if (movie && movie.title.toLowerCase().includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});