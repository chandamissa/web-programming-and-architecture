"use strict"

function executeFunctions(funCArray) {
    for (const element of funCArray) {
        if (typeof element === 'function') 
            element();
    }
}

function sayHi() {
    console.log('Hi')
}

function sayBye() {
    console.log('Bye')
}

executeFunctions([sayHi, "Oops", , sayBye])