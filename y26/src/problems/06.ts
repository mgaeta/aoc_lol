export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    const adjacencies = setup(input, options)

    const cornerIds = findCorners(adjacencies)
    const sideLength = Math.sqrt(adjacencies.size)

    const start0 = cornerIds.pop()!
    const manhattanDistancesA = findDistances(adjacencies, start0)

    const start1 = getOtherCorner(manhattanDistancesA, cornerIds, sideLength)
    const manhattanDistancesB = findDistances(adjacencies, start1)

    const coordinates = new Map<string, [number, number]>();
    for (const id of adjacencies.keys()) {
        const a = manhattanDistancesA.get(id)!
        const b = manhattanDistancesB.get(id)!
        const x = (a + b + 1 - sideLength) / 2
        const y = b - x
        coordinates.set(id, [x, y])
    }

    const knowns: Map<string, [number, number]> = new Map([
        ["1", [47, 30]],
        ["2", [29, 59]],
        ["3", [56, 35]],
    ])
    const [x0s, y0s] = coordinates.get("1")!
    const [x0a, y0a] = knowns.get("1")!
    const [x, y] = coordinates.get("2026") || coordinates.get("7")!

    return `${x - x0s + x0a},${y - y0s + y0a}`
};

const getOtherCorner = (
    manhattanDistancesA: Map<string, number>,
    cornerIds: string[],
    sideLength: number,
): string => {
    for (const [id, value] of manhattanDistancesA.entries()) {
        if (value === sideLength - 1 && cornerIds.includes(id)) {
            return id
        }
    }
    return ""
}

const findDistances = (adjacencies: Map<string, Set<string>>, startId: string): Map<string, number>  => {
    const manhattanDistances = new Map<string, number>();
    manhattanDistances.set(startId, 0);

    let stack = [startId]
    while (true) {
        const next = stack.pop()
        if (!next) {
            break
        }
        const currentDistance = manhattanDistances.get(next)!
        for (const toAdd of adjacencies.get(next)!) {
            if (!manhattanDistances.has(toAdd)) {
                stack.unshift(toAdd)
            }
            manhattanDistances.set(
                toAdd,
                Math.min(
                    currentDistance + 1,
                    manhattanDistances.has(toAdd)
                        ? manhattanDistances.get(toAdd)!
                        : Number.MAX_SAFE_INTEGER
                )
            );

        }
    }
    return manhattanDistances
}

const findCorners = (adjacencies: Map<string, Set<string>>): string[]  => {
    const output: string[] = []
    for (const [key, value] of adjacencies.entries()) {
        if (value.size === 2) {
            output.push(key)
        }
    }
    return output
}

const findMiddle = (grid: Map<string, Set<string>>): string  => {
    let i = 0
    while (grid.size > 1) {
        const deleteableKeys = new Set<string>()
        for (const [key, value] of grid.entries()) {
            if (value.size != 4) {
                deleteableKeys.add(key)
            }
        }
        let nextGrid: Map<string, Set<string>> = new Map<string, Set<string>>();
        for (let [key, connections] of grid.entries()) {
            if (!deleteableKeys.has(key)) {
                nextGrid.set(key, grid.get(key) || new Set<string>())
            }
        }

        for (let [_key, connections] of grid.entries()) {
            for (const x of deleteableKeys) {
                connections.delete(x)
            }
            grid.set(_key, connections)
        }
        grid = nextGrid;
        i += 1
    }

    return Array.from(grid.keys())[0]
}

export const setup = (input: string[], options?: {debug?: boolean}): Map<string, Set<string>> => {
    const grid: Map<string, Set<string>> = new Map()
    for (const line of input) {
        const parts = line.split("-")

        const key = parts[0]
        const connectedToKey = parts[1].split(",")

        let alreadyConnected = grid.get(key)
        if (!alreadyConnected) {
            alreadyConnected = new Set()
        }

        for (const toAdd of connectedToKey) {
            let reverse = grid.get(toAdd);
            if (!reverse) {
                reverse = new Set()
            }
            reverse.add(key)
            alreadyConnected.add(toAdd)
            grid.set(toAdd, reverse)
        }
        grid.set(key, alreadyConnected)
    }
    return grid
}


export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let grid = setup(input, { debug: true})
    return findMiddle(grid);
};


