import Player, { PlayerType } from "./player";

export default class App {

    static initialize() {
        this.real = new Player(PlayerType.REAL);
        this.computer = new Player();
        this.currentTurn = PlayerType.REAL;
        this.gameOngoing = true;
        this.winner = PlayerType.REAL;
        this.computerPlaying = false;
    }

    static switchTurn() {
        this.currentTurn = this.currentTurn == PlayerType.REAL ? PlayerType.COMPUTER : PlayerType.REAL;
    }

    static updateWinner(loser) {
        this.winner = loser == PlayerType.REAL ? PlayerType.COMPUTER : PlayerType.REAL;
    }

    static getGameboard(player) {
        return player == PlayerType.REAL ? this.real.getGameboard() : this.computer.getGameboard();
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
}
