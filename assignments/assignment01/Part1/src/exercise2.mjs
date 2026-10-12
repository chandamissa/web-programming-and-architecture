"use strict"

import { validateArrayElements } from "./exercise1.mjs"

export function validateAndCorrectArray(arr, elementValidator, defaultValue) {
  
  const validated = validateArrayElements(arr, elementValidator);

    return {
        correctedArray: validated.map(item => 
        item.isValid ? item.value : defaultValue
    ),
        invalidElements: validated
        .filter(item => !item.isValid)
        .map(item => item.value)
    };
}
