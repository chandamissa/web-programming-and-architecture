"use strict"

function filterProduct(products, minPrice) {
    let list = [];
    for (const element of products) {
        if (element.price > minPrice) 
            list.push(element);
        
    }
    console.log(list);
    return list;
}

const products = [
  {name: 'Apple', price: 5},
  {name: 'Orange', price: 10},
  {name: 'Banana', price: 3}
]

const expensive = filterProduct(products, 4)
