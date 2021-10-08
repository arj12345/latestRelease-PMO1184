export default function convertStringToNumber(inputString, oqeName, errorMessages) {
    const regExp = /[a-zA-Z]/g;
    if (regExp.test(inputString)) {
        errorMessages.current.push(oqeName + " cannont contain letters.")
        return undefined
    }

    if (inputString) {
        const trimedString = inputString.trim()
        if (trimedString.includes("/")) {
            if (trimedString.includes(".")) {
                //create an error
                errorMessages.current.push("Fraction number input can not include decimal.")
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
                errorMessages.current.push("Invalid number input for " + oqeName + ".")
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
                errorMessages.current.push("Invalid number input for " + oqeName + ".")
                return undefined
            }
        }
    }
    else {
        //errorMessages.current.push("")
        return undefined
    }

}