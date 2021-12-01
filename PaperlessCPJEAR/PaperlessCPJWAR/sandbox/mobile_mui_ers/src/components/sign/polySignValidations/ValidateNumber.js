function checkFraction(name, value, errorMessages) {
    let number = 0
    let fraction
    if (trimedString.includes(".")) {
        //create an error
        errorMessages.current.push("Fraction number input can not include decimal.")
        return undefined
    }
    if (value.includes(" ")) {
        const splitString = value.split(" ")
        number = parseInt(splitString[0], 10)
        fraction = splitString[1].split("/")
    }
    else if (value.includes("-")) {
        const splitString = value.split("-")
        number = parseInt(splitString[0], 10)
        fraction = splitString[1].split("/")
    }
    else {
        fraction = value.split("/")
    }
    const top = parseInt(fraction[0], 10);
    const bottom = parseInt(fraction[1], 10)
    if (bottom === undefined || top === undefined || number === undefined || Number.isNaN(bottom) || Number.isNaN(top) || Number.isNaN(number) || bottom === 0) {
        errorMessages.current.push("Invalid number input for " + name + ".")
    }

}
function checkDecimal(name, value, errorMessages) {
    const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?]/)

    let number = parseFloat(value)
    if (number === undefined || Number.isNaN(number) || pattern.test(inputString)) {
        errorMessages.current.push("Invalid number input for " + name + ".")
    }
}
function checkInt(name, value, errorMessages) {
    const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?]/)

    let number = parseInt(value)
    if (number === undefined || Number.isNaN(number) || pattern.test(inputString)) {
        errorMessages.current.push("Invalid number input for " + name + ".")
    }
}

export default function validateNumber(name, value, displayType2, errorMessages) {
    const regExp = /[a-zA-Z]/g;
    if (regExp.test(value)) {
        errorMessages.current.push(name + " cannont contain letters.")
    }

    switch (displayType2) {
        case (null):
            if (value.includes("/")) {
                checkFraction(name, value, errorMessages)
            }
            else {
                checkDecimal(name, value, errorMessages)
            }
            break
        case "FRACTION":
            checkFraction(name, value, errorMessages)
            break
        case "INTEGER":
            checkInt(name, value, errorMessages)
            break
        case "DECIMAL":
            checkDecimal(name, value, errorMessages)
            break
        default:
            break
    }
}