import Gameboard, { SquareType } from "./gameboard";
import Ship from "./ship";
import { getRandInt } from "./utility";

jest.mock('./utility', () => ({
    ...jest.requireActual("./utility"),
    getRandInt: jest.fn()
}));

describe('test gameboard', () => {
    describe('test receiveAttack function', () => {
        const gameboard = new Gameboard(true);
        const ship = new Ship(1);
        gameboard.placeShip([2, 2], [2, 2], ship);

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
        gameboard.placeShip([2, 2], [2, 2], ship1);
        gameboard.placeShip([4, 4], [4, 4], ship2);

        test('no', () => {
            gameboard.receiveAttack([4, 4]);
            expect(gameboard.isAllShipSunk()).toBe(false);
        });

        test('yes', () => {
            gameboard.receiveAttack([2, 2]);
            expect(gameboard.isAllShipSunk()).toBe(true);
        });
    });

    describe('test playRandomMove function', () => {
        const gameboard = new Gameboard(true);
        const ship = new Ship(2);
        gameboard.placeShip([2, 2], [2, 3], ship);

        getRandInt
            .mockReturnValueOnce(1) // x1
            .mockReturnValueOnce(1) // y1
            .mockReturnValueOnce(2) // x2
            .mockReturnValueOnce(2) // y2
            .mockReturnValueOnce(3) // x3
            .mockReturnValueOnce(2) // y3

        test('miss', () => {
            expect(gameboard.playRandomMove()).toBe(true);
            expect(gameboard.getSquare([1, 1]).getType()).toBe(SquareType.MISSED_ATTACK);
        })

        test('hit', () => {
            expect(gameboard.playRandomMove()).toBe(false);
            expect(gameboard.getSquare([2, 2]).getType()).toBe(SquareType.HIT);

            // check corner squares
            expect(gameboard.getSquare([3, 1]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([1, 1]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([1, 3]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([3, 3]).getType()).toBe(SquareType.MISSED_ATTACK);
        })

        test('sink', () => {
            expect(gameboard.playRandomMove()).toBe(false);
            expect(gameboard.getSquare([2, 3]).getType()).toBe(SquareType.HIT);
            expect(gameboard.getSquare([2, 2]).getType()).toBe(SquareType.HIT);

            // check edge squares
            expect(gameboard.getSquare([1, 4]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([2, 4]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([3, 4]).getType()).toBe(SquareType.MISSED_ATTACK);
            expect(gameboard.getSquare([1, 2]).getType()).toBe(SquareType.MISSED_ATTACK);
        })
    })
});