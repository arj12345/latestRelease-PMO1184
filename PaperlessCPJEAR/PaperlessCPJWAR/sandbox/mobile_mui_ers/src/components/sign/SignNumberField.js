import TextField from "@material-ui/core/TextField";
import React from "react";

export default function SignNumberField({
    id,
    label,
    oqeMaxSize,
    correctiveSign,
    previousOQEValue,
    oqeRecordValue,
    specialDisplayType,
    defaultTodaysDate,
    requiredTextFieldRed,
    parentOQEsValues,
    setParentOQEsValues,
    parentOQEsWithJSON,
    disableComponent,
    defaultValues,
    setDefaultValues,
    parentOQEsDefaults,
    setParentOQEsDefaults,
    displayType2,
    additionalRequirements
}) {

    if (!defaultValues) {
        defaultValues = new Map()
    }

    //defaultValues ? defaultValues : new Map()

    const textFieldInitialState = correctiveSign === true ? previousOQEValue : defaultTodaysDate ? defaultTodaysDate : (oqeRecordValue ? oqeRecordValue.toUpperCase() : "")

    const [textFieldValue, setTextFieldValue] = React.useState(textFieldInitialState);
    const numberFieldValue = React.useRef(textFieldInitialState)
    const [pattern, setPattern] = React.useState()
    const [additoinalRequirementsJSON, setAdditionalRequirementsJSON] = React.useState()

    React.useEffect(() => {
        if (defaultValues.has(id)) {
            setTextFieldValue(defaultValues.get(id))

            const map = new Map(defaultValues)
            map.delete(id)
            setDefaultValues(new Map(map))

        }
    }, [defaultValues.size]);

    React.useEffect(() => {
        if (additionalRequirements && !additoinalRequirementsJSON) {
            setAdditionalRequirementsJSON(JSON.parse(additionalRequirements))
        }
    }, [additionalRequirements]);

    React.useEffect(() => {
        debugger
        if (!pattern && additoinalRequirementsJSON && (displayType2 || displayType2 === null)) {
            setPattern(getPattern)
        }
    }, [additoinalRequirementsJSON, displayType2]);

    const updateNumber = value => {
        if (value.toString().includes(".")) {
            const newValue = value.toString().split(".").map((el, i) => i ? el.split("").slice(0, 4).join("") : el).join(".")
            setTextFieldValue(newValue)
        }
        else {
            setTextFieldValue(value)
        }
    }

    const handleInteger = value => {
        //check for non number char
        const numberCheck = handleNotANumber(value)
        if (numberCheck) {
            //if(value.length <= )
            setTextFieldValue(value.trim())
        }
        //check length

    }
    const handleDecimal = value => {
        //check for non number execpt for decimal point

        //check for only one decimal point

        //check for length before decimal

        //check for length after decimal

    }
    const handleFraction = value => {
        //check for non number execpt dash, slash, and space

        //check that only one dash, slash or space follows a number 

        //check that length before dash or space

        //check that bottom of fraction is not zero

    }

    const getMaxBeforeDecimal = () => {
        if (additoinalRequirementsJSON && additoinalRequirementsJSON.maxCharsBeforeDecimal) {
            return additoinalRequirementsJSON.maxCharsBeforeDecimal
        }
        else {
            return 100
        }
    }

    const getMaxAfterDecimal = () => {
        if (additoinalRequirementsJSON && additoinalRequirementsJSON.maxCharsAfterDecimal) {
            return additoinalRequirementsJSON.maxCharsAfterDecimal
        }
        else {
            return 100
        }
    }

    const checkLength = (value) => {
        const maxBeforeDecimal = getMaxBeforeDecimal()
        const maxAfterDecimal = getMaxAfterDecimal()
        let check = false
        if (value.includes(".")) {
            const splitValue = value.split(".")
            if (splitValue[1].length <= maxAfterDecimal) {
                check = true
            }
        }
        else if (displayType2 === "FRACTION" || displayType2 === null) {
            check = true
        }
        else if (value[0] && value[0] === "-" && additoinalRequirementsJSON.allowNegative) {
            if (value.length <= maxBeforeDecimal + 1) {
                check = true
            }
        }
        else {
            if (value.length <= maxBeforeDecimal) {
                check = true
            }
        }
        return check
    }

    const getPattern = () => {
        let pattern
        debugger
        switch (displayType2) {
            case "INTEGER":
                if (!additoinalRequirementsJSON.allowZero) {
                    if (!additoinalRequirementsJSON.allowNegative) {
                        pattern = new RegExp(/^(\s*|[1-9][0-9]*)?$/)
                    }
                    else {
                        pattern = new RegExp(/^-?(\s*|[1-9][0-9]*)?$/)
                    }
                }
                else {
                    if (!additoinalRequirementsJSON.allowNegative) {
                        pattern = new RegExp(/^(\s*|[1-9][0-9]*)?$/)
                    }
                    else {
                        pattern = new RegExp(/^-?(\s*|[1-9][0-9]*)?$/)
                    }
                }
                break
            case "FRACTION":
                //pattern = new RegExp(/^(\s*|\d*)(?:[-\s]+\d*)(?:[/]+\d*)?$/)
                //pattern = new RegExp(/^(\d+\/\d +|\d + (\s\d +\/\d+)?)$/)
                //pattern = new RegExp(/^-?(\s*|(([1-9][0-9]*))|((\d*[\s-]?)|(([1-9][0-9]*)[\/]?([1-9][0-9]*)?)|(\d*[\s-]\d*[\/]\d*)))?$/)
                pattern = new RegExp(/^-?(\s*|(([1-9][0-9]*))|((([1-9][0-9]*)[\s-]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]([1-9][0-9]*))|(([1-9][0-9]*)[\/]?([1-9][0-9]*)?)))?$/)


                break
            case "DECIMAL":
                if (!additoinalRequirementsJSON.allowNegative) {
                    pattern = new RegExp(/^(\s*|\d*)(?:[.]+\d*)?$/)
                }
                else {
                    pattern = new RegExp(/^-?(\s*|\d*)(?:[.]+\d*)?$/)
                }
                break
            default:
                pattern = new RegExp(/^-?(\s*|(([1-9][0-9]*))|(\d*[\.]?\d*)|((([1-9][0-9]*)[\s-]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]([1-9][0-9]*))|(([1-9][0-9]*)[\/]?([1-9][0-9]*)?)))?$/)
                break
        }
        return pattern
    }

    const handleChange = event => {

        const { name, value } = event.target;

        if (pattern.test(value) && checkLength(value)) {
            setTextFieldValue(value.trimStart())
        }

        if (parentOQEsWithJSON) {
            if (parentOQEsWithJSON.current.size > 0) {
                const keys = parentOQEsWithJSON.current.keys()
                let i
                for (i of keys) {
                    if (i === id) { //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
                        setParentOQEsValues(new Map(parentOQEsValues.set(id, value)))
                        setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)))
                    }
                }
            }
        }
    };



    return (
        <>
            <TextField
                //key={index}
                type="text"
                multiline={label.length > 42 && true}  //If the label for textfield is too long go to multiline 2 rows to prevent UI cropping
                rows={label.length > 42 && 2}
                error={disableComponent ? false : requiredTextFieldRed}
                inputProps={{ style: { textTransform: "uppercase" }, maxLength: oqeMaxSize }}
                margin="dense"
                id={id}
                label={label}
                //defaultValue={correctiveSign === true ? previousOQEValue : defaultTodaysDate ? defaultTodaysDate : (oqeRecord.value ? oqeRecord.value.toUpperCase() : "")}
                value={textFieldValue}
                onChange={handleChange}
                fullWidth
                variant="outlined"
                disabled={disableComponent}
            />
        </>
    );
}