export function capitalize (inputStr) {
    let outputStr = `${inputStr[0].toUpperCase()}${inputStr.substring(1, inputStr.length)}`
    return outputStr;
}

export function reverseString (inputStr) {
    let outputStr = "";
    
    for (let i = 1; i <= inputStr.length; i++) {
        outputStr += inputStr[inputStr.length - i];
    }
    return outputStr;
}

export const Calculator = {
    add: (a, b) => {
        return a+b;
    },
    subtract: (a, b) => {
        return a-b;
    },
    multiply: (a, b) => {
        return a*b;
    },
    divide: (a, b) => {
        return a/b;
    }
}

export function caesarCipher (inputStr, shiftFactor) {
    
    // one Array for each upperCase and lowerCase alphabet
    const lower = "abcdefghijklmnopqrstuvwxyz".split("");
    const upper = "abcdefghijklmnopqrstuvwxyz".toUpperCase().split("");

    let outputStr = "";

    // iterate over inputStr, character by character
    // check for each character if:
    //  - character is contained in the lower case alphabet => then add the shifted lower case character to the outputStr, or
    //  - character is contained in the upper case alphabet => then add the shifted upper case character to the outputStr, or
    //  - character is contained in neither (thus being a special character or space) => in this case add it to the outputStr unaltered

    for (let i = 0; i < inputStr.length; i++) {

        let indexInLowerCaseAlphabet = lower.indexOf(inputStr[i]);

        // character is contained in lower case alphabet
        if (indexInLowerCaseAlphabet >= 0) {
            // make sure the pointer position for the shifted character does not exceed array boundaries and 
            // set it accordingly
            let pos = (indexInLowerCaseAlphabet + shiftFactor) > (lower.length - 1) 
                ? (indexInLowerCaseAlphabet + shiftFactor) - lower.length 
                : indexInLowerCaseAlphabet + shiftFactor;

            // append the shifted character from the lower case alphabet to outputStr
            outputStr += lower[pos];

        // character is NOT contained in lower case alphabet
        } else {

            let indexInUpperCaseAlphabet = upper.indexOf(inputStr[i]);

            // character IS contained in upper case alphabet
            if (indexInUpperCaseAlphabet >= 0) {
                // make sure the pointer position for the shifted character does not exceed array boundaries and 
                // set it accordingly
                let pos = (indexInUpperCaseAlphabet + shiftFactor) > (upper.length - 1)
                    ? (indexInUpperCaseAlphabet + shiftFactor) - lower.length
                    : indexInUpperCaseAlphabet + shiftFactor;

                // append the shifted character from the upper case alphabet to outputStr
                outputStr += upper[pos];

            } else {

                // character is not contained in the upper case alphabet either, so return 1:1
                outputStr += inputStr[i];
            }
        }
    }

    return outputStr;
}

export function analyzeArray (array) {
    const data = {
            average: ((array.reduce((previous, current) => previous + current, 0)) / (array.length)),
            min: Math.min(...array),
            max: Math.max(...array),
            length: array.length
        };

    return data;
}


