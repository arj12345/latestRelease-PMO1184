import FormControl from "@material-ui/core/FormControl";
import Grid from "@material-ui/core/Grid";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import Check from "@material-ui/icons/Check";
import LockOpen from "@material-ui/icons/LockOpen";
import Minimize from "@material-ui/icons/Minimize";
import React from "react";

const OPEN_VALUE = "OPEN";
const PREV_VALUE = "PREV";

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

const CutChitCPJActions = ({
  rowData,
  updateRecordToPrev,
  clearUnnecessaryRecords
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(OPEN_VALUE);
  const [enableMenuSelections, setEnableMenuSelections] = React.useState(true);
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

    if (choice === PREV_VALUE) {
      updateRecordToPrev(recordWithComment);
    } else if (choice === OPEN_VALUE) {
      clearUnnecessaryRecords(recordWithComment);
    }
  };

  const getMenuItemSelections = () => {
    const menuItems = [];

    if (rowData.signType === "S" || rowData.signType === "P") {
      menuItems.push(<MenuItem value={OPEN_VALUE}>OPEN</MenuItem>);
      menuItems.push(<MenuItem value={PREV_VALUE}>PREV</MenuItem>);
    }

    return (
      <>
        <InputLabel id="admin-update-actions-label">OPEN or PREV.</InputLabel>
        <Select
          labelId="admin-update-actions-label"
          id="admin-update-actions"
          value={selection}
          onClick={handleChange}
        >
          {menuItems}
        </Select>
      </>
    );
  };

  const getPrevOrKickIcon = () => {
    if (selection === OPEN_VALUE) {
      return (
        <LockOpen
          fontSize="large"
          style={{ color: "#3498db", padding: "15px" }}
        />
      );
    } else if (selection === PREV_VALUE) {
      return (
        <Check fontSize="large" style={{ color: "#2ecc71", padding: "15px" }} />
      ); //Color the Prev Icon Emerald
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

export default CutChitCPJActions;
