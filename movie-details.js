const movieDetail = document.querySelector("#movie-detail");

const params = new URLSearchParams(location.search);

const imdbID = params.get("id");

const API_KEY = "f0a80f0f";

const NO_POSTER =
    "https://placehold.co/400x600/18181b/a1a1aa?text=No+Poster";


if (imdbID) {

    searchMovie(imdbID);

} else {

    movieDetail.innerHTML = `

        <div class="text-center py-20">

            <p class="text-zinc-400 text-lg mb-4">

                No movie selected.

            </p>

            <a href="index.html"
                class="text-red-500 hover:underline">

                Return to Search

            </a>

        </div>

    `;

}


// FETCH MOVIE DETAILS

async function searchMovie(id) {

    try {

        const response = await fetch(

            `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(id)}&plot=full`

        );

        const data = await response.json();

        if (data.Response === "True") {

            displayMovie(data);

        } else {

            movieDetail.innerHTML = `

                <div class="text-center py-20">

                    <p class="text-red-400 text-xl">

                        ${escapeHTML(data.Error || "Movie not found.")}

                    </p>

                    <a href="index.html"
                        class="text-zinc-400 underline">

                        Back to Search

                    </a>

                </div>

            `;

        }

    } catch (error) {

        movieDetail.innerHTML = `

            <p class="text-center text-red-400 py-20">

                Error loading movie details.

            </p>

        `;

        console.error(error);

    }

}


// DISPLAY MOVIE DETAILS

function displayMovie(data) {

    document.title = `${data.Title} - MovieHub`;

    const poster =
        data.Poster && data.Poster !== "N/A"
            ? data.Poster
            : NO_POSTER;

    movieDetail.innerHTML = `

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8
        bg-zinc-900 border border-zinc-800 p-6 sm:p-8 rounded-2xl">


            <!-- POSTER -->

            <div class="flex justify-center">

                <img
                    src="${poster}"
                    alt="${escapeHTML(data.Title)}"
                    class="w-full max-w-sm rounded-xl shadow-2xl object-cover"
                >

            </div>


            <!-- INFORMATION -->

            <div class="lg:col-span-2 space-y-6">


                <h1 class="text-3xl sm:text-4xl font-bold text-white">

                    ${escapeHTML(data.Title)}

                </h1>


                <!-- MOVIE INFO -->

                <div class="flex flex-wrap gap-3 text-sm">

                    <span class="info-badge">

                        ${escapeHTML(data.Released)}

                    </span>

                    <span class="info-badge">

                        ${escapeHTML(data.Rated)}

                    </span>

                    <span class="info-badge">

                        ${escapeHTML(data.Runtime)}

                    </span>

                    <span class="info-badge text-red-400">

                        ${escapeHTML(data.Genre)}

                    </span>

                    <span class="info-badge text-yellow-400">

                        ⭐ ${escapeHTML(data.imdbRating)} / 10

                    </span>

                </div>


                <!-- PLOT -->

                <div class="detail-box">

                    <h2 class="section-title">

                        Plot Overview

                    </h2>

                    <p class="text-zinc-300 leading-relaxed">

                        ${escapeHTML(data.Plot)}

                    </p>

                </div>


                <!-- ADDITIONAL DETAILS -->

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">


                    <div class="detail-box">

                        <h3 class="section-title">Director</h3>

                        <p>${escapeHTML(data.Director)}</p>

                    </div>


                    <div class="detail-box">

                        <h3 class="section-title">Writer</h3>

                        <p>${escapeHTML(data.Writer)}</p>

                    </div>


                    <div class="detail-box sm:col-span-2">

                        <h3 class="section-title">Actors</h3>

                        <p>${escapeHTML(data.Actors)}</p>

                    </div>


                    <div class="detail-box">

                        <h3 class="section-title">Language</h3>

                        <p>${escapeHTML(data.Language)}</p>

                    </div>


                    <div class="detail-box">

                        <h3 class="section-title">Country</h3>

                        <p>${escapeHTML(data.Country)}</p>

                    </div>


                </div>


                <!-- IMDb BUTTON -->

                <a
                    href="https://www.imdb.com/title/${encodeURIComponent(data.imdbID)}/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-block bg-red-600 hover:bg-red-700
                    px-6 py-3 rounded-xl font-semibold transition">

                    View on IMDb →

                </a>


            </div>

        </div>

    `;

}


// HTML ESCAPING

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}