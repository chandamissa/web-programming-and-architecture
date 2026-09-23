"use strict"

function mapProduct(products, minPrice) {
    let list = [];
    for (const element of products) {
        if (typeof element.name === 'string') 
            list.push(element.name);
    }
    console.log(list);
    return list;
}

const products = [
  {name: 'Apple', price: 5},
  {name: 'Orange', price: 10},
  {name: 'Banana', price: 3}
]

const names = mapProduct(products)
