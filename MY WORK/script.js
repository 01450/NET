const API_KEY = "YOUR_API_KEY_HERE";

const hero = document.querySelector(".hero");
const title = document.getElementById("movieTitle");
const desc = document.getElementById("movieDesc");
const row = document.getElementById("movieRow");

// FETCH TRENDING MOVIES
fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`)
  .then(res => res.json())
  .then(data => {
    const movies = data.results;

    // HERO MOVIE
    const randomMovie = movies[Math.floor(Math.random() * movies.length)];

    hero.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${randomMovie.backdrop_path})`;
    title.textContent = randomMovie.title;
    desc.textContent = randomMovie.overview;

    // MOVIE ROW
    movies.forEach(movie => {
      const img = document.createElement("img");
      img.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
      row.appendChild(img);
    });
  });
  document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const inputs = document.querySelectorAll("input");
  const password = inputs[2].value;
  const confirm = inputs[3].value;

  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  alert("Account created successfully 🎉");

  // redirect to home
  window.location.href = "index.html";
});
