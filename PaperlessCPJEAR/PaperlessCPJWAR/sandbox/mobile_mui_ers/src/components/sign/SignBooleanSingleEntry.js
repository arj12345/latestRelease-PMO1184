import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import TextField from "@material-ui/core/TextField";
import React from "react";
import Box from "@material-ui/core/Box";

export default function SignBooleanSingleEntry({
  radioButtons,
  id,
  title,
  handleBSEObjects,
  clearTextField
}) {
  const [radioSelectionValue, setRadioSelectionValue] = React.useState("No");
  // const [textFieldValue, setTextFieldValue] = React.useState("");

  const [disableRadioTF, setDisableRadioTF] = React.useState(true);

  const handleTFDisableRadioSelection = event => {
    setRadioSelectionValue(event.target.value);

    if (event.target.value === "Yes") {
      setDisableRadioTF(false);
    } else { //No
      clearTextField(id);
      setDisableRadioTF(true);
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
          onChange={handleTFDisableRadioSelection}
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

        <TextField
          disabled={disableRadioTF}
          variant="outlined"
          inputProps={{style: { textTransform: "uppercase" }, maxLength: 50 }}
          margin="dense"
          id={id}
          name={id}
          label={title}
          fullWidth
          onChange={handleBSEObjects}
        />
      </Box>
    </>
  );
}
