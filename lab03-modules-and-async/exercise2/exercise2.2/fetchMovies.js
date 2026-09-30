"use strict"

const API_BASE = "https://api.sampleapis.com/movies/animation/";

export function fetchMovies() {
    return fetch(`${API_BASE}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }
            return response.json();
        })
        .then((movies) => {
            return movies.map((movie) => movie.title);
        });
}