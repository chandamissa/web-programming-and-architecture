"use strict"

export function wait(ms) {
  return new Promise((resolve, reject) => {
    setTimeout(resolve, ms);
  });
}


/*
console.log("Starting...");

wait(2000)
  .then(() => console.log("2 seconds passed!"))
  .catch((error) => console.error("Error:", error.message));
*/