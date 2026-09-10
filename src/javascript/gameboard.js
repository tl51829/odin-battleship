import Ship, { Direction } from "./ship"
import { getRandInt, range } from "./utility"

const SHIPS = [5, 4, 3, 2, 2, 1, 1];
export const BOARD_SIZE = 10;

export const SquareType = Object.freeze({
    EMPTY: "empty",
    SHIP: "ship",
    HIT: "hit",
    MISSED_ATTACK: "missed attack"
});

class Square {
    constructor(type=SquareType.EMPTY, ship=null) {
        this.type = type;
        this.ship = ship;
    }

    getShip() {
        return this.ship;
    }

    getType() {
        return this.type;
    }

    setShip(ship) {
        this.ship = ship;
    }

    setType(type) {
        this.type = type;
    }

    hasNoShip() {
        return this.ship === null;
    }

    // places a ship onto square
    placeShip(ship) {
        this.setShip(ship);
        this.setType(SquareType.SHIP);
    }
}

export default class Gameboard {
    constructor(empty=false) {
        // initialize gameboard as a 2D array of Squares
        this.gameboard = Array.from(
            { length: BOARD_SIZE },
            () => Array.from(
                { length: BOARD_SIZE },
                () => new Square()
            )
        );

        // list of ships
        this.ships = [];

        if (!empty) {
            this.placeShipsRandomly();
        }
    }

    getGameboard() {
        return this.gameboard;
    }

    // given a coordinate, return square on coordinate
    getSquare(coord) {
        const [y, x] = coord
        return this.gameboard[y][x];
    }

    // place all ships in constant SHIPS randomly
    placeShipsRandomly(){
        // Place each ship on gameboard
        for (const size of SHIPS) {
            this.#placeShipRandomly(size);
        }
    }

    // place ship randomly (private function used by placeShipsRandomly)
    #placeShipRandomly(size) {
        const newShip = new Ship(size);
        newShip.placeShipRandomly(this, BOARD_SIZE)
    }

    // actually place ship on gameboard
    placeShip(startCoord, endCoord, ship, direction=Direction.LEFT) {
        this.ships.push(ship);
        ship.startCoord = startCoord;
        ship.endCoord = endCoord;
        ship.direction = direction;

        const [startY, startX] = startCoord;
        const [endY, endX] = endCoord;

        if (direction == Direction.LEFT || direction == Direction.RIGHT) {
            // for all square, place ship
            const xValues = range(startX, endX);
            for (const xValue of xValues) {
                this.placeShipAtCoord(ship, [startY, xValue])
            }
        } else {
            // for all square, place ship
            const yValues = range(startY, endY);
            for (const yValue of yValues) {
                this.placeShipAtCoord(ship, [yValue, startX])
            }
        }
    }

    placeShipAtCoord(ship, coord) {
        this.getSquare(coord).placeShip(ship);
    }

    // is coordinate an actual coordinate on gameboard
    isValidCoordinate(coordinate) {
        const [y, x] = coordinate;
        return x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE;
    }

    // is the ship placement a valid one
    isValidShipPlacement(startCoord, endCoord, direction) {
        if (!this.isValidCoordinate(startCoord) || !this.isValidCoordinate(endCoord)) {
            return false;
        }
        
        const [startY, startX] = startCoord;
        const [endY, endX] = endCoord;

        if (direction == Direction.LEFT || direction == Direction.RIGHT) {
            // for each square
            const xValues = range(startX, endX);
            for (let i = 0 ; i < xValues.length ; i++) {
                const xValue = xValues[i];
                // 2D array of whether surrounding square is empty
                const mapping = this.isSurroundingEmpty([startY, xValue]);

                // make sure above and below square is empty
                if (!mapping[0][1] || !mapping[2][1]) {
                    return false;
                }
                
                // make sure the edge squares of the ship edge is empty
                if ((direction == Direction.LEFT && i == 0) || 
                    (direction == Direction.RIGHT && i == xValues.length - 1)) {
                    if (!mapping[0][2] || !mapping[1][2] || !mapping[2][2]) {
                        return false;
                    }
                }

                if ((direction == Direction.RIGHT && i == 0) || 
                    (direction == Direction.LEFT && i == xValues.length - 1)) {
                    if (!mapping[0][0] || !mapping[1][0] || !mapping[2][0]) {
                        return false;
                    }
                }
            }
        } else {
            const yValues = range(startY, endY);
            for (let i = 0 ; i < yValues.length ; i++) {
                const yValue = yValues[i];
                // 2D array of whether surrounding square is empty
                const mapping = this.isSurroundingEmpty([yValue, startX]);

                // make sure left and right square is empty
                if (!mapping[1][0] || !mapping[1][2]) {
                    return false;
                }
                
                // make sure the edge squares of the ship edge is empty
                if ((direction == Direction.UP && i == 0) || 
                    (direction == Direction.DOWN && i == yValues.length - 1)) {
                    if (!mapping[2][0] || !mapping[2][1] || !mapping[2][2]) {
                        return false;
                    }
                }

                if ((direction == Direction.DOWN && i == 0) || 
                    (direction == Direction.UP && i == yValues.length - 1)) {
                    if (!mapping[0][0] || !mapping[0][1] || !mapping[0][2]) {
                        return false;
                    }
                }
            }
        }

        return true;
    }

    isAllShipSunk() {
        return this.ships.every(ship => ship.isSunk());
    }

    // given a coordinate to a square, return a 2D array of whether its surrounding square is empty
    // *invalid squares are counted as empty squares (squares outside the gameboard)
    isSurroundingEmpty(coordinate) {
        const [y, x] = coordinate;
        const steps = [[0, 1], [0, -1], [-1, 0], [-1, 1], [-1, -1], [1, 0], [1, 1], [1, -1]];
        const mapping = Array.from(
            { length: 3 },
            () => Array(3).fill(false)
        ) // 2D array to be returned

        for (const step of steps) {
            const [dy, dx] = step
            const newY = y + dy;
            const newX = x + dx;

            // invalid squares are empty
            if (!this.isValidCoordinate([newY, newX])) {
                mapping[dy + 1][dx + 1] = true;
                continue;
            }

            // if square has no ship, it is empty
            const squareToCheck = this.getSquare([newY, newX]);
            if (squareToCheck.hasNoShip()) {
                mapping[dy + 1][dx + 1] = true;
            }
        }
        return mapping;
    }

    // given a coordinate, receive attack (set square to another SquareType)
    // return a boolean representing whether attack missed (true = missed, false = not missed)
    receiveAttack(coord) {
        const square = this.getSquare(coord);

        // if square already hit (HIT or MISSED_ATTACK), don't need to do anything
        if (square.getType() == SquareType.HIT || square.getType() == SquareType.MISSED_ATTACK) {
            return false;
        }

        // if square is EMPTY, attack missed
        if (square.getType() == SquareType.EMPTY) {
            square.setType(SquareType.MISSED_ATTACK);
            return true;
        } 

        // is square is SHIP, attack hit
        const ship = square.getShip();
        square.setType(SquareType.HIT);
        ship.hit()

        // change corner squares to MISSED_ATTACK (no need to check for ship again)
        for (const step of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
            const surroundingCoord = [coord[0] + step[0], coord[1] + step[1]];
            if (this.isValidCoordinate(surroundingCoord)) {
                this.getSquare(surroundingCoord).setType(SquareType.MISSED_ATTACK);
            }
        }

        // if ship sunk
        if (ship.isSunk()) {
            const [startY, startX] = ship.startCoord;
            const [endY, endX] = ship.endCoord;

            // also change edge squares to MISSED_ATTACK (no need to check for ship again)
            if (ship.direction == Direction.LEFT || ship.direction == Direction.RIGHT) {
                const xValues = range(startX, endX);
                for (const xValue of xValues) {
                    const mapping = this.isSurroundingValidEmpty([startY, xValue]);
                    if (mapping[0][1]) this.getSquare([startY-1, startX]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[2][1]) this.getSquare([startY+1, startX]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[1][0]) this.getSquare([startY, xValue-1]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[1][2]) this.getSquare([startY, xValue+1]).setType(SquareType.MISSED_ATTACK);
                }
            }

            if (ship.direction == Direction.UP || ship.direction == Direction.DOWN) {
                const yValues = range(startY, endY);
                for (const yValue of yValues) {
                    const mapping = this.isSurroundingValidEmpty([yValue, startX]);
                    if (mapping[0][1]) this.getSquare([yValue-1, startX]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[2][1]) this.getSquare([yValue+1, startX]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[1][0]) this.getSquare([startY, startX-1]).setType(SquareType.MISSED_ATTACK);
                    if (mapping[1][2]) this.getSquare([startY, startX+1]).setType(SquareType.MISSED_ATTACK);
                }
            }
        }
        
        return false;
    }

    // given a coordinate to a square, return a 2D array of whether its surrounding square is empty
    // *invalid squares are counted as NOT empty squares (squares outside the gameboard)
    isSurroundingValidEmpty(coordinate) {
        const [y, x] = coordinate;
        const steps = [[0, 1], [0, -1], [-1, 0], [-1, 1], [-1, -1], [1, 0], [1, 1], [1, -1]];
        const mapping = Array.from(
            { length: 3 },
            () => Array(3).fill(false)
        ) // 2D array to be returned

        for (const step of steps) {
            const [dy, dx] = step
            const newY = y + dy;
            const newX = x + dx;

            // find surrounding valid EMPTY or MISSED_ATTACK squares
            if (this.isValidCoordinate([newY, newX]) && this.getSquare([newY, newX]).hasNoShip()) {
                mapping[dy + 1][dx + 1] = true;
            }
        }
        return mapping;
    }

    // TODO
    // play a random move (used by PlayerType.COMPUTER)
    playRandomMove() {
        while (true) {
            // get random X & Y
            const randX = getRandInt(BOARD_SIZE);
            const randY = getRandInt(BOARD_SIZE);

            const squareType = this.getSquare([randY, randX]).getType();

            // if square hasn't bit hit yet, hit that square
            // else, try again
            if (squareType == SquareType.EMPTY || squareType == SquareType.SHIP) {
                return this.receiveAttack([randY, randX]);
            }
        }
    }
}