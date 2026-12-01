export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let count = 1
    const frequencies: Map<string, number> = new Map<string, number>();
    for (const line of input) {
        if (!frequencies.has(line)) {
            frequencies.set(line, 0)
        }
        frequencies.set(line, (frequencies.get(line) || 0) + 1);
    }

    const y = Array.from(frequencies.entries()).sort((value1, value0) => value1[1] - value0[1])

    for (let i = 3; i > 0; i--) {
        count *= parseInt((y[i - 1][0]))
    }

    return count;
};


export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let count = 1
    const frequencies: Map<string, number> = new Map<string, number>();
    for (const line of input) {
        if (!frequencies.has(line)) {
            frequencies.set(line, 0)
        }
        frequencies.set(line, (frequencies.get(line) || 0) + 1);
    }

    const y = Array.from(frequencies.entries()).sort((value1, value0) => value0[1] - value1[1])

    for (let i = 3; i > 0; i--) {
        count *= parseInt((y[i - 1][0]))
    }

    return count;
};


