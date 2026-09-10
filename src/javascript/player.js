import Gameboard, { SquareType } from "./gameboard";

export const PlayerType = Object.freeze({
    REAL: "real",
    COMPUTER: "computer"
})

export default class Player {
    constructor(playerType=PlayerType.COMPUTER) {
        this.playerType = playerType;
        this.gameboard = new Gameboard();
    }

    getPlayerType() {
        return this.playerType;
    }

    getGameboard() {
        return this.gameboard;
    }

    // get 2D array of string representing board to display
    // for rendering
    getPrettyGameboard() {
        const gameboardArray = this.gameboard.getGameboard();
        const prettyDisplayArray = Array.from(
            { length: gameboardArray.length },
            () => Array(gameboardArray.length).fill("")
        )
        gameboardArray.forEach((row, y) => {
            row.forEach((square, x) => {
                // HIT -> x
                // MISSED_ATTACK -> -
                // SHIP -> o (only for real player)
                // EMPTY -> "" (by default)
                switch (square.getType()) {
                    case SquareType.HIT:
                        prettyDisplayArray[y][x] = "x";
                        break;
                    case SquareType.MISSED_ATTACK:
                        prettyDisplayArray[y][x] = "-";
                        break;
                    case SquareType.SHIP:
                        if (this.playerType == PlayerType.REAL) {
                            prettyDisplayArray[y][x] = "o";
                        }
                        break;
                }
            });
        });
        return prettyDisplayArray;
    }

    playRandomMove() {
        return this.gameboard.playRandomMove();
    }
}