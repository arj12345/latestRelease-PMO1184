import Button from "@material-ui/core/Button";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Check from "@material-ui/icons/Check";
import KeyboardBackspace from "@material-ui/icons/KeyboardBackspace";
import Minimize from "@material-ui/icons/Minimize";
import React from "react";
import notify, { ERROR, SUCCESS} from "../../components/alerts/notifier";

const DEFAULT = "RESET";  //Reset the state and icons to let the user know they need to PREV or KICK the record after comments have been modified.
const PREV_VALUE = "PREV";
const KICK_VALUE = "KICK";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
  },
  formControl: {
    margin: theme.spacing(0.2),
    minWidth: 200,
    width: 200
  },
  selectEmpty: {
    marginTop: theme.spacing(2)
  }
}));

const AdminUpdateActions = ({
  rowData,
  updateRecordToKick,
  updateRecordToPrev,
  clearUnnecessaryRecords
}) => {
  const classes = useStyles();
  const [selection, setSelection] = React.useState(DEFAULT);
  const [disableTF, setDisableTF] = React.useState(false);
  const [requiredTextFieldRed, setRequiredTextFieldRed] = React.useState(false);
  const [recordWithComment, setRecordWIthComment] = React.useState([
    { record: rowData, cm: "" }
  ]);

  const handleChange = event => {
    console.log(
      `Setting data on row ${rowData.key} Routing Type: ${rowData.routingTypeRaw}`
    );

    const choice = event.currentTarget.value;

    const commentPorK = document.getElementById(rowData.key).value.toUpperCase();

    if (commentPorK.trim().length > 0) {
      setSelection(choice);
      setRecordWIthComment([{ record: rowData, cm: commentPorK }]);

      if (choice === KICK_VALUE) {
        updateRecordToKick(recordWithComment);
        // notify("Signature Kicked")
      } else if (choice === PREV_VALUE) {
        updateRecordToPrev(recordWithComment);
        // notify("Signature Prev'd")
      } else if (choice === DEFAULT) {
        clearUnnecessaryRecords(recordWithComment);
      }
      
    } else {
      setSelection(DEFAULT);
      clearUnnecessaryRecords(recordWithComment);
      setRequiredTextFieldRed(true);
      notify("To Kick or Prev a Signature you must enter a reason in the comments field.", ERROR)
    }



  };

  const handleChangeComment = event => {
    const commentPorK = document.getElementById(rowData.key).value.toUpperCase();

    console.log("Current Selection: " + selection)

    //Reset the state and icons to let the user know they need to PREV or KICK the record after comments have been modified.
    if(selection !== DEFAULT){
      setSelection(DEFAULT);
      clearUnnecessaryRecords(recordWithComment);
    }
    else{  //If not locked into PREV or KICK  then set the  comment data
      setRecordWIthComment([{ record: rowData, cm: commentPorK }]);
    }
  };

  //If it is a S or P then show the Kick button.   If it is a Kick signature then show the Prev option.
  const getButtonAUE = () => {
    const menuItems = [];

    if (rowData.signType === "S" || rowData.signType === "P") {
      menuItems.push(<Button onClick={handleChange} variant="contained" color="primary" size="medium" label={KICK_VALUE} value={KICK_VALUE} style={{marginTop: "15px", minWidth: "100px"}}>KICK</Button>);
    } else if (rowData.signType === "K") {
      menuItems.push(<Button onClick={handleChange} variant="contained" color="secondary" size="medium" label={PREV_VALUE} value={PREV_VALUE} style={{marginTop: "15px", minWidth: "100px"}}>PREV</Button>);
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
    <Grid container>
      <Grid item xs={2} style={{maxWidth: "10%"}}>
        {getButtonAUE()}
      </Grid>
      <Grid item xs={1} style={{maxWidth: "10%"}}>{getPrevOrKickIcon()}</Grid>
      <Grid item xs={6} style={{ marginLeft: "0px", marginRight: "100px"}}  >
        <TextField
          error={requiredTextFieldRed}
          variant="outlined"
          size="small"
          inputProps={{style: { textTransform: "uppercase" },  maxLength: 255 }}
          margin="dense"
          id={rowData.key}
          label="To Kick or Prev a reason is required."
          onChange={handleChangeComment}
          disabled={disableTF}
          style={{maxWidth: "100%"}}
        />
      </Grid>
    </Grid>
  );
};

export default AdminUpdateActions;
