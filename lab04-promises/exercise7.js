"use strict"

import { fetchMovieName } from "./exercise3/fetchMovieName.js"
import { wait } from "./exercise5.js"

function fetchMovieNames(...ids) {
    return ids.reduce((chain, id) => {
      return chain.then((names) => {
        return wait(500)
          .then(() => fetchMovieName(id))
          .then((newName) => {
            names.push(newName);
            return names;
          });
      });
    }, Promise.resolve([]));
}

fetchMovieNames(6, 22, 7)
  .then((names) => console.log(names))
  .catch((error) => console.error("Error:", error.message));

