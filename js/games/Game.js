import { Tablero} from "./SubmarineGame/js/Tablero.js";

const GAMES = {
    Submarine: 'Submarine'
}

const Game = (game, UIcontrol) => {
    if (game === GAMES.Submarine) {
        return new Tablero(UIcontrol);
        
    }
}

export { GAMES, Game };