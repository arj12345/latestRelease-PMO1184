import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import Check from "@material-ui/icons/Check";
import Minimize from "@material-ui/icons/Minimize";
import KeyboardBackspace from "@material-ui/icons/KeyboardBackspace";

const DEFAULT_SELECT = "Select";
const PREV_VALUE = "PREV";
const KICK_VALUE = "KICK";

const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(0.2),
    minWidth: 200
  },
  selectEmpty: {
    marginTop: theme.spacing(2)
  }
}));

const AdminUpdateActions = ({
  rowData,
  updateRecordToKick,
  updateRecordToPrev,
  clearUnnecessaryRecords,
  setPKComment
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(DEFAULT_SELECT);
  const [disableTF, setDisableTF] = React.useState(false);
  const [recordWithComment, setRecordWIthComment] = React.useState([
    { record: rowData, cm: "" }
  ]);

  const handleChange = event => {
    // console.log(
    //   `Setting data on row ${rowData.key} Routing Type: ${rowData.routingTypeRaw}`
    // );
    setSelection(event.target.value);

    const choice = event.target.value;
    console.log(choice);

    if (choice === KICK_VALUE) {
      updateRecordToKick(recordWithComment);
    } else if (choice === PREV_VALUE) {
      updateRecordToPrev(recordWithComment);
    } else if (choice === DEFAULT_SELECT) {
      clearUnnecessaryRecords(recordWithComment);
    }
  };

  const handleChangeComment = event => {
    const commentPorK = document.getElementById(rowData.key).value;

    setRecordWIthComment([{ record: rowData, cm: commentPorK }]);

    if (selection === KICK_VALUE) {
      // clearUnnecessaryRecords(recordWithComment);
      updateRecordToKick(recordWithComment);
    } else if (selection === PREV_VALUE) {
      // clearUnnecessaryRecords(recordWithComment);
      updateRecordToPrev(recordWithComment);
    } else if (selection === DEFAULT_SELECT) {
      clearUnnecessaryRecords(recordWithComment);
    }
  };

  const getMenuItemSelections = () => {
    const menuItems = [];

    if (rowData.signType === "S" || rowData.signType === "P") {
      menuItems.push(<MenuItem value={DEFAULT_SELECT}>Select</MenuItem>);
      menuItems.push(<MenuItem value={KICK_VALUE}>Kick</MenuItem>);
    } else if (rowData.signType === "K") {
      menuItems.push(<MenuItem value={DEFAULT_SELECT}>Select</MenuItem>);
      menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);
    }

    return menuItems;
  };

  const getPrevOrKickIcon = () => {
    if (selection === KICK_VALUE) {
      return (
        <KeyboardBackspace
          fontSize="large"
          style={{ color: "#c0392b", padding: "15px" }}
        /> //Pomegranate Colored Kick icon
      );
    } else if (selection === PREV_VALUE) {
      return (
        <Check fontSize="large" style={{ color: "#2ecc71", padding: "15px" }} />
      ); //Colore the Prev Icon Emerald
    } else {
      return (
        <Minimize
          fontSize="large"
          style={{ color: "#FFFFFF", padding: "15px" }}
        />
      );
    }
  };

  return (
    <>
      <FormControl className={classes.formControl}>
        <Grid container>
          <Grid item>
            <InputLabel id="admin-update-actions-label">
              Prev or Kick.
            </InputLabel>
            <Select
              labelId="admin-update-actions-label"
              id="admin-update-actions"
              value={selection}
              onChange={handleChange}
            >
              {getMenuItemSelections()}
            </Select>
          </Grid>
          <Grid item>{getPrevOrKickIcon()}</Grid>
          <Grid item>
            {" "}
            <TextField
              id={rowData.key}
              label="Required Prev/Kick Comment"
              onChange={handleChangeComment}
              disabled={disableTF}
            />
          </Grid>
        </Grid>
      </FormControl>
    </>
  );
};

export default AdminUpdateActions;
