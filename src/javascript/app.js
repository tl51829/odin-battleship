import Player, { PlayerType } from "./player";

export default class App {
    static initialize() {
        this.real = new Player(PlayerType.REAL);
        this.computer = new Player();
    }

    static getRealArrayGameboard() {
        return this.real.gameboard.gameboard;
    }

    static getComputerArrayGameboard() {
        return this.computer.gameboard.gameboard;
    }
}
