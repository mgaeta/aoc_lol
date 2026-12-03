import { parsePoint, prepareBoard } from "../utils/grid/twoDimensional";
import { Point, serializePoint } from "../utils/grid/nDimensional";

const TREE = "#"
export const main = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let total = 0;
    const {board, length, width}  = prepareBoard(input);
    for (const [key, value] of board.entries()) {
        const {x, y} = parsePoint(key);
        if (value !== TREE) {
            continue;
        }
        for (let j = y; j < length; j++) {
            let deltaY = j - y;
            for (let i = x + 1; i < width; i++) {
                const p: Point = [i, j];
                if (board.get(serializePoint(p)) === TREE) {
                    const side = i - x;
                    const left: Point = [x - deltaY, j + side - deltaY]
                    const right: Point = [x + side - deltaY, j + side]
                    if (
                        (board.get(serializePoint(left)) === TREE) &&
                        (board.get(serializePoint(right)) === TREE)
                    ) {
                        total += 1
                    }
                }
            }
        }
    }
    return total;
};

export const main1 = async (input: string[], options?: {
    debug?: boolean
}): Promise<string | number> => {
    let total = 0;
    const {board, length, width}  = prepareBoard(input);
    for (const [key, value] of board.entries()) {
        const {x, y} = parsePoint(key);
        if (value !== TREE) {
            continue;
        }
        for (let i = x + 1; i < width; i++) {
            const p: Point = [i, y];
            if (board.get(serializePoint(p)) === TREE) {
                const side = i - x;
                const left: Point = [x, y + side]
                const right: Point = [x + side, y + side]
                if (
                    (board.get(serializePoint(left)) === TREE) &&
                    (board.get(serializePoint(right)) === TREE)
                ) {
                    total += 1
                }
            }
        }
    }
    return total;
};

