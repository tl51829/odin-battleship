import Gameboard, { SquareType } from "./gameboard";
import Ship from "./ship";

describe('test gameboard', () => {
    describe('test receiveAttack function', () => {
        const gameboard = new Gameboard(true);
        const ship = new Ship(1);
        gameboard.placeShip([2, 2], [2, 2], ship)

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

    describe('test isAllShipSunk function', () => {
        const gameboard = new Gameboard(true);
        const ship1 = new Ship(1);
        const ship2 = new Ship(1);
        gameboard.placeShip([2, 2], [2, 2], ship1)
        gameboard.placeShip([4, 4], [4, 4], ship2)

        test('no', () => {
            gameboard.receiveAttack([4, 4]);
            expect(gameboard.isAllShipSunk()).toBe(false);
        });

        test('yes', () => {
            gameboard.receiveAttack([2, 2]);
            expect(gameboard.isAllShipSunk()).toBe(true);
        });
    });
});