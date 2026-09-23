"use strict"

function filter(array, predicate) {
    let result = [];
    for (const element of array) {
        if (predicate(element)) 
            result.push(element);
    }
    console.log(result);
    return result;
}

const numbers = [1, 2, 3, 4, 5]

const even = filter(numbers, n => n % 2 === 0)