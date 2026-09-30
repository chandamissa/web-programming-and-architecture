"use strict"

import { writeFile } from "fs/promises";

export function saveTitles(titles){
    const content = JSON.stringify(titles, null, 2);
    return writeFile("animationTitles.json", content);
}