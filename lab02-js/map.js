"use strict"

function map(array, transformation) {
    let result = [];
    for (const element of array) {
        result.push(transformation(element));
    }
    console.log(result);
    return result;
}

const numbers = [1, 2, 3]

const doubled = map(numbers, n => n * 2)