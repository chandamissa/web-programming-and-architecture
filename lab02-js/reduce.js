"use strict"

function reduce(array, operation, initialValue) {
    
    const hasInitial = initialValue !== undefined;

    let sum = hasInitial ? initialValue : array[0];

    for (let i = hasInitial ? 0 : 1; i < array.length; i++) {
        sum = operation(sum, array[i]);
    }

    console.log(`sum: ${sum}`);
    return sum;
}

const numbers = [1, 2, 3, 4]

const sum = reduce(numbers, (acc, n) => acc + n, 0)