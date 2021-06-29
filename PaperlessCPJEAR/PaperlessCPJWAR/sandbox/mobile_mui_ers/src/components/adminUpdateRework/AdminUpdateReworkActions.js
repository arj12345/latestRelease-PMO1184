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
import LockOpen from "@material-ui/icons/LockOpen";

const DEFAULT_SELECT = "SELECT";
const PREV_VALUE = "PREV";
const KICK_VALUE = "KICK";
const OPEN_VALUE = "OPEN";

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

const AdminUpdateReworkActions = ({
  rows,
  rowData,
  updateRecordToKick,
  updateRecordToPrev,
  updateRecordToOpen,
  clearUnnecessaryRecords,
  kickedRecords,
  recordToOpen,
  previousSeq,
  highestWeldID
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(DEFAULT_SELECT);
  const [disableTF, setDisableTF] = React.useState(false);
  const [enableMenuSelections, setEnableMenuSelections] = React.useState(false);
  const [recordWithComment, setRecordWIthComment] = React.useState([
    { record: rowData, cm: "" }
  ]);



  const handleChange = event => {
    // console.log(
    //   `Setting data on row ${rowData.key} Routing Type: ${rowData.routingTypeRaw}`
    // );

    setSelection(event.target.value);


    const choice = event.target.value;

    if (choice === KICK_VALUE) {
      clearUnnecessaryRecords(rowData, choice);
      updateRecordToKick(rows, rowData);
    }
    else if (choice === OPEN_VALUE) {
      clearUnnecessaryRecords(rowData, choice);
      updateRecordToOpen(rows, rowData);
    }
    else if (choice === PREV_VALUE) {
      // if(kickedRecords.length>0){
      //   setSelection(DEFAULT_SELECT);
      // }
      // else{
      updateRecordToPrev(rowData);
      //}
    } else if (choice === DEFAULT_SELECT) {
      clearUnnecessaryRecords(rowData, choice);
    }
  };

  const handleChangeComment = event => {
    const commentPorK = document.getElementById(rowData.key).value;

    if (commentPorK.trim().length > 0) {
      setEnableMenuSelections(true);
      setRecordWIthComment([{ record: rowData, cm: commentPorK }]);
    } else {
      setEnableMenuSelections(false);
      setSelection(DEFAULT_SELECT);
      clearUnnecessaryRecords(recordWithComment);
    }

  };

  const getMenuItemSelections = () => {
    const menuItems = [];

    if ((rowData.signType === "S" || rowData.signType === "P") && rowData.xrefSeq != previousSeq) {
      // highest weld int or final record can be opened to transition to a new layer
      if (rowData.routingTypeRaw === "WELD INT OR FINAL" && rowData.signatureID === highestWeldID) {
        menuItems.push(<MenuItem value={DEFAULT_SELECT}>Select</MenuItem>);
        menuItems.push(<MenuItem value={KICK_VALUE}>Kick</MenuItem>);
        menuItems.push(<MenuItem value={OPEN_VALUE}>Open</MenuItem>);
      }
      else {
        menuItems.push(<MenuItem value={DEFAULT_SELECT}>Select</MenuItem>);
        menuItems.push(<MenuItem value={KICK_VALUE}>Kick</MenuItem>);
        // menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);//TESTING PURPOSES
      }
      //menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);//TESTING PURPOSES
    } else if (rowData.signType === "K" || rowData.xrefSeq === previousSeq) {
      menuItems.push(<MenuItem value={DEFAULT_SELECT}>Select</MenuItem>);
      menuItems.push(<MenuItem value={PREV_VALUE}>Prev</MenuItem>);
    }

    return (
      <>
        <InputLabel id="admin-update-actions-label">Prev, Kick, or Open.</InputLabel>
        <Select
          labelId="admin-update-actions-label"
          id="admin-update-actions"
          value={selection}
          onChange={handleChange}
        >
          {menuItems}
        </Select>
      </>
    );
  };

  const getPrevOrKickIcon = () => {
    // if (selection === KICK_VALUE) {
    //   return (
    //     <KeyboardBackspace
    //       fontSize="large"
    //       style={{ color: "#c0392b", padding: "15px" }}
    //     /> //Pomegranate Colored Kick icon
    //   );
    // } else 
    // } else {
    //   return (
    //     <Minimize
    //       fontSize="large"
    //       style={{ color: "#FFFFFF", padding: "15px" }}
    //     />
    //   );
    // }
    // If this is a kicked record


    if (kickedRecords.length > 0 || recordToOpen) {
      // Put this here to clear all prevs off of the prev selection once we choose to kick something
      if (selection === PREV_VALUE) {
        setSelection(DEFAULT_SELECT);
      }
      if (selection === OPEN_VALUE) {
        return (
          <LockOpen
            fontSize="large"
            style={{ color: "#3498db", padding: "15px" }}
          />
        );
      }
      for (let i = 0; i < kickedRecords.length; i++) {
        if (kickedRecords[i].key === rowData.key) {
          return (
            <KeyboardBackspace
              fontSize="large"
              style={{ color: "#c0392b", padding: "15px" }}
            /> //Pomegranate Colored Kick icon
          );
        }
      }
    }
    else if (selection === PREV_VALUE) {
      return (
        <Check fontSize="large" style={{ color: "#2ecc71", padding: "15px" }} />
      ); //Colore the Prev Icon Emerald
    }
    // else if (selection === OPEN_VALUE) {
    //   return (
    //     <LockOpen
    //       fontSize="large"
    //       style={{ color: "#3498db", padding: "15px" }}
    //     /> 
    //   );
    // }
    else {
      return null;
    }
  };

  const checkForKicks = () => {
    //console.log("TEST")
    //console.log(kickedRecords)
    // Once a signature is selected as kicked, kick everything below
    if (recordToOpen && recordToOpen.key === rowData.key) {
      return true
    }
    else if (kickedRecords.length > 0) {
      //console.log(rowData)
      //console.log(rowData[0])
      if (!recordToOpen && kickedRecords[0].key === rowData.key) {
        return true
      }
      else {
        return false
      }
    }
    else {
      return true
    }
  }


  return (
    <>
      <FormControl className={classes.formControl}>

        <Grid container>

          <Grid item>
            {checkForKicks() ? getMenuItemSelections() : null}
          </Grid>
          <Grid item>{getPrevOrKickIcon()}</Grid>
          {/* {checkForKicks() ?
          <TextField
              id={rowData.key}
              label="Required Prev/Kick Comment"
              onChange={handleChangeComment}
              disabled={disableTF}
            />
            : null
          } */}
        </Grid>

      </FormControl>
    </>
  );
};

export default AdminUpdateReworkActions;
