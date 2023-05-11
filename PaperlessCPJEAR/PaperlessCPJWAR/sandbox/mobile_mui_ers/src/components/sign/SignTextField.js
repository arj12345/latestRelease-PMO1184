import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import React from "react";
import { DISABLED_COLOR } from "../../Constants";

export default function SignTextField({
  id,
  label,
  oqeMaxSize,
  previousOQEValue,
  correctiveSign,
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
  collectionCount,
  originalID,
  setCurrentWeldCountValue,
  preFillOQEValue,
  lastOQETriggered,
}) {

  if (!defaultValues) {
    defaultValues = new Map()
  }

  //If the label is greater than 33 characters we flag for special styling.
  const longLabel = (label && label.length > 33) ? true : false;

  //added the NaN check because the DISPLAY field type is going to use this class, its not a guarantee that the displayed OQE will be a string, so using toUpperCase() would cause a crash
  let textFieldInitialState = correctiveSign === true ? previousOQEValue : defaultTodaysDate ? defaultTodaysDate : oqeRecordValue ? (isNaN(oqeRecordValue) ? oqeRecordValue.toUpperCase() : oqeRecordValue) : ""

  textFieldInitialState = preFillOQEValue ? preFillOQEValue : textFieldInitialState

  const [textFieldValue, setTextFieldValue] = React.useState(textFieldInitialState);

  React.useEffect(() => {
    if (lastOQETriggered && lastOQETriggered.current && lastOQETriggered.current.children && defaultValues.has(id)) {
      lastOQETriggered.current.children.map((childOfLastOQEEvent, index) => {
        // if(index === 1){console.log(`All Default Values` + JSON.stringify(defaultValues))}
        if (childOfLastOQEEvent === id) {
          // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
          setTextFieldValue(defaultValues.get(id));
          
          const map = new Map(defaultValues);
          map.delete(id);
          setDefaultValues(new Map(map));
        }
      });
    } else if (defaultValues.has(id)) {
      // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
      setTextFieldValue(defaultValues.get(id));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [defaultValues.size]);

  React.useEffect(() => {
    collectionCount&&console.log(collectionCount)

    let genericID = id;

    if (collectionCount > 0) {
      // const idSplit = id.split("_");
      // genericID = idSplit&&idSplit[0].trim();

      if (defaultValues.has(originalID)) {
        setTextFieldValue(defaultValues.get(originalID))

        const map = new Map(defaultValues)
        map.delete(originalID)
        setDefaultValues(new Map(map))

      }
    }
  }, [defaultValues.size]);

  const handleChange = event => {

    const { name, value } = event.target;

    setTextFieldValue(value);

    if(id === "WELDER_COUNT"){
      setCurrentWeldCountValue(value)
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

  //Only shows if label is longer than so many chars.  Also check for required and disable flags to style correctly.
  const getLongLengthLabel = () => {

    const showRequiredRedLabel = requiredTextFieldRed ? "error" : "primary";
    const disableColor = disableComponent && DISABLED_COLOR;

    return (
      <>
        <Typography color={showRequiredRedLabel} style={{ color: disableColor }}>
          {label}
        </Typography>
      </>
    )
  }

  return (
    <>
      {longLabel && (getLongLengthLabel())}

      <TextField
        //key={index}
        type={specialDisplayType}  //Currently only used to switch to MUI textfield of type Date
        //multiline={label.length > 42 && true}  //If the label for textfield is too long go to multiline 2 rows to prevent UI cropping
        //rows={label.length > 42 && 2} // removed the multi line logic, if oqe is longer than 33 the label gets displayed above the text field
        error={disableComponent ? false : requiredTextFieldRed}
        inputProps={{ style: { textTransform: "uppercase" }, maxLength: oqeMaxSize }}
        margin="dense"
        id={id}
        label={longLabel ? "" : label}  //If the label is too long we don't want to show it inside the Textfield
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