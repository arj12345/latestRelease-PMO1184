import convertStringToNumber from "../../helpers/ConvertStringToNumber"

function checkFraction(name, value, errorMessages) {
    let number = 0
    let fraction
    if (value.includes(".")) {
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
    if (number === undefined || Number.isNaN(number) || pattern.test(value)) {
        errorMessages.current.push("Invalid number input for " + name + ".")
    }
}
function checkInt(name, value, errorMessages) {
    const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,./{}|\\":<>\?]/)

    let number = parseFloat(value)
    if (number === undefined || Number.isNaN(number) || pattern.test(value) || !Number.isInteger(number)) {
        errorMessages.current.push("Invalid number input for " + name + ".")
    }
}

function checkIfZero(name, value, errorMessages) {
    const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,./{}|\\":<>\?]/)

    let number = parseFloat(value)
    if (number !== undefined && !Number.isNaN(number) && !pattern.test(value) && number === 0) {
        errorMessages.current.push(name + " cannot be zero.")
    }
}

function createHiddenOQE(xref, xrefSequence, currentRouting, name, value, oqeCollections, hiddenOQEIndex) {

    // const oqeRecord = {
    //     id: {
    //         name: name + "_H",
    //         signatureId: 0
    //     },
    //     counter: hiddenOQEIndex.current,
    //     value: convertStringToNumber(value)
    // };

    const oqeRecord = {
        id: {
          signatureId: 0,
          counter1: hiddenOQEIndex.current,
          counter2: -2,
          xrefSeq: xrefSequence,
          xrefId: xref,
        },
        collectionName: currentRouting,
        displayName: "HIDDEN",
        name: name + "_H",
        value: convertStringToNumber(value)
      };

    oqeCollections.push(oqeRecord);

    hiddenOQEIndex.current = hiddenOQEIndex.current + 1
}

export default function validateNumber(xref, xrefSequence, currentRouting, name, value, displayType2, additionalRequirements, errorMessages, oqeCollections, hiddenOQEIndex) {
    const parsedAdditionalReqs = JSON.parse(additionalRequirements)
    let allowZero = true
    if (value && value !== undefined && value !== null && value.trim() !== "") {
        if (parsedAdditionalReqs) {
            if (parsedAdditionalReqs.allowZero !== undefined && parsedAdditionalReqs.allowZero !== null) {
                allowZero = parsedAdditionalReqs.allowZero
            }
        }
        if (!allowZero) {
            checkIfZero(name, value, errorMessages)
        }

        const regExp = /[a-zA-Z]/g;
        if (regExp.test(value)) {
            errorMessages.current.push(name + " cannont contain letters.")
        }
        else {
            switch (displayType2) {
                case "(null)":
                    if (value.includes("/")) {
                        checkFraction(name, value, errorMessages)
                    }
                    else {
                        checkDecimal(name, value, errorMessages)
                    }
                    createHiddenOQE(xref, xrefSequence, currentRouting, name, value, oqeCollections, hiddenOQEIndex)
                    break
                case null:
                    if (value.includes("/")) {
                        checkFraction(name, value, errorMessages)
                    }
                    else {
                        checkDecimal(name, value, errorMessages)
                    }
                    createHiddenOQE(xref, xrefSequence, currentRouting, name, value, oqeCollections, hiddenOQEIndex)
                    break
                case "FRACTION":
                    checkFraction(name, value, errorMessages)
                    createHiddenOQE(xref, xrefSequence, currentRouting, name, value, oqeCollections, hiddenOQEIndex)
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
    }
}