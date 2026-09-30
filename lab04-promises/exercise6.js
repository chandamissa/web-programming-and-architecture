"use strict"

import { fetchAndSavePoster } from "./exercise4.js"
import { wait } from "./exercise5.js"

function fetchAndSavePosterDelayed(id, ms) {
  return wait(ms)
    .then(() => {
        return fetchAndSavePoster(id);
    });
  }

console.log("Waiting before saving...");

fetchAndSavePosterDelayed(6, 2000)
  .then(() => console.log("Poster saved after delay"))
  .catch((error) => console.error("Error:", error.message));