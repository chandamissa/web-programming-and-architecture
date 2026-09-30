"use strict"

import { readFile } from "fs/promises";

export function readAndFilter(file) {
     return readFile(file, "utf-8")
        .then(data => {  
            const teams = JSON.parse(data);
            return teams.filter(team => team.goals > 10);
        });
}