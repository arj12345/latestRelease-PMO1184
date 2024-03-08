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
    additionalRequirements,
    collectionCount,
    originalID,
    lastEventTriggered,
}) {

    if (!defaultValues) {
        defaultValues = new Map()
    }

    //defaultValues ? defaultValues : new Map()

    const textFieldInitialState = correctiveSign === true ? previousOQEValue : defaultTodaysDate ? defaultTodaysDate : (oqeRecordValue ? oqeRecordValue.toUpperCase() : "")

    const [textFieldValue, setTextFieldValue] = React.useState(textFieldInitialState);
    const numberFieldValue = React.useRef(textFieldInitialState)
    const [pattern, setPattern] = React.useState()
    const [additonalRequirementsJSON, setAdditionalRequirementsJSON] = React.useState()
    const [maxBeforeDecimal, setMaxBeforeDecimal] = React.useState(100)
    const [maxAfterDecimal, setMaxAfterDecimal] = React.useState(100)
    const [allowZero, setAllowZero] = React.useState(true)
    const [allowNegative, setAllowNegative] = React.useState(true)


    React.useEffect(() => {
        if (defaultValues.has(id)) {
            setTextFieldValue(defaultValues.get(id))

            const map = new Map(defaultValues)
            map.delete(id)
            setDefaultValues(new Map(map))

        }
    }, [defaultValues.size]);

    //Collection side effects for setting default values.
    React.useEffect(() => {
        if (collectionCount > 0) {

            if (defaultValues.has(originalID)&&lastEventTriggered) {

                //If initial sign drawer load eventType is null then load the defaults from DB tables. Else we check on what collection user is trying to update and we only default OQE collections children.
                if (!lastEventTriggered.current.eventObject || collectionCount === lastEventTriggered.current.collectionCount) {

                    setTextFieldValue(defaultValues.get(originalID))

                    const map = new Map(defaultValues)
                    map.delete(originalID)
                    setDefaultValues(new Map(map))

                }
            }
        }
    }, [defaultValues.size]);

    React.useEffect(() => {
        if (additionalRequirements && !additonalRequirementsJSON) {
            const parsedJSON = JSON.parse(additionalRequirements)
            setMaxBeforeDecimal(getMaxBeforeDecimal(parsedJSON))
            setMaxAfterDecimal(getMaxAfterDecimal(parsedJSON))
            setAllowNegative(getAllowNegative(parsedJSON))
            setAllowZero(getAllowZero(parsedJSON))
            setAdditionalRequirementsJSON(parsedJSON)
        }
    }, [additionalRequirements]);

    React.useEffect(() => {
        setPattern(getPattern)

    }, [additonalRequirementsJSON, displayType2]);

    const getMaxBeforeDecimal = (parsedJSON) => {
        if (parsedJSON && parsedJSON.maxCharsBeforeDecimal) {
            return parsedJSON.maxCharsBeforeDecimal
        }
        else {
            return 100
        }
    }

    const getMaxAfterDecimal = (parsedJSON) => {
        if (parsedJSON && parsedJSON.maxCharsAfterDecimal) {
            return parsedJSON.maxCharsAfterDecimal
        }
        else {
            return 100
        }
    }

    const getAllowNegative = (parsedJSON) => {
        if (parsedJSON && parsedJSON.allowZero) {
            return parsedJSON.allowZero
        }
        else {
            return true
        }
    }

    const getAllowZero = (parsedJSON) => {
        if (parsedJSON && parsedJSON.allowZero) {
            return parsedJSON.allowZero
        }
        else {
            return true
        }
    }

    const checkLength = (value) => {
        let check = false
        if (value.includes(".")) {
            const splitValue = value.split(".")
            if (splitValue[1].length <= maxAfterDecimal) {
                check = true
            }
        }
        else if (value.includes(" ") || (value[0] !== "-" && value.includes("-")) || (value[0] === "-" && value.substring(value.indexOf("-") + 1).includes("-"))) {
            check = true
        }
        else if (value.includes("/")) {
            check = true
        }
        else if (value[0] && value[0] === "-" && allowNegative) {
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
        switch (displayType2) {
            case "INTEGER":
                if (!allowZero) {
                    if (!allowNegative) {
                        pattern = new RegExp(/^(\s*|[1-9][0-9]*)?$/)
                    }
                    else {
                        pattern = new RegExp(/^-?(\s*|[1-9][0-9]*)?$/)
                    }
                }
                else {
                    if (!allowNegative) {
                        pattern = new RegExp(/^(\s*|[1-9][0-9]*)?$/)
                    }
                    else {
                        pattern = new RegExp(/^-?(\s*|[1-9][0-9]*)?$/)
                    }
                }
                break
            case "FRACTION":
                pattern = new RegExp(/^-?(\s*|(([1-9][0-9]*))|((([1-9][0-9]*)[\s-]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]?)|(([1-9][0-9]*)[\s-]([1-9][0-9]*)[\/]([1-9][0-9]*))|(([1-9][0-9]*)[\/]?([1-9][0-9]*)?)))?$/)

                break
            case "DECIMAL":
                if (!allowNegative) {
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
                // minRows ={label.length > 42 && 2}
                // minRows ={2}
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