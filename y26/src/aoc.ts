import {
    main01,
    main02,
    main03,
    main04,
    main05,
    main06,
    main07,
    main08,
    main09,
    main10,
    main11,
    main12,
} from "./problems";
import { readInput, TestMode, today } from "./utils";

// const TEST_MODE = TestMode.ON;
const TEST_MODE = TestMode.ALL;

const getMain = (select?: string) => {
    switch (select || today) {
        case "01":
            return main01;
        case "02":
            return main02;
        case "03":
            return main03;
        case "04":
            return main04;
        case "05":
            return main05;
        case "06":
            return main06;
        case "07":
            return main07;
        case "08":
            return main08;
        case "09":
            return main09;
        case "10":
            return main10;
        case "11":
            return main11;
        case "12":
            return main12;
        default:
            throw new Error(`Unknown day ${today}`);
    }
};

(async () => {
    const day = "01"
    const main = getMain(day);
    if ([TestMode.ALL, TestMode.ON].includes(TEST_MODE)) {
        const input = await readInput({ day, test: TestMode.ON });
        const result = await main(input, { debug: true });
        console.log("- test ------------");
        console.log(result);
        console.log("- /test -----------");
    }
    if ([TestMode.ALL, TestMode.OFF].includes(TEST_MODE)) {
        const input = await readInput({ day, test: TestMode.OFF });
        const result = await main(input, { debug: false });
        console.log("===================");
        console.log(result);
        console.log("===================");
    }
})();
