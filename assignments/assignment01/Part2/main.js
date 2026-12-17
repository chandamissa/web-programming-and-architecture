"use strict"

import {readAndFilter} from "./readAndFilter.js";
import {saveResult} from "./saveResult.js";

function main() {

    readAndFilter("./game-ids.json")
        .then(filteredTeams => {
            return saveResult(filteredTeams);
        })
        .then(() => {
            console.log("File 'liga10goals.json' created");
        })
        .catch(err => 
            console.error(`An error occurred: `, err)
        );
    }

main();
