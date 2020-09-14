import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import Grid from "@material-ui/core/Grid";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import Check from "@material-ui/icons/Check";
import Minimize from "@material-ui/icons/Minimize";
import KeyboardBackspace from "@material-ui/icons/KeyboardBackspace";

const IGNORE_VALUE = "IGNORE";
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
  updateIgnoreRecord
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(IGNORE_VALUE);

  const handleChange = event => {
    // console.log(
    //   `Setting data on row ${rowData.key} Routing Type: ${rowData.routingTypeRaw}`
    // );
    setSelection(event.target.value);

    const choice = event.target.value;
    console.log(choice);

    if (choice === KICK_VALUE) {
      updateRecordToKick(rowData);
    } else if (choice === PREV_VALUE) {
      updateRecordToPrev(rowData);
    } else if(choice === IGNORE_VALUE){
      updateIgnoreRecord(rowData);
    }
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
        return <Minimize fontSize="large" style={{color: "#FFFFFF",  padding: "15px" }} />
    }
  };

  return (
    <>
      <FormControl className={classes.formControl}>
        <Grid container>
          <Grid item>
            <InputLabel id="admin-update-actions-label">
              Select Prev or Kick.
            </InputLabel>
            <Select
              labelId="admin-update-actions-label"
              id="admin-update-actions"
              value={selection}
              onChange={handleChange}
            >
              <MenuItem value={IGNORE_VALUE}>Ignore</MenuItem>
              <MenuItem value={PREV_VALUE}>Prev</MenuItem>
              <MenuItem value={KICK_VALUE}>Kick</MenuItem>
            </Select>
          </Grid>
          <Grid item>{getPrevOrKickIcon()}</Grid>
        </Grid>
      </FormControl>
    </>
  );
};

export default AdminUpdateActions;
