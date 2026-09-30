"use strict"

import { writeFile } from "fs/promises";

export function saveResult(filteredTeams){
    const content = JSON.stringify(filteredTeams, null, 2);
    return writeFile("liga10goals.json", content);
}
