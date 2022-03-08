export default function convertStringToNumber(input) {
    const regExp = /[a-zA-Z]/g;
    const inputString = String(input)

    if (!input) {
        return 0
    }
    if (inputString.trim() === "") {
        return 0
    }
    if (regExp.test(inputString)) {
        console.log("Number can not contain letters.")
        return undefined
    }

    if (inputString) {
        const trimedString = inputString.trim()
        if (trimedString.includes("/")) {
            if (trimedString.includes(".")) {
                //create an error
                console.log("Fraction number input can not include decimal.")
                return undefined
            }
            let number = 0
            let fraction
            if (trimedString.includes(" ")) {
                const splitString = trimedString.split(" ")
                number = parseInt(splitString[0], 10)
                fraction = splitString[1].split("/")
            }
            else if (trimedString.includes("-")) {
                const splitString = trimedString.split("-")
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
                console.log("Invalid number input.")
                return undefined
            }

        }
        else {
            const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?]/)

            let number = parseFloat(inputString)
            if (number !== undefined && !Number.isNaN(number) && !pattern.test(inputString)) {
                return number
            }
            else {
                console.log("Invalid number input.")
                return undefined
            }
        }
    }
    else {
        return undefined
    }

}