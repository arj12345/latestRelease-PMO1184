import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React from "react";
import MenuListSelection from "../sign/MenuListSelection";

const useStyles = makeStyles(theme => ({
  root: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center"
    // width: 400
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1
  },
  iconButton: {
    padding: 10
  },
  divider: {
    height: 28,
    margin: 4
  }
}));

export default function FillersMICDropDown({
  id,
  micIndex,
  name,
  title,
  dropdownList,
  maxNumberCharacters,
  disableTextField,
  textFieldRows,
  previousValue,
  updateMICDropDownSelection,  //Function only used on FILLERS COLLECTION, can be undefined where it will be ignored.
  requiredTextFieldRed,
  fillersArray
}) {

  const classes = useStyles();

  const tfr = textFieldRows ? textFieldRows : 1;  //Set Rows to show else default to one row.

  const maxCharacters = maxNumberCharacters ? maxNumberCharacters : 0;  //Default to 0, DB value for maxLength must be set!

  //const [fieldValue, setFieldValue] = React.useState(previousValue ? previousValue : ""); //Default value

  const handleChange = event => {
    const { value } = event.target;

    // console.log(` Selected Option is: ${value}`);

    //setFieldValue(value);
    updateMICDropDownSelection&&updateMICDropDownSelection(micIndex, value)
  };

  const setTextfieldValue = selectedValueFromList => {

    //Current String dropdown list format comes from AssignmentsService e.g.       const specialDisplay1 = heatN1 + " Badge " + badge + " Seq " + xrefSeq;
    //The entire string is for UI informative purposes only, We need to record and store only the heatNumber into OQE entry
    //Split the string by "Badge" delimitter and we only care about the heat Number part.
    const dropDownEntrySplit = selectedValueFromList && selectedValueFromList.split("Badge");

    const heatNumberString = dropDownEntrySplit[0] && dropDownEntrySplit[0].trim();

    //setFieldValue(heatNumberString);
    updateMICDropDownSelection&&updateMICDropDownSelection(micIndex, heatNumberString)
  };

  return (
    <>
      <Paper component="form" className={classes.root}>
        <TextField
          error={requiredTextFieldRed}
          disabled={disableTextField}
          variant="outlined"
          inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
          margin="dense"
          id={id}
          name={name}
          label={title}
          fullWidth
          onChange={handleChange}
          value={fillersArray[micIndex]["FillerMic"]}
          multiline
          minRows={tfr}
        />
        {dropdownList && <MenuListSelection
          dropdownList={dropdownList}
          setTextfieldValue={setTextfieldValue}
        />}
      </Paper>
    </>
  );
}


