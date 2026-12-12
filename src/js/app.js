import { renderGames } from "./render-games.js";
import { games } from "./games.js";
const gameContainer = document.querySelector('[data-games]')
renderGames(gameContainer, games)