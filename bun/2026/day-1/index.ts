import { loadTextfile, prepareLines } from "@utils/files";

const data = await loadTextfile("input.txt");
const lines = prepareLines(data);
const numberedLines = lines.map((l) => parseInt(l));

// count how often a number appears in the list
function getOccurrences(numbers: number[]) {
    const occurrences = new Map<number, number>();

    for (const number of numbers) {
        occurrences.set(number, (occurrences.get(number) || 0) + 1);
    }

    return [...occurrences.entries()];
}

// multiplies the first 3 entries of the list
function multiplyFirstThreeEntries(entries: [number, number][]) {
    return entries.slice(0, 3).reduce((acc, [val]) => acc * val, 1);
}

// multiply the 3 most occuring ids
function partOne(numbers: number[]) {
    const sortedByMost = getOccurrences(numbers).sort((a, b) => b[1] - a[1]);
    return multiplyFirstThreeEntries(sortedByMost);
}

// multiply the 3 least occuring ids
function partTwo(numbers: number[]) {
    const sortedByLeast = getOccurrences(numbers).sort((a, b) => a[1] - b[1]);
    return multiplyFirstThreeEntries(sortedByLeast);
}

console.log(partOne(numberedLines));
console.log(partTwo(numberedLines));
