export default function convertStringToNumber(inputString, errors) {
    debugger
    if (inputString) {
        const trimedString = inputString.trim()
        if (trimedString.includes("/")) {
            if (trimedString.includes(".")) {
                //create an error
                return undefined
            }
            let number = 0
            let fraction
            if (trimedString.includes(" ")) {
                const splitString = trimedString.split(" ")
                number = parseInt(splitString[0], 10)
                fraction = splitString[1].split("/")
            }
            else {
                fraction = trimedString.split("/")
            }
            const top = parseInt(fraction[0], 10);
            const bottom = parseInt(fraction[1], 10)
            if (bottom !== undefined && top !== undefined && number !== undefined && !Number.isNaN(bottom) && !Number.isNaN(top) && !Number.isNaN(number) && bottom !== 0) {
                const result = number + top / bottom
                return result
            }
            else {
                //create an error
                return undefined
            }

        }
        else {
            let number = parseFloat(inputString)
            if (number !== undefined && !Number.isNaN(number)) {
                return number
            }
            else {
                //create an error
                return undefined
            }
        }
    }
    else {
        //create an error
        return undefined
    }

}