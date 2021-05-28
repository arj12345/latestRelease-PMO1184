import Box from "@material-ui/core/Box";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import TextField from "@material-ui/core/TextField";
import React from "react";

export default function SignBooleanSingleEntryHideShow({
  radioButtons,
  id,
  title,
  handleBSEObjects,
  handleBSE_AUE_PreviousValue,
  clearTextField,
  oqeMaxSize,
  previousOQEValue,
}) {

  previousOQEValue ? console.log("Name: " + previousOQEValue + " Length: " + previousOQEValue.length) : null;

  const maxCharacters = oqeMaxSize ? oqeMaxSize : 25;  //Default to 25, DB value for maxLength should be set.
  //Initial show/hide state for this OQE.  Default should always be to hide.  However if this is part of 
  //  Admin Update then we could already have a previousOQE value in which case we would want to show this value.
  //  Previous OQE value can be empty string which we will check for.
  const showTextFieldInitialState = (previousOQEValue && previousOQEValue.trim().length > 0) ? true : false;
  const radioSelectionInitialState = (previousOQEValue && previousOQEValue.trim().length > 0) ? "YES" : "NO";

  const [radioSelectionValue, setRadioSelectionValue] = React.useState(radioSelectionInitialState);
  const [showTextField, setShowTextField] = React.useState(showTextFieldInitialState);

  React.useEffect(() => { previousOQEValue && handleBSE_AUE_PreviousValue(id, previousOQEValue) }, []);

  const handleHideShowTextField = event => {
    setRadioSelectionValue(event.target.value);

    setShowTextField(!showTextField);

    if (event.target.value === "NO") {
      clearTextField(id);
    }
    else if (event.target.value === "YES") { //Needed default initial YES selection to handle required oqe setting for this datatype
      handleBSEObjects(event)
    }

  };

  return (
    <>
      <Box border={1} style={{ padding: "3%" }}>
        {title}
        <RadioGroup
          aria-label={id}
          name={id}
          id={id}
          label={title}
          row={true}
          defaultValue="NO"
          value={radioSelectionValue}
          onChange={handleHideShowTextField}
        >
          {radioButtons.map((radioButton, index) => (
            <FormControlLabel
              key={index}
              id={id}
              control={<Radio color="primary" />}
              value={radioButton}
              label={radioButton}
            />
          ))}
        </RadioGroup>

        {showTextField ? (
          <TextField
            variant="outlined"
            inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
            margin="dense"
            id={id}
            name={id}
            label={title}
            fullWidth
            multiline
            rows={2}
            defaultValue={previousOQEValue}
            onChange={handleBSEObjects}
          />
        ) : null}
      </Box>
    </>
  );
}
