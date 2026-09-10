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

    getPrettyGameboard() {
        const gameboardArray = this.gameboard.getGameboard();
        const prettyDisplayArray = Array.from(
            { length: gameboardArray.length },
            () => Array(gameboardArray.length).fill("")
        )
        gameboardArray.forEach((row, y) => {
            row.forEach((square, x) => {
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