# Pokémon Memory Game

A React memory game: click each Pokémon card once without repeating a click. The cards reshuffle after every turn.

**Live demo:** https://memory-card-mocha.vercel.app/

## Features

- 12 cards with official artwork pulled from the [PokeAPI](https://pokeapi.co/)
- Current score and best score tracking
- Board reshuffles after every click; clicking a card twice resets the score
- Win screen with a "Play Again" option after all 12 cards are found

## Tech

React 18, JavaScript, HTML, CSS, Vite, ESLint, deployed on Vercel

## How it works

- On load, the app fetches all 12 Pokémon in parallel with `async/await` and `Promise.all`, then renders the board once every request has resolved.
- Game state (score, best score, and which cards have been clicked) lives in React hooks in `App.jsx` and is passed down to the `Gameboard` and `Card` components through props.
- State updates use functional updates (`setState(prev => ...)`) so each click works from the latest state.

## Running locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
```

## What I'd improve next

- Check `response.ok` on each fetch and show an error message if the API fails
- Replace the blank loading screen with a proper loading indicator
- Use a Fisher-Yates shuffle instead of sorting with `Math.random()`, which doesn't shuffle evenly