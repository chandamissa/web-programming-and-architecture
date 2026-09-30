"use strict"

import { fetchMovieName } from "./exercise3/fetchMovieName.js"
import { wait } from "./exercise5.js"

function fetchMovieNames2(...ids) {
  return Promise.all(
    ids.map((id) => {
       return wait(500)
        .then(() => { return fetchMovieName(id) })
    })
  );
}

fetchMovieNames2(6, 22, 7)
  .then((names) => console.log(names))
  .catch((error) => console.error("Error:", error.message));

