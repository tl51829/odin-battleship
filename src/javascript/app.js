import Player, { PlayerType } from "./player";

export default class App {
    static initialize() {
        this.real = new Player(PlayerType.REAL);
        this.computer = new Player();
    }

    static getRealPrettyGameboard() {
        return this.real.getPrettyGameboard();
    }

    static getComputerPrettyGameboard() {
        return this.computer.getPrettyGameboard();
    }
}
