import { capitalize, reverseString, Calculator, caesarCipher, analyzeArray } from "./practice.js";

test("capitalize", () => {

    expect(capitalize("kompass")).toBe("Kompass");
});

test("reverseString", () => {
    expect(reverseString("Wandel")).toBe("lednaW");
});

test("Calculator", () => {
    expect(Calculator.add(2,2)).toBe(4);
    expect(Calculator.subtract(4,2)).toBe(2);
    expect(Calculator.multiply(3,6)).toBe(18);
    expect(Calculator.divide(18,3)).toBe(6);
});

test("caesarCipher", () => {
    expect(caesarCipher("Xyz", 3)).toBe("Abc");
    expect(caesarCipher("Hitler", 2)).toBe("Jkvngt");
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test("analyzeArray", () => {
    const obj = analyzeArray([1,8,3,4,2,6]);
    expect(obj).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });                
});


