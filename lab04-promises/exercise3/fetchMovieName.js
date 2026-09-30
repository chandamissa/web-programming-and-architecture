"use strict"

const API_BASE = "https://api.sampleapis.com/movies/";

export function fetchMovieName(id) {
  return fetch(`${API_BASE}animation/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    })
    .then((movie) => {
      return movie.title;
    });
}
