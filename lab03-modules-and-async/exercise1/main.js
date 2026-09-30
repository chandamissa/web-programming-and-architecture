"use strict"

import { map, filter } from "./functions.js";

function main() {
const numbers = [1, 2, 3, 4, 5];

const even = filter(numbers, (n) => n % 2 === 0);
console.log(even); // even: [2, 4]

const doubled = map(numbers, (n) => n * 2);
console.log(doubled);
// doubled: [2, 4, 6, 8, 10]

}

main();