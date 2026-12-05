const MAX_INSTRUCTIONS = 111
const MAX_DISPLAY = 4

export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    const outputs: Set<number> = new Set([0])
    let count = 0
    // There's only one line
    const tokens = sanitizeInput(input[0])

    for (let i = 0; i <= MAX_INSTRUCTIONS; i++) {
        for (const instruction of tokens) {
            for (const input of outputs) {
                const output = handleInstruction(input, instruction)
                if (options?.debug) {
                    console.log({ input, instruction, output });
                }
                if (output.toString().length <= MAX_DISPLAY) {
                    outputs.add(output)
                }
            }
        }
        if (count === outputs.size) {
            break;
        }
        count = outputs.size
    }

    return Array.from(outputs).reduce((a,b) => a+b, 0)
};


export const getAllInstructions = <T>(original: T[], maximum: number): T[][] => {
    if (original.length === 0 || maximum === 0) return [[]];
    const output: T[][] = [];

    for (const y of original) {
        const x = getAllInstructions(original, maximum - 1)
        for (const xx of x) {
            output.push(xx)
            xx.unshift(y)
        }
    }

    return output;
}


const handleInstruction = (
    input: number,
    instruction: string,
): number => {
    if (instruction === "bksp") {
        return Math.floor(input / 10)
    }
    if (instruction === "oct") {
        return parseInt(input.toString(8))
    }
    if (instruction.includes("->")) {
        const parts = instruction.split("->")
        const before = parts[0]
        const after = parts[1]

        return parseInt(input.toString().replaceAll(before, after))
    }
    if (instruction.includes("/")) {
        const value = parseInt(instruction.substring(1))
        return Math.floor(input / value)
    }
    if (instruction.includes("*")) {
        const value = parseInt(instruction.substring(1))
        return input * value
    }

    // final case: add a number
    return input * 10 + parseInt(instruction)
}

const sanitizeInput = (input: string): string[] => {
    return input.split(" ").map((token) => token.substring(1, token.length - 1))
}

export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    const outputs: Set<number> = new Set()
    // There's only one line
    const tokens = sanitizeInput(input[0])
    const allPossibleInstructions = getAllInstructions(tokens, MAX_INSTRUCTIONS)
    for (const instructions of allPossibleInstructions) {
        let currentInput = 0
        for (const instruction of instructions) {
            currentInput = handleInstruction(currentInput, instruction)
        }
        outputs.add(currentInput)
    }

    return Array.from(outputs).reduce((a,b) => a+b )
};


