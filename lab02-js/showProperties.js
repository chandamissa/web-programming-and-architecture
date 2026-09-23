"use strict"

function showProperties(obj) {
    for (const prop in obj) {
        console.log(prop + ": " + typeof obj[prop]);
    }
}

const o = { a: 1, b: 'Thor', c: [1, 2, 3], d: { x: 10 } }; 
showProperties(o);
