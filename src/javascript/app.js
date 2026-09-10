import Player, { PlayerType } from "./player";

export default class App {
    static currentTurn = PlayerType.REAL;

    static initialize() {
        this.real = new Player(PlayerType.REAL);
        this.computer = new Player();
    }

    static switchTurn() {
        this.currentTurn = this.currentTurn == PlayerType.REAL ? PlayerType.COMPUTER : PlayerType.REAL;
    }

    static getRealPrettyGameboard() {
        return this.real.getPrettyGameboard();
    }

    static getComputerPrettyGameboard() {
        return this.computer.getPrettyGameboard();
    }

    static getRealGameboard() {
        return this.real.getGameboard();
    }

    static getComputerGameboard() {
        return this.computer.getGameboard();
    }
}
