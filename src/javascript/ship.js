import { getRandInt } from "./utility";

export const Direction = Object.freeze({
    LEFT: "left",
    RIGHT: "right",
    UP: "up",
    DOWN: "down"
})

export default class Ship {
    constructor(length) {
        this.length = length;
        this.numHit = 0;
        this.startCoord = undefined;
        this.endCoord = undefined;
        this.direction = undefined;
    }

    hit() {
        this.numHit++;
    }

    getHit() {
        return this.numHit;
    }

    isSunk() {
        return this.numHit >= this.length;
    }

    // given gameboard and board_size, apply random direction & coordinate 
    // as ship position in gameboard until valid position is found
    placeShipRandomly(gameboard, board_size) {
        const directions = Object.values(Direction); // all valid direction a ship can face
        
        while (true) {
            const randomDirection = directions[getRandInt(directions.length)]
            const randomX = getRandInt(board_size); // also start X position
            const randomY = getRandInt(board_size); // also start Y position

            // initialize end X & Y position
            let endX = 0;
            let endY = 0;
        
            // find actual end X & Y position based on direction
            switch (randomDirection) {
                case Direction.LEFT:
                    endX = randomX - (this.length - 1);
                    endY = randomY;
                    break;
                case Direction.RIGHT:
                    endX = randomX + (this.length - 1);
                    endY = randomY;
                    break;
                case Direction.UP:
                    endY = randomY - (this.length - 1);
                    endX = randomX;
                    break;
                case Direction.DOWN:
                    endY = randomY + (this.length - 1);
                    endX = randomX;
                    break;
            }

            const startCoord = [randomY, randomX];
            const endCoord = [endY, endX];

            // if position actually valid, place ship on gameboard
            if (gameboard.isValidShipPlacement(startCoord, endCoord, randomDirection)) {
                gameboard.placeShip(startCoord, endCoord, this, randomDirection);
                break;
            }
        }
    }
}