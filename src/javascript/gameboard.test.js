import Gameboard, { SquareType } from "./gameboard";
import Ship from "./ship";

describe('test gameboard', () => {
    describe('test receiveAttack function', () => {
        const gameboard = new Gameboard();
        const ship = new Ship(1);
        gameboard.placeShipAtCoord(ship, [2, 2])

        test('miss', () => {
            gameboard.receiveAttack([2, 3]);
            expect(gameboard.getSquare([2, 3]).getType()).toBe(SquareType.MISSED_ATTACK);
        });

        test('hit', () => {
            gameboard.receiveAttack([2, 2]);
            expect(gameboard.getSquare([2, 2]).getType()).toBe(SquareType.HIT);
            expect(gameboard.getSquare([2, 2]).hasNoShip()).toBe(false);
            expect(gameboard.getSquare([2, 2]).getShip().isSunk()).toBe(true);
        });
    });
});