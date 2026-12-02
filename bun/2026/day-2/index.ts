import { loadTextfile } from "@utils/files";

const PATTERN = "roygbv";
const inputProgram = await loadTextfile("input.txt");

function generateWaypointPattern(amount = 100000) {
    let longwaypointsarr = [];

    for (let i = 0; i < amount; i++) {
        longwaypointsarr.push(PATTERN);
    }

    return longwaypointsarr.join("");
}

function partOne(program: string, waypoints: string) {
    let programPointer = 0;

    for (let i = 0; i < waypoints.length; i++) {
        const currentWaypoint = waypoints[i];
        const currentProgramPoint = program[programPointer];

        if (currentWaypoint === currentProgramPoint && i > 0) {
            programPointer++;
            if (programPointer === program.length - 1) {
                return i;
            }
        }
    }
}

console.log(partOne(inputProgram, generateWaypointPattern()));
