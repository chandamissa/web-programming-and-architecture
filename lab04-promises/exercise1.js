"use strict"

const API_BASE = "https://api.sampleapis.com/movies/";

fetch(`${API_BASE}animation`)
  .then((response) => {
    return response.json()
  })
  .then((animation) => {
    console.log(animation.length)
  });
