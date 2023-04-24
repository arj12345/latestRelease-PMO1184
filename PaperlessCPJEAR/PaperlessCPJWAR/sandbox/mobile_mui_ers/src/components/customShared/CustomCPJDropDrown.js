import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React from "react";
import MenuListSelection from "../sign/MenuListSelection";

const useStyles = makeStyles((theme) => ({
  root: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center",
    // width: 400
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1,
  },
  iconButton: {
    padding: 10,
  },
  divider: {
    height: 28,
    margin: 4,
  },
}));

export default function CustomCPJDropDrown({
  id,
  title,
  dropdownList,
  maxNumberCharacters,
  disableTextField,
  textFieldRows,
  previousValue,
}) {
  const classes = useStyles();

  const tfr = textFieldRows ? textFieldRows : 1; //Set Rows to show else default to one row.

  const maxCharacters = maxNumberCharacters ? maxNumberCharacters : 0; //Default to 0, DB value for maxLength must be set!

  const [fieldValue, setFieldValue] = React.useState(
    previousValue ? previousValue : ""
  ); //Default value

  const handleChange = (event) => {
    const { value } = event.target;
    // console.log(` Selected Option is: ${value}`);
    setFieldValue(value);
  };

  const setTextfieldValue = (selectedValueFromList) => {
    setFieldValue(selectedValueFromList);
  };

  return (
    <>
      <Paper component="form" className={classes.root}>
        <TextField
          disabled={disableTextField}
          variant="outlined"
          inputProps={{
            style: { textTransform: "uppercase" },
            maxLength: maxCharacters,
          }}
          margin="dense"
          id={id}
          name={id}
          label={title}
          fullWidth
          onChange={handleChange}
          value={fieldValue}
          // defaultValue={"Default"}
          multiline
          minRows={tfr}
        />
        {dropdownList && (
          <MenuListSelection
            dropdownList={dropdownList}
            setTextfieldValue={setTextfieldValue}
          />
        )}
      </Paper>
    </>
  );
}
