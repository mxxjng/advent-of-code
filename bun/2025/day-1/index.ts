import { loadTextfile, prepareLines } from "@utils/files";

const data = await loadTextfile("input.txt");
const lines = prepareLines(data);

function calculateNewPosition(
    currentPosition: number,
    direction: string,
    positionsToMove: number
): number {
    if (direction === "L") {
        return (currentPosition - positionsToMove + 100) % 100;
    }

    if (direction === "R") {
        return (currentPosition + positionsToMove) % 100;
    }

    return -1;
}

function partOne() {
    let numberOfZeros = 0;
    let currentPosition = 50;

    for (const line of lines) {
        const ticksToMove = parseInt(line.substring(1));
        const direction = line[0];
        const newPosition = calculateNewPosition(
            currentPosition,
            direction,
            ticksToMove
        );

        if (newPosition === 0) numberOfZeros++;
        currentPosition = newPosition;
    }

    console.log("number of zeros", numberOfZeros);
}

partOne();
