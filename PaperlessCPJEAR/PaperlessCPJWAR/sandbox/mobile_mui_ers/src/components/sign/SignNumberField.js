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
    const [pattern, setPattern] = React.useState("")

    React.useEffect(() => {
        if (defaultValues.has(id)) {
            setTextFieldValue(defaultValues.get(id))

            const map = new Map(defaultValues)
            map.delete(id)
            setDefaultValues(new Map(map))

        }
    }, [defaultValues.size]);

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
    const handleNotANumber = value => {

    }
    const getPattern = () => {
        debugger
        let pattern = "[]"
        switch (displayType2) {
            case "INTEGER":
                pattern = '[0-9]*'
                break
            case "FRACTION":

                break
            case "DECIMAL":
                pattern = new RegExp(/^(0|[1-9]\d*)(\.\d+)?$/)
                break
            case null:
                pattern = new RegExp(/^(0|[1-9]\d*)(\.\d+)?$/)
                break
        }
        return pattern
    }

    const handleChange = event => {

        const { name, value } = event.target;

        //setTextFieldValue(value);
        updateNumber(value)

        switch (displayType2) {
            case "INTEGER":
                break
            case "FRACTION":
                break
            case "DECIMAL":
                break
            case null:
                //check for dash, slash, or space

                //else treat like a decimal

                break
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