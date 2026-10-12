"use strict"

export function timeExecution(object, method) {
  
  const originalMethod = object[method];

  return function() {
    return method.apply(null, Number)
  }

}
