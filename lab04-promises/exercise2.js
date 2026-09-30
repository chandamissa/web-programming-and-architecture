"use strict"

const API_BASE = "https://api.sampleapis.com/movies/";

fetch(`${API_BASE}animation/6`)
  .then((response) => {
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then((movie) => {
    console.log(movie.title);
  });
