import Ship from "./ship"
import { getRandInt } from "./utility";
import Gameboard, { SquareType } from "./gameboard";

jest.mock("./utility", () => ({
    ...jest.requireActual("./utility"),
    getRandInt: jest.fn()
}));

test('ship: hit', () => {
    const ship = new Ship(3);
    expect(ship.getHit()).toBe(0);
    ship.hit();
    expect(ship.getHit()).toBe(1);
    ship.hit();
    expect(ship.getHit()).toBe(2);
});

test('ship: isSunk', () => {
    const ship = new Ship(2);
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test('ship: placeShipRandomly', () => {
    const ship = new Ship(3);
    const gameboard = new Gameboard(true);

    // valid ship placement
    getRandInt
        .mockReturnValueOnce(0) // Direction: LEFT
        .mockReturnValueOnce(5) // X: 5
        .mockReturnValueOnce(4); // Y: 4

    // place ship on gameboard
    ship.placeShipRandomly(gameboard, 10);

    // make sure ship placed in all squares expected
    for (const coord of [[4, 5], [4, 4], [4, 3]]) {
        const square = gameboard.getSquare(coord);
        expect(square.getType()).toBe(SquareType.SHIP);
        expect(square.getShip()).toBe(ship);
    }
})

test('ship: placeShipRandomly 2', () => {
    const ship = new Ship(5);
    const gameboard = new Gameboard(true)

    getRandInt
        // invalid ship placement (invalid coordinate on gameboard)
        .mockReturnValueOnce(3) // Direction: DOWN
        .mockReturnValueOnce(6) // X: 6
        .mockReturnValueOnce(9) // Y: 9
        // valid ship placement
        .mockReturnValueOnce(2) // Direction: UP
        .mockReturnValueOnce(3) // X: 3
        .mockReturnValueOnce(4); // Y: 4

    // place ship on gameboard
    ship.placeShipRandomly(gameboard, 10);

    // make sure ship placed in all squares expected
    for (const coord of [[4, 3], [3, 3], [2, 3], [1, 3], [0, 3]]) {
        const square = gameboard.getSquare(coord);
        expect(square.getType()).toBe(SquareType.SHIP);
        expect(square.getShip()).toBe(ship);
    }
})