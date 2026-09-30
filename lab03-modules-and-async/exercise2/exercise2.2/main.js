"use strict"

import { fetchMovies } from "./fetchMovies.js";
import { saveTitles } from "./saveTitles.js";

function main() {

    fetchMovies()
        .then(titles => {
            return saveTitles(titles);
        })
        .then(() => {
            console.log("File 'animationTitles.json' created");
        })
        .catch(err => 
            console.error(`An error occurred: `, err)
        );
    }

main();
