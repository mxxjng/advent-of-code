import { loadTextfile, prepareLines } from "@utils/files";

const data = await loadTextfile("input.txt");
const lines = prepareLines(data);

console.log(lines);

function partOne() {
    let sum = 0;
    for (const line of lines) {
        let highestNumber = 0;
        let index = 0;

        for (let i = 0; i < line.length; i++) {
            const currentNumber = parseInt(line[i]);
            if (currentNumber > highestNumber && i < line.length - 1) {
                highestNumber = currentNumber;
                index = i;
            }
        }

        let secondHighest = 0;
        for (let i = index; i < line.length; i++) {
            const currentNumber = parseInt(line[i]);

            if (
                currentNumber > secondHighest &&
                currentNumber !== highestNumber
            ) {
                secondHighest = currentNumber;
            }
        }

        sum += parseInt(`${highestNumber}${secondHighest}`);

        console.log("highest number for line", line, highestNumber);
        console.log("second highest number for line", line, secondHighest);
    }

    console.log("sum",sum);


partOne();
