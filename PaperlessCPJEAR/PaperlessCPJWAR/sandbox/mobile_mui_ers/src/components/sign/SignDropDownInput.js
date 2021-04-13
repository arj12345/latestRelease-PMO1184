import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React from "react";
import DetailedOQEInformation from "./DetailedOQEInformation";
import MenuListSelection from "./MenuListSelection";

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

export default function SignDropDownInput({
  id,
  title,
  dropdownList,
  oqeDetails,
  oqeRequired,
  oqeMaxSize,
  disableTextField,
  previousOQEValue
}) {
  const classes = useStyles();

  const textFieldRows = (id.startsWith("KICKREASON") ? 4 : 1);  //Set Textfields for Kicks to be 4 rows.  Default to 1 row for all others.oqeMaxSize

  const maxCharacters = oqeMaxSize ? oqeMaxSize : 0;  //Default to 0, DB value for maxLength must be set!

  const [fieldValue, setFieldValue] = React.useState(previousOQEValue ? previousOQEValue : ""); //Default value

  const updatedTitle = (oqeRequired === "Y") ? title + " *" : title;
  
  const handleChange = event => {
    const { value } = event.target;
    // console.log(` Selected Option is: ${value}`);
    setFieldValue(value);
  };

  const setTextfieldValue = selectedValueFromList => {
    setFieldValue(selectedValueFromList);
  };

  return (
    <>
      <Paper component="form" className={classes.root}>
        <TextField
          disabled={disableTextField}
          variant="outlined"
          inputProps={{ maxLength: maxCharacters }}
          margin="dense"
          id={id}
          name={id}
          label={updatedTitle}
          fullWidth
          onChange={handleChange}
          value={fieldValue}
          // defaultValue={previousOQEValue}
          multiline
          rows={textFieldRows}
        />
        <MenuListSelection
          dropdownList={dropdownList}
          setTextfieldValue={setTextfieldValue}
        />
        <DetailedOQEInformation oqeID={id} oqeDetails={oqeDetails} oqeRequired={oqeRequired} oqeMaxSize={oqeMaxSize} />
      </Paper>
    </>
  );
}
