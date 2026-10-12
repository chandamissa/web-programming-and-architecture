"use strict"

export function validateArrayElements(arr, elementValidator) {
    return arr.map((elem) => ({
        value: elem,
        isValid: elementValidator(elem)
    }));
}

/*
const numbers = [2, 3, 4, 5];
console.log(validateArrayElements(numbers, n => n % 2 === 0));

const products = [
 { name: "Laptop", category: "Electronics" },
 { name: "Shirt", category: "" },
 { name: "Chair", category: "Furniture" }
];
console.log(validateArrayElements(products, p => p.category.length > 0));
*/