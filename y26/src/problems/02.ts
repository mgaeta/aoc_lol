import { getPermutations } from "../utils/array";

const ROYGBV = "roygbv";

const getDistance = (program: string) => {
    const targets = program.split("");

    let position = 0
    for (let target of targets) {
        while (true) {
            position += 1
            if (ROYGBV[position % ROYGBV.length] == target) {
                break;
            }
        }
    }

    return position;
}

export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {

    let maximum = -1;
    let longest = "";
    const program = input[0]

    const targets = program.split("");
    const frequencies: Map<string, number> = new Map<string, number>();
    for (const target of targets) {
        if (!frequencies.has(target)) {
            frequencies.set(target, 0)
        }
        frequencies.set(target, (frequencies.get(target) || 0) + 1);
    }

    console.log({ frequencies });
    const permutations = getPermutations(
        Array.from(
            { length: frequencies.size },
            (_, i) => i)
    );

    for (const permutation of permutations) {
        let newTargets = "";
        for (const index of permutation) {
            const [key, value] = Array.from(frequencies.entries())[index];
            for (let i = 0; i < value; i++) {
                newTargets += key
            }
        }
        const position = getDistance(newTargets)
        if (position > maximum) {
            longest = newTargets;
            maximum = position
        }
    }
    return maximum;
};

export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    return getDistance(input[0])
};

