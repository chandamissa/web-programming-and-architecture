"use strict"

import { writeFile } from "fs/promises"

const API_BASE = "https://api.sampleapis.com/movies/";

export function fetchAndSavePoster(id) {
    return fetch(`${API_BASE}animation/${id}`)
        .then((response) => {

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            return response.json(); 
        })
        .then((movie) => {
            const url = movie.posterURL;

            return fetch(url);
        })
        .then((response) => {
            if(!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            return response.arrayBuffer();
        })
        .then((arrayBuffer) => {
            const buffer = Buffer.from(arrayBuffer);
            
            return writeFile(`poster-${id}.jpg`, buffer);
        })
}

fetchAndSavePoster(5)
  .then(() => console.log("Poster saved"))
  .catch((error) => console.error("Error:", error.message));