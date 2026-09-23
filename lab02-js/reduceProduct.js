"use strict"

function reduceProduct(products) {
    let sum = 0;
    for (const element of products) {
        sum += element.price;
    }
    console.log("total: " + sum);
    return sum;
} 

const products = [
  {name: 'Apple', price: 5},
  {name: 'Orange', price: 10},
  {name: 'Banana', price: 3}
]

const total = reduceProduct(products)
