"use strict"

import { readFile } from "fs/promises";

export function readAndFilter(file) {
     return readFile(file, "utf-8")
        .then(data => {  
            const games = JSON.parse(data);
            return games.filter(team => team.goals > 10);
        });
}