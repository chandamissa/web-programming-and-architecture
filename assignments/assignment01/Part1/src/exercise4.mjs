"use strict"

export function checkItemsExist(validItems, key) {
  
  const validKeys = validItems.map(item => item[key]);

  return function(items) {
    return items.every(item => validKeys.includes(item[key])); 
  };

}

/*
const validProducts = [
   { sku: "A123", name: "Laptop" },
   { sku: "B456", name: "Mouse" },
   { sku: "C789", name: "Keyboard" }
];


const checkProducts = checkItemsExist(validProducts, "sku");


console.log(checkProducts([{ sku: "A123" }, { sku: "B456" }])); // true
console.log(checkProducts([{ sku: "A123" }, { sku: "X999" }])); // false
*/