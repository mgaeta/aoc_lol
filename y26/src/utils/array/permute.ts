
export const getPermutations = <T>(original: T[]): T[][] => {
    if (original.length === 0) return [[]];

    const output: T[][] = [];

    for (let i = 0; i < original.length; i++) {
        const current = original[i];
        const remaining = original.slice(0, i).concat(original.slice(i + 1));
        const remainingPermutations = getPermutations(remaining);

        for (const permutation of remainingPermutations) {
            output.push([current, ...permutation]);
        }
    }

    return output;
}
