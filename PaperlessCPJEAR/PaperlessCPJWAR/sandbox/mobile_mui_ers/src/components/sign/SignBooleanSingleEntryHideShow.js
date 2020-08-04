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
  clearTextField
}) {
  const [radioSelectionValue, setRadioSelectionValue] = React.useState("No");
  const [showTextField, setShowTextField] = React.useState(false);

  const handleHideShowTextField = event => {
    setRadioSelectionValue(event.target.value);

    setShowTextField(!showTextField);

    if (event.target.value === "No") {
      clearTextField(id);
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
          defaultValue="No"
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
            inputProps={{ maxLength: 50 }}
            margin="dense"
            id={id}
            name={id}
            label={title}
            fullWidth
            multiline
            rows={2}
            onChange={handleBSEObjects}
          />
        ) : null}
      </Box>
    </>
  );
}
