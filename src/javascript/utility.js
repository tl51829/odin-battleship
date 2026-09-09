// give a max and maybe a min, return a random integer between them
export function getRandInt(max, min=0) {
    return Math.floor(Math.random() * max) + min;
}

// given a start and end integer, return a list of integer in between it
// start can be either larger or smaller than end
export function range(start, end) {
    const result = [];
    const step = start <= end ? 1 : -1;

    for (let i = start; i !== end + step; i += step) {
        result.push(i);
    }

    return result;
}