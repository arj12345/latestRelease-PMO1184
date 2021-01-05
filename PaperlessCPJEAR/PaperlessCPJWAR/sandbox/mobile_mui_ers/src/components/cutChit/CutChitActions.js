import FormControl from "@material-ui/core/FormControl";
import Grid from "@material-ui/core/Grid";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import Check from "@material-ui/icons/Check";
import KeyboardBackspace from "@material-ui/icons/KeyboardBackspace";
import Minimize from "@material-ui/icons/Minimize";
import React from "react";

const DEFAULT_VALUE = "SELECT";
const OPEN_VALUE = "OPEN";
const PREV_VALUE = "PREV";
const KICK_VALUE = "KICK";

const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(0.2),
    minWidth: 200,
    width: 500
  },
  selectEmpty: {
    marginTop: theme.spacing(2)
  }
}));

const AdminUpdateActions = ({
  rowData,
  updateRecordToKick,
  updateRecordToPrev,
  updateRecordToOpen,
  clearUnnecessaryRecords
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(DEFAULT_VALUE);
  const [enableMenuSelections, setEnableMenuSelections] = React.useState(true);
  const [recordWithComment, setRecordWIthComment] = React.useState([
    { record: rowData, cm: "" }
  ]);

  // console.log("Cut Chit Actions Data: " + rowData.status + " Routing: " + rowData.operation)

  const handleChange = event => {
    setSelection(event.target.value);

    const choice = event.target.value;
    console.log(choice);

    if (choice === KICK_VALUE) {
      updateRecordToKick(recordWithComment);
    } else if (choice === PREV_VALUE) {
      updateRecordToPrev(recordWithComment);
    } else if (choice === OPEN_VALUE) {
      updateRecordToOpen(recordWithComment);
    } else {
      clearUnnecessaryRecords(recordWithComment);
    }
  };

  const getMenuItemSelections = () => {
    const menuItems = [];

    if (
      rowData.status === "S" ||
      rowData.status === "P" ||
      rowData.status === "Z"
    ) {
      menuItems.push(<MenuItem value={DEFAULT_VALUE}>Select</MenuItem>);
      menuItems.push(<MenuItem value={OPEN_VALUE}>Open</MenuItem>);
      menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);
      menuItems.push(<MenuItem value={KICK_VALUE}>Kick</MenuItem>);
    } else if (rowData.status === "O") {
      menuItems.push(<MenuItem value={DEFAULT_VALUE}>Select</MenuItem>);
      menuItems.push(<MenuItem value={OPEN_VALUE}>Open</MenuItem>);
      menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);
      menuItems.push(<MenuItem value={KICK_VALUE}>Kick</MenuItem>);
    }

    return (
      <>
        <InputLabel id="cut-chit-actions-label">Open, Prev or Kick.</InputLabel>
        <Select
          labelId="cut-chit-actions-label"
          id="cut-chit-actions"
          value={selection}
          onChange={handleChange}
        >
          {menuItems}
        </Select>
      </>
    );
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
            {enableMenuSelections ? getMenuItemSelections() : null}
          </Grid>
          <Grid item>{getPrevOrKickIcon()}</Grid>
        </Grid>
      </FormControl>
    </>
  );
};

export default AdminUpdateActions;
