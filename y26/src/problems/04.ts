
const ROYGBV = "roygbv"
const WILDCARD = "?"
export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    const found = handleCode(input.join(""), options)
    console.log(found);
    return found.length
};

const sequenceMatches = (candidate: string, actual: string, options?: {debug?: boolean}): boolean => {
    // if (options?.debug) {
    //     console.log("sequenceMatches", { candidate, actual });
    // }
    // candidate can be longer than actual
    for (let i = 0; i < actual.length; i++) {
        if (
            candidate[i] != WILDCARD &&
            actual[i] != WILDCARD &&
            candidate[i] != actual[i]
        ) {
            return false;
        }
    }
    if (options?.debug) {
        console.log("sequenceMatches", { candidate, actual });
    }
    return true;
}

const handleCode = (
    input: string,
    options?: {
        debug?: boolean
    },
): string => {
    if (options?.debug) {
        console.log("handleCode", input);
    }
    let currentLength = 1
    while (true) {
        let candidateSegment = input.substring(0, currentLength);
        let toExpand: string[] = [candidateSegment]
        while (true) {
            const nextCandidate = toExpand.pop();
            if (nextCandidate === undefined) {
                break;
            }
            const firstWildcard  = nextCandidate.indexOf(WILDCARD)
            if (firstWildcard == -1) {
                const found = testSegment(nextCandidate, input, options)
                if (found) {
                    return nextCandidate
                }
                continue
            }
            // Before we try every color for the first wildcard, make sure the
            // sequence is sane.
            const found = testSegment(nextCandidate, input, options)
            if (!found) {
                continue
            }
            for (const color of ROYGBV) {
                const constructed = nextCandidate.substring(0, firstWildcard) +
                    color +
                    nextCandidate.substring(firstWildcard + 1)

                toExpand.push(constructed)
            }
        }
        currentLength += 1
    }
}

const testSegment = (
    candidateSegment: string,
    input: string,
    options?: {
        debug?: boolean
    },
): boolean => {
    if (options?.debug) {
        console.log("testSegment", {input, candidateSegment});
    }
    let index = 0;
    while (index < input.length) {
        const found = sequenceMatches(
            candidateSegment,
            input.substring(index, index + candidateSegment.length),
            options,
        )
        if (!found) {
            return false
        }
        index += candidateSegment.length
    }
    return true;
};

export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let total = 0;
    for (const line of input) {
        total += handleCode(line, options).length
    }
    return total;
};
