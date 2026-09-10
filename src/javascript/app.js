import Player, { PlayerType } from "./player";

export default class App {
    static initialize() {
        this.real = new Player(PlayerType.REAL);
        this.computer = new Player();

        this.currentTurn = PlayerType.REAL;
        this.computerPlaying = false;

        this.gameOngoing = true;
        this.winner = PlayerType.REAL;
    }

    static switchTurn() {
        this.currentTurn = this.currentTurn == PlayerType.REAL ? PlayerType.COMPUTER : PlayerType.REAL;
    }

    static endGame(winner) {
        this.gameOngoing = false;
        this.winner = winner
    }

    static getComputerGameboard() {
        return this.computer.getGameboard();
    }

    static getRealGameboard() {
        return this.real.getGameboard();
    }

    static getRealPrettyGameboard() {
        return this.real.getPrettyGameboard();
    }

    static getComputerPrettyGameboard() {
        return this.computer.getPrettyGameboard();
    }

    static playComputerTurn() {
        return this.real.playRandomMove();
    }

    static createNewRealPlayer() {
        this.real = new Player(PlayerType.REAL);
    }
}
