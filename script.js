// const movieForm = document.querySelector("#movieForm");
// const movieInput = document.querySelector("#movieInput");
// const movieHub = document.querySelector("#movieHub");

// const hamburger = document.querySelector("#hamburger");
// const options = document.querySelector("#options");

// const API_KEY = "f0a80f0f";

// const NO_POSTER =
//     "https://placehold.co/400x600/18181b/a1a1aa?text=No+Poster";


// // MOBILE NAVIGATION

// hamburger.addEventListener("click", () => {

//     options.classList.toggle("hidden");
//     options.classList.toggle("flex");

// });


// // SEARCH MOVIES

// movieForm.addEventListener("submit", async (event) => {

//     event.preventDefault();

//     const searchValue = movieInput.value.trim();

//     if (!searchValue) {
//         return;
//     }

//     searchMovies(searchValue);

// });


// // FETCH MOVIES

// async function searchMovies(movieName) {

//     movieHub.innerHTML = `
//         <div class="col-span-full text-center py-16">

//             <span class="loader"></span>

//             <p class="text-zinc-400 mt-4">
//                 Searching movies...
//             </p>

//         </div>
//     `;

//     try {

//         const response = await fetch(
//             `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`
//         );

//         const data = await response.json();

//         if (data.Response === "True") {

//             displayMovies(data.Search);

//         } else {

//             movieHub.innerHTML = `
//                 <p class="col-span-full text-center text-red-400 text-lg">

//                     ${escapeHTML(data.Error || "No movies found.")}

//                 </p>
//             `;

//         }

//     } catch (error) {

//         movieHub.innerHTML = `
//             <p class="col-span-full text-center text-red-400">

//                 Something went wrong. Please try again.

//             </p>
//         `;

//         console.error(error);

//     }

// }


// // DISPLAY MOVIES

// function displayMovies(movies) {

//     movieHub.innerHTML = "";

//     movies.forEach(movie => {

//         const poster =
//             movie.Poster && movie.Poster !== "N/A"
//                 ? movie.Poster
//                 : NO_POSTER;

//         const card = document.createElement("div");

//         card.className = "movie-card";

//         card.innerHTML = `

//             <a href="movie-details.html?id=${encodeURIComponent(movie.imdbID)}">

//                 <img
//                     src="${poster}"
//                     alt="${escapeHTML(movie.Title)}"
//                     class="movie-poster"
//                     loading="lazy"
//                 >

//                 <div class="p-4">

//                     <h3 class="text-white font-bold text-lg mb-2">

//                         ${escapeHTML(movie.Title)}

//                     </h3>

//                     <p class="text-zinc-400 text-sm">

//                         Release Year: ${escapeHTML(movie.Year)}

//                     </p>

//                     <p class="text-red-500 text-sm mt-2 font-semibold">

//                         View Details →

//                     </p>

//                 </div>

//             </a>

//         `;

//         movieHub.appendChild(card);

//     });

// }


// // BASIC HTML ESCAPING

// function escapeHTML(value) {

//     return String(value ?? "").replace(/[&<>"']/g, char => {

//         const entities = {
//             "&": "&amp;",
//             "<": "&lt;",
//             ">": "&gt;",
//             '"': "&quot;",
//             "'": "&#39;"
//         };

//         return entities[char];

//     });

// }

const API_KEY = "f0a80f0f";

const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");

const movieHub = document.querySelector("#movieHub");
const trendingMovies = document.querySelector("#trendingMovies");
const genreMovies = document.querySelector("#genreMovies");

const watchlist = document.querySelector("#watchlist");
const watchlistCount = document.querySelector("#watchlistCount");

const NO_POSTER =
    "https://placehold.co/400x600/18181b/a1a1aa?text=No+Poster";


// ESCAPE HTML

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// FETCH MOVIES

async function fetchMovies(query) {

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    );

    return await response.json();

}


// FETCH MOVIE DETAILS

async function fetchDetails(id) {

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(id)}`
    );

    return await response.json();

}


// CREATE MOVIE CARD

function createMovieCard(movie) {

    const poster =
        movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : NO_POSTER;

    const card = document.createElement("div");

    card.className = "movie-card p-3";

    card.innerHTML = `

        <a href="movie-details.html?id=${encodeURIComponent(movie.imdbID)}">

            <img
                src="${poster}"
                class="movie-poster rounded-lg"
                alt="${escapeHTML(movie.Title)}"
                loading="lazy"
            >

            <h3 class="font-bold mt-3">
                ${escapeHTML(movie.Title)}
            </h3>

            <p class="text-zinc-400 text-sm mt-1">
                ${escapeHTML(movie.Year)}
            </p>

        </a>

        <button class="watchlist-btn">

            ❤️ Add to Watchlist

        </button>

    `;

    card.querySelector(".watchlist-btn").addEventListener("click", () => {

        addToWatchlist(movie);

    });

    return card;

}


// SEARCH MOVIES

movieForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const query = movieInput.value.trim();

    if (!query) return;

    movieHub.innerHTML = "<p>Searching movies...</p>";

    try {

        const data = await fetchMovies(query);

        movieHub.innerHTML = "";

        if (data.Response === "True") {

            data.Search.forEach(movie => {

                movieHub.appendChild(createMovieCard(movie));

            });

        } else {

            movieHub.innerHTML = `
                <p class="text-red-400">
                    ${escapeHTML(data.Error)}
                </p>
            `;

        }

    } catch (error) {

        movieHub.innerHTML = "<p>Unable to load movies.</p>";

        console.error(error);

    }

});


// TRENDING MOVIES

async function loadTrendingMovies() {

    trendingMovies.innerHTML = "<p>Loading trending movies...</p>";

    const trendingSearches = [
        "Avengers",
        "Batman",
        "Spider-Man",
        "Inception"
    ];

    try {

        const results = await Promise.all(
            trendingSearches.map(fetchMovies)
        );

        trendingMovies.innerHTML = "";

        const movies = [];

        results.forEach(data => {

            if (data.Response === "True") {

                movies.push(...data.Search);

            }

        });

        const uniqueMovies = [
            ...new Map(
                movies.map(movie => [movie.imdbID, movie])
            ).values()
        ];

        uniqueMovies.slice(0, 8).forEach(movie => {

            trendingMovies.appendChild(createMovieCard(movie));

        });

    } catch (error) {

        trendingMovies.innerHTML =
            "<p>Unable to load movies.</p>";

        console.error(error);

    }

}


// GENRE FILTER

async function loadGenreMovies(genre) {

    genreMovies.innerHTML = "<p>Finding movies...</p>";

    try {

        const data = await fetchMovies(genre);

        genreMovies.innerHTML = "";

        if (data.Response !== "True") {

            genreMovies.innerHTML = "<p>No movies found.</p>";

            return;

        }

        const details = await Promise.all(
            data.Search.map(movie => fetchDetails(movie.imdbID))
        );

        const filteredMovies = details.filter(movie =>
            movie.Response === "True" &&
            movie.Genre?.split(",").map(g => g.trim()).includes(genre)
        );

        if (filteredMovies.length === 0) {

            genreMovies.innerHTML =
                "<p>No matching movies found. Try another genre.</p>";

            return;

        }

        filteredMovies.forEach(movie => {

            genreMovies.appendChild(createMovieCard(movie));

        });

    } catch (error) {

        genreMovies.innerHTML =
            "<p>Unable to load genre movies.</p>";

        console.error(error);

    }

}


// GENRE BUTTON EVENTS

document.querySelectorAll(".genre-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".genre-btn").forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        loadGenreMovies(button.dataset.genre);

    });

});


// WATCHLIST

function getWatchlist() {

    return JSON.parse(localStorage.getItem("movieWatchlist")) || [];

}


// ADD TO WATCHLIST

function addToWatchlist(movie) {

    const movies = getWatchlist();

    const exists = movies.some(item =>
        item.imdbID === movie.imdbID
    );

    if (exists) {

        alert("Movie already exists in your watchlist!");

        return;

    }

    movies.push(movie);

    localStorage.setItem(
        "movieWatchlist",
        JSON.stringify(movies)
    );

    displayWatchlist();

}


// REMOVE FROM WATCHLIST

function removeFromWatchlist(id) {

    const movies = getWatchlist().filter(movie =>
        movie.imdbID !== id
    );

    localStorage.setItem(
        "movieWatchlist",
        JSON.stringify(movies)
    );

    displayWatchlist();

}


// DISPLAY WATCHLIST

function displayWatchlist() {

    const movies = getWatchlist();

    watchlist.innerHTML = "";

    watchlistCount.textContent =
        `${movies.length} Movies`;

    if (movies.length === 0) {

        watchlist.innerHTML = `
            <p class="text-zinc-400 col-span-full">
                Your watchlist is empty. Add your favourite movies!
            </p>
        `;

        return;

    }

    movies.forEach(movie => {

        const card = createMovieCard(movie);

        const button = card.querySelector(".watchlist-btn");

        button.textContent = "❌ Remove from Watchlist";

        button.addEventListener("click", () => {

            removeFromWatchlist(movie.imdbID);

        });

        watchlist.appendChild(card);

    });

}


// MOBILE NAVIGATION

const hamburger = document.querySelector("#hamburger");
const options = document.querySelector("#options");

if (hamburger && options) {

    hamburger.addEventListener("click", () => {

        options.classList.toggle("hidden");
        options.classList.toggle("flex");

    });

}


// INITIALIZE WEBSITE

loadTrendingMovies();

loadGenreMovies("Action");

displayWatchlist();