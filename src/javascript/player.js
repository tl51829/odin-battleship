import Gameboard from "./gameboard";

export const PlayerType = Object.freeze({
    REAL: "real",
    COMPUTER: "computer"
})

export default class Player {
    constructor(playerType=PlayerType.COMPUTER) {
        this.playerType = playerType;
        this.gameboard = new Gameboard();
    }
}