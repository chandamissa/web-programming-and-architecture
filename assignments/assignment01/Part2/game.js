"use strict"

const apiKey = process.env.RAWG_API_KEY;
const baseUrl = `https://api.rawg.io/api/games`

export function fetchGameDetails(id) {

    if (!apiKey) { 
        return Promise.reject(
            new Error("RAWG_API_KEY not foud.")
        ); 
    }

    return fetch(`${baseUrl}/${id}?key=${apiKey}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }
            return response.json();
        })
        .then((game) => {
            return {
                id: game.id,
                name: game.name,
                score: game.metacritic,
                platforms: game.platforms.map(p => p.platform.name)
            }
        });
}