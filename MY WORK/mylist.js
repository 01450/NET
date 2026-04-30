const IMG = "https://image.tmdb.org/t/p/w500";

const container = document.getElementById("listContainer");
const searchInput = document.getElementById("searchList");
const clearBtn = document.getElementById("clearBtn");

let savedList = [];

// LOAD LIST
function loadList() {
  savedList = JSON.parse(localStorage.getItem("myList")) || [];
  displayMovies(savedList);
}

// DISPLAY MOVIES
function displayMovies(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p class="empty">Your list is empty</p>`;
    return;
  }

  list.forEach(movie => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${IMG}${movie.poster_path}" alt="${movie.name}">
      <div class="card-buttons">
        <button class="play-btn">▶</button>
        <button class="remove-btn">Remove</button>
      </div>
    `;

    // PLAY
    div.querySelector(".play-btn").addEventListener("click", () => {
      alert("Playing " + movie.name);
    });

    // REMOVE
    div.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromList(movie.id);
    });

    container.appendChild(div);
  });
}

// REMOVE
function removeFromList(id) {
  savedList = savedList.filter(movie => movie.id !== id);
  localStorage.setItem("myList", JSON.stringify(savedList));
  displayMovies(savedList);
}

// CLEAR ALL
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("myList");
  savedList = [];
  displayMovies(savedList);
});

// SEARCH (ONLY ONE CLEAN VERSION)
searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  const filtered = savedList.filter(movie =>
    movie.name.toLowerCase().includes(value)
  );

  displayMovies(filtered);
});

// INITIAL LOAD
loadList();