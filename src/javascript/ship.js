export default class Ship {
    constructor(length) {
        this.length = length;
        this.numHit = 0;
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
}