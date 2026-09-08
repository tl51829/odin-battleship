import Ship from "./ship"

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