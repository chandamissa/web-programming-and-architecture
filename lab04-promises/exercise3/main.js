"use strict"

import { fetchMovieName } from "./fetchMovieName.js";

function main() {
  fetchMovieName(6)
    .then((name) => {
      console.log(name);
    })
    .catch((error) => {
      console.error(`Error: `, error.message);
    });
}

main();