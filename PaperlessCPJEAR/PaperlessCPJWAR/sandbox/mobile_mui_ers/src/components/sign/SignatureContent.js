import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { alpha, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import { EBDT_BASE } from "../../Constants";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Select from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';
import { MuiThemeProvider, createTheme } from "@material-ui/core/styles";
import Divider from '@material-ui/core/Divider';
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import ConfirmSignPopUp from "../alerts/ConfirmSignPopUp"

const theme = createTheme({});
theme.overrides = {
  MuiOutlinedInput: {
    root: {
      '&$focused $notchedOutline': {
        borderColor: "#3498db !important"
      }
    }
  },
  MuiInputLabel: {
    root: {
      '&$focused': {
        color: "#3498db !important"
      }
    }
  }
};

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    color: "black"
  },
  appBar: {
    position: "static",
    backgroundColor: "white"
  },
  signButtonFancy: {
    //Example
    flexGrow: 1,
    backgroundColor: "#3F51B5", //Material UI primary button color match
    marginTop: "10px",
    marginBottom: "10px",
    marginLeft: "25%",
    marginRight: "25%",
    paddingTop: "10px",
    paddingBottom: "10px",
    border: "0 solid",
    boxShadow: "inset 0 0 20px rgba(255, 255, 255, 0)",
    outline: "1px solid",
    outlineColor: "rgba(255, 255, 255, .5)",
    outlineOffset: "0px",
    textShadow: "none",
    transition: "all 1250ms cubic-bezier(0.19, 1, 0.22, 1)",
    "&:hover": {
      border: "1px solid",
      boxShadow:
        "inset 0 0 20px rgba(255, 255, 255, .5), 0 0 20px rgba(255, 255, 255, .2)",
      outlineColor: "rgba(255, 255, 255, 0)",
      outlineOffset: "15px",
      textShadow: "1px 1px 2px #427388"
    }
  },
  signButton: {
    flexGrow: 1,
    color: "white",
    marginTop: "10px",
    marginBottom: "10px",
    marginLeft: "25%",
    marginRight: "25%",
    paddingTop: "10px",
    paddingBottom: "10px",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)

      // border: "1px solid",
      // boxShadow: "inset 0 0 20px rgba(255, 255, 255, .5), 0 0 20px rgba(255, 255, 255, .2)",
      // outlineColor: "rgba(255, 255, 255, 0)",
      // outlineOffset: "15px",
      // textShadow: "1px 1px 2px #427388",
    }
  },
  textFields: {
    width: "20%"
  },
  commentField: {
    // width: "40%"
    flexWrap: "wrap"
  },
  icon: {
    backgroundColor: "#103859",
    "&:hover": {
      backgroundColor: alpha("#103859", 0.8)
    }
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 300,
  },
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: '#3498db !important',
    }

  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: '1px',
  },
  cssLabel: {
    '&$cssFocused': { color: '#3498db !important' }
  },
  cssOutlinedInputRadio: {
    '&$cssCheckedRadio': {
      color: '#3498db !important',
    }

  },
  cssCheckedRadio: {},
  buttonColor: {
    color: "#3498db !important"
  },
  buttonColorDisabled: {
    color: "text.disabled !important"
  }

}));

export default function SignatureContent({
  xref,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  correctionFactor,
  userInfo
}) {
  const classes = useStyles();
  const [open, setOpen] = React.useState(true);
  const [value, setValue] = React.useState("Sign");
  const [correctionFactorOpen, setCorrectionFactorOpen] = React.useState(true)
  const nextJobTrimmed = nextJob ? nextJob.trim() : null;
  //const [dropDownValue, setdropDownValue] = React.useState("");
  const [dynamicObjectsArray, setDynamicObjectsArray] = React.useState([]);
  const [disableCFconfirm, setDisableCfconfirm] = React.useState(true);
  const [openConfirmSign, setOpenConfirmSign] = React.useState(false)
  const [disableButton, setDisableButton] = React.useState(false)
  const [oqeListPL, setoqeListPL] = React.useState(null)


  let precisionErrorCount;

  const checkPrecision = (precision, value, length, labelName) => {
    console.log(value)
    console.log("VALUE.length IS " + value.length)
    console.log("LENGTH IS " + length)

    let valueSplit = value.toString().split(".")

    if (valueSplit.length > 2) {
      console.log("Too many decimals")
      if (labelName) { //we use this method in 2 places, only one of them (validating when signing) is when we want to show notifications
        notify("The oqe " + labelName + " has more than one decimal in the value. Please remove the extra decimal point.", ERROR);
      }
      return false
    }
    else if (valueSplit.length > 1 && valueSplit[1].length === 0) {
      console.log("decimal with no numbers after it")
      if (labelName) {
        notify("The oqe " + labelName + " ends in a decimal with no number after it. Please remove the decimal point or add numbers.", ERROR);
      }
      return false;
    }
    else if (valueSplit.length > 1 && valueSplit[1].length > 0) { //if the number has a decimal point with digits after it
      const userPrecision = String(valueSplit[1].length)//length of digits after the decimal
      console.log("DECIMAL: Checking to see if " + userPrecision + " <= " + precision + " for the value: " + value)

      if (userPrecision <= precision) {//If user precision is less than or equal to precision
        return true
      }
      else {
        if (labelName) {
          notify("Precision was incorrect for the oqe " + labelName + ". The correct precision is " + precision + ".", ERROR);
        }
        return false
      }
    }
    else { //whole integer no decimal

      const trueLength = parseInt(length) - parseInt(precision)

      // console.log("WHOLE #: Checking to see if " + value.length + " <= " + trueLength + " for the value: " + value)
      if (value.length <= trueLength) {
        return true
      }
      else {
        if (labelName) {
          notify("Not enough space was left for precision for the oqe " + labelName + ". Please leave " + (parseInt(precision) + 1) + " spaces after the whole number for precision.", ERROR);
        }
        return false
      }
    }
  }

  const checkOnLengthAndRounding = (oqe, oqeValue) => { //Second parameter oqeValue is used only for Correction Factor rounding
    let value;                                         //since we want to use its live updated value rather than the original oqe value

    if (oqeValue) {
      value = oqeValue
      // console.log("using OQEValue Param")
    }
    else {
      value = oqe.value
      // console.log("Just using oqe param")
    }

    let oqeLengthForNumbers

    if (parseInt(oqe.precision) > 0) {
      oqeLengthForNumbers = parseInt(oqe.length) + 1
    }
    else {
      oqeLengthForNumbers = oqe.length
    }


    if (oqe.roundValue === "T") {
      return Math.round(value)
    }
    //if whole number with no decimal need to see if the whole number + room for precision would fit
    else if (oqe.type === "NUMBER" && value % 1 === 0 && !value.includes(".")) {
      const precision = oqe.precision;

      let lengthWithPrecision

      let numberLength

      console.log("step")
      if (parseInt(precision) === 0) {
        lengthWithPrecision = parseInt(value.length)
      }
      else if (parseInt(precision) > 0) {
        lengthWithPrecision = parseInt(value.length) + parseInt(precision) + 1 // precision is how many after the decimal, need to add 1 to account for decimal
      }

      if (lengthWithPrecision > oqeLengthForNumbers) {
        return ""
      }
      else {
        return value
      }
    }
    else if (oqe.type === "NUMBER" && ((value.length > oqeLengthForNumbers) || !checkPrecision(oqe.precision, value, oqe.length))) {
      const precision = oqe.precision;

      let num = Number(value)

      let factor = Math.pow(10, precision);

      const rounded = Math.round(num * factor) / factor;

      const roundedString = String(rounded) //to check whole numbers w/out a decimal

      let roundedLength = String(rounded).length;

      if (rounded % 1 == 0 && !roundedString.includes(".")) {//whole number without a decimal
        if (parseInt(precision) === 0) {
          console.log(roundedLength)
          console.log(length)
          roundedLength = parseInt(roundedLength) //if precision is 0 we do not need to make sure precision + a decimal can fit.
        }
        else if (parseInt(precision) > 0) {
          roundedLength = parseInt(roundedLength) + parseInt(precision) + 1 //need to make sure the whole integer would fit + room for decimal and precision
        }
      }

      if (roundedLength > oqeLengthForNumbers) {
        return "";
      }

      return Number(rounded)
    }
    else if (oqe.type === "STRING" && (value.length > oqe.length)) {
      let precision

      const length = parseInt(oqe.length)

      let valueSplit = value.toString().split(".")

      if (valueSplit.length > 1) { //if the number has a decimal point with digits after it (and therefore we can format it to fit)
        const beforeDec = String(valueSplit[0])
        precision = Number((length) - (beforeDec.length) - 1)// subtract 1 here to account for the decimal
      }
      else { //this was a whole number that was too long for the field, leave blank to allow for user input
        return "";
      }

      let num = Number(value)

      let factor = Math.pow(10, precision);

      const rounded = Math.round(num * factor) / factor;

      if (String(rounded).length > length) {
        return "";
      }

      return String(rounded)
    }
    else {
      return value;
    }
  }

  const roundCFValues = () => {
    let i;
    for (i = 0; i < oqeData.length; i++) {
      if (oqeData[i] && oqeData[i].correctionFactor === "T") {
        let field = document.getElementById(oqeData[i].labelName)
        console.log(field.value)
        const resolvedValue = checkOnLengthAndRounding(oqeData[i], field.value)
        field.value = resolvedValue
      }
    }
  }

  const handleChangeCorrectionFactor = event => {
    let i;
    for (i = 0; i < oqeData.length; i++) {
      if (oqeData[i] && oqeData[i].correctionFactor === "T") {
        let field = document.getElementById(oqeData[i].labelName)
        field.value = field.defaultValue * event.target.value
      }
    }

    setDisableCfconfirm(false);
  };

  const handleCloseCorrectionFactor = () => {
    setCorrectionFactorOpen(false)

    roundCFValues()
  }

  const handleChangeDynamicObjects = event => {
    const dynamicObjectsArrayCopy = { ...dynamicObjectsArray };
    dynamicObjectsArrayCopy[event.target.name] = event.target.value;
    setDynamicObjectsArray(dynamicObjectsArrayCopy);
    //console.log(dynamicObjectsArrayCopy)
  };

  const handleChange = event => {
    setValue(event.target.value);
    // if(document.getElementById("NDT Used01")){
    //   console.log(dynamicObjectsArray["NDT Used01"])
    //   }
  };

  const getOQESignForm = (value, oqeData) => {
    if (oqeData) {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {oqeData.map((oqe, index) => (
                <Grid key={index} item xs={12}>
                  {oqeFieldMap(value, oqe, index)}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </>
      );
    }
  };

  const radioButtonMap = (data, index) => {
    if (data.oqeOption) {
      return (
        <FormControlLabel
          key={index}
          value={data.oqeOption}
          control={<Radio color="primary" classes={{
            root: classes.cssOutlinedInputRadio,
            checked: classes.cssCheckedRadio,
          }} />}
          label={data.oqeOption}
        />
      )
    }
  }

  const dropDownMap = (data, index) => {
    if (data.oqeOption) {
      return (
        <MenuItem key={index} value={data.oqeOption}>{data.oqeOption}</MenuItem>
      )
    }

  }

  const oqeFieldMap = (value, data, index) => {

    //CGOLDM-2058 Mobile ERS - Comment vs. Comments Odd Behavior
    //value represents Sign, Partial, Kick
    if (data.labelName === "Comments" && value ==="Partial") {
      // console.log("Comments OQE found from oqe dxc service.  Special Case so ignore here and handle specifically in our getComments Area")
      return;
    }

    //console.log(data)
    if (data.required === "F") {
      if ((data.dropDown != null && data.dropDown != undefined) && data.dropDown.length > 0) {
        return (
          <div>
            <MuiThemeProvider theme={theme}>
              <FormControl variant="outlined" className={classes.formControl}>
                <InputLabel>{data.labelName}</InputLabel>
                <Select
                  labelWidth={100}
                  key={index}
                  labelId={data.labelName}
                  id={data.labelName}
                  name={data.labelName}
                  defaultValue=""
                  value={dynamicObjectsArray[data.labelName] ? dynamicObjectsArray[data.labelName] : ""}
                  onChange={handleChangeDynamicObjects}
                >
                  <MenuItem value="">
                    None
            </MenuItem>
                  {data.dropDown.map((data, index) => (
                    dropDownMap(data, index)
                  ))}
                </Select>
              </FormControl>
            </MuiThemeProvider>
          </div>
        )
      }
      else if ((data.radioButton != null && data.radioButton != undefined) && data.radioButton.length > 0) {
        return (
          <div>
            <Typography>
              {data.labelName}
            </Typography>
            <RadioGroup
              aria-label={data.labelName}
              name={data.labelName}
              row={true}
              defaultValue=""
              value={dynamicObjectsArray[data.labelName] ? dynamicObjectsArray[data.labelName] : ""}
              onChange={handleChangeDynamicObjects}
            >
              <FormControlLabel
                value=""
                control={<Radio color="primary" classes={{
                  root: classes.cssOutlinedInputRadio,
                  checked: classes.cssCheckedRadio,
                }} />}
                label="None"
              />
              {data.radioButton.map((data, index) => (
                radioButtonMap(data, index)
              ))}
            </RadioGroup>
          </div>
        )
      }
      else {
        return (
          <TextField
            InputLabelProps={{
              classes: {
                root: classes.cssLabel,
                focused: classes.cssFocused,
              },
            }}
            InputProps={{
              classes: {
                root: classes.cssOutlinedInput,
                focused: classes.cssFocused,
                notchedOutline: classes.notchedOutline,
              }
            }}
            key={index}
            inputProps={{ style: { textTransform: "uppercase" }, maxLength: (data.type === "NUMBER" && data.precision > 0 ? (parseInt(data.length) + 1) : data.length) }}
            margin="dense"
            id={data.labelName}
            label={data.labelName}
            defaultValue={data.value ? data.correctionFactor === "F" ? checkOnLengthAndRounding(data) : data.value : ""}
            fullWidth
            variant="outlined"
            disabled={data.readOnly === 'Y' ? true : false}
          />
        );
      }
    } else if (data.required === "T") {
      if ((data.dropDown != null && data.dropDown != undefined) && data.dropDown.length > 0) {
        return (
          <div>
            <FormControl variant="outlined" className={classes.formControl}>
              <InputLabel>{data.labelName} *</InputLabel>
              <Select
                key={index}
                labelId={data.labelName}
                id={data.labelName}
                name={data.labelName}
                defaultValue=""
                value={dynamicObjectsArray[data.labelName] ? dynamicObjectsArray[data.labelName] : ""}
                onChange={handleChangeDynamicObjects}
              >

                {data.dropDown.map((data, index) => (
                  dropDownMap(data, index)
                ))}
              </Select>
            </FormControl>
          </div>
        )
      }
      // check for !=null and !=undef AND length >0
      else if ((data.radioButton != null && data.radioButton != undefined) && data.radioButton.length > 0) {
        return (
          <div>
            <Typography>
              {data.labelName} *
        </Typography>
            <RadioGroup
              aria-label={data.labelName}
              name={data.labelName}
              row={true}
              defaultValue=""
              value={dynamicObjectsArray[data.labelName] ? dynamicObjectsArray[data.labelName] : ""}
              onChange={handleChangeDynamicObjects}
            >

              {data.radioButton.map((data, index) => (
                radioButtonMap(data, index)
              ))}
            </RadioGroup>
          </div>
        )
      }
      else {
        return (
          <TextField
            required
            InputLabelProps={{
              classes: {
                root: classes.cssLabel,
                focused: classes.cssFocused,
              },
            }}
            InputProps={{
              classes: {
                root: classes.cssOutlinedInput,
                focused: classes.cssFocused,
                notchedOutline: classes.notchedOutline,
              }
            }}
            key={index}
            inputProps={{ style: { textTransform: "uppercase" }, maxLength: (data.type === "NUMBER" && data.precision > 0 ? (parseInt(data.length) + 1) : data.length) }}
            margin="dense"
            id={data.labelName}
            label={data.labelName}
            defaultValue={data.value ? data.correctionFactor === "F" ? checkOnLengthAndRounding(data) : data.value : ""}
            fullWidth
            variant="outlined"
            disabled={data.readOnly === 'Y' ? true : false}
          />
        );
      }
    } else {
      return null;
    }


  };

  const oqeListPayload = oqeList => {
    const payload = {
      oqeField: oqeList
    };

    return payload;
  };

  const signoffPayLoad = (signoffOption, comment, oqeListPayload) => {
    const payload = {
      signoffOption: signoffOption,
      comment: comment,
      oqeFieldList: oqeListPayload
    };

    return payload;
  };

  const singleOQEPayload = (
    labelName,
    legacyName,
    required,
    value,
    length,
    sequence
  ) => {
    const payload = {
      labelName: labelName,
      legacyName: legacyName,
      required: required,
      value: value,
      length: length,
      sequence: sequence
    };

    return payload;
  };

  const createOQEList = data => {
    const labelName = data.labelName;
    const legacyName = data.legacyName;
    const required = data.required;
    const type = data.type;
    const precision = data.precision;
    let value = "";

    //CGOLDM-2058 Mobile ERS - Comment vs. Comments Odd Behavior
    // if (labelName === "Comments") {
    //   // console.log("Comments OQE found from oqe dxc service.  This oqe is specially handled in comments function. No value to process here.")
    //   return;
    // }

    if (((data.radioButton != null && data.radioButton != undefined) && data.radioButton.length > 0) || ((data.dropDown != null && data.dropDown != undefined) && data.dropDown.length > 0)) {
      if (dynamicObjectsArray[data.labelName]) {
        value = dynamicObjectsArray[data.labelName];
      }
    }
    else {
      value = document.getElementById(data.labelName)&&document.getElementById(data.labelName).value;
    }
    const length = data.length;
    const sequence = data.sequence;

    let isPrecisionCorrect
    if (value != "" && type === "NUMBER") { //Precision Validation
      isPrecisionCorrect = checkPrecision(precision, value, length, labelName)
      if (isPrecisionCorrect === false) {
        precisionErrorCount++
      }
      value = Number(value);
    }

    const singleOQE = singleOQEPayload(
      labelName,
      legacyName,
      required,
      value,
      length,
      sequence
    );

    return singleOQE;
  };



  const executeSign = () => {
    precisionErrorCount = 0;
    setDisableButton(true)

    if (oqeData) {
      const oqeList = oqeData.map(oqeData => createOQEList(oqeData));
      //CGOLDM-2058 Mobile ERS - Comment vs. Comments Odd Behavior
      //Skipped over Comments oqe and map returns undefined record so it needs to be cleaned up in payload prior to service call.
      const oqeListCleaned = oqeList.filter(Boolean);

      setoqeListPL(oqeListPayload(oqeListCleaned));

      if (precisionErrorCount === 0) {
        // console.log("GOING THROUGH WITH SIGN")
        //createSignoffPayload(oqeListPL);
        setOpenConfirmSign(true)
      }
      else {
        console.log("SKIPPING SIGN DUE TO VALIDATION ERRORS")
      }
    } else {
      //createSignoffPayload(null);
      setOpenConfirmSign(true)
    }
  };

  //Web Service call to attempt to sign using given payload
  const createSignoffPayload = oqeListPayloadArray => {
    const postURL = EBDT_BASE + "/rest/ersso/signature/signoff/" + xref;

    const signoffOption = value;
    const comment = document.getElementById("comment") ? document.getElementById("comment").value : "";
    
    axios
      .post(
        postURL,
        JSON.stringify(
          signoffPayLoad(signoffOption, comment, oqeListPayloadArray)
        ),
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      )
      .then(
        response => {
          console.log(response);
          if (response.data.status.toUpperCase() == "SUCCESS") {
            notify(response.data.responseMsg, SUCCESS);
            openCloseSignDrawer();
            handleSubmit(xref);
          } else {
            setDisableButton(false)
            notify(response.data.responseMsg, ERROR);
          }
        },
        error => {
          console.log(error);
          setDisableButton(false)
          notify(error.toString(), ERROR);
        }
      );
  };

  //Gets the proper Textfield based on sign or partial radio selection.
  //Comments are required for Partial Signs but not for Full Signs.
  const getProperComments = (value, oqeData) => {
    //value passed in is Sign, Partial or Kick

    //CGOLM-2058 - Mobile ERS - Comment vs. Comments Odd Behavior
    // const commentsOQEs = oqeData && oqeData.filter(oqe => (oqe.labelName === "Comments"))

    if ((value !== "Partial")) {
      // console.log(`CGOLDM-2058 - Sign/Kick when there is no comments oqes from dxc service.  Do not show comments oqe field.`)
      return;
    }

    let requiredProp = null;

    value === "Partial" ? (requiredProp = true) : null;

    return (
      <div>
        <TextField
          multiline={true}
          rows={2}
          InputLabelProps={{
            classes: {
              root: classes.cssLabel,
              focused: classes.cssFocused,
            },
          }}
          InputProps={{
            classes: {
              root: classes.cssOutlinedInput,
              focused: classes.cssFocused,
              notchedOutline: classes.notchedOutline,
            }
          }}
          //className={classes.commentField}
          required={requiredProp}
          inputProps={{ style: { textTransform: "uppercase" }, maxLength: 50 }}
          margin="dense"
          id="comment"
          label="Comment"
          fullWidth
          variant="outlined"
        />
        <Divider style={{ marginTop: '10px', marginBottom: '10px' }} />
      </div>
    );
  };

  return (
    <div className={classes.root}>
      {correctionFactor === "T" ? (
        <Dialog
          open={correctionFactorOpen}
          //onClose={handleClose}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Select a correction factor
          </DialogTitle>
          <DialogContent className={classes.root}>
            <MuiThemeProvider theme={theme}>
              <FormControl variant="outlined" className={classes.formControl}>
                <InputLabel>{"Correction Factor"}</InputLabel>
                <Select
                  labelWidth={100}
                  //key={index}
                  //labelId={props.data.labelName}
                  //id={props.data.labelName}
                  name={"Correction Factor"}
                  defaultValue=""
                  //value={props.data.value ? props.data.value : ""}
                  onChange={handleChangeCorrectionFactor}
                >
                  <MenuItem value="1">
                    N/A
            </MenuItem>
                  <MenuItem value=".62">
                    .62
            </MenuItem>
                  <MenuItem value=".65">
                    .65
            </MenuItem>
                </Select>
              </FormControl>
            </MuiThemeProvider>

            <Button
              onClick={handleCloseCorrectionFactor}
              classes={{ root: disableCFconfirm ? classes.buttonColorDisabled : classes.buttonColor }}
              disabled={disableCFconfirm}
            >
              Confirm
        </Button>

            <Button
              onClick={openCloseSignDrawer}
              classes={{ root: classes.buttonColor }}
            >
              Exit
        </Button>
          </DialogContent>
          <DialogActions>

          </DialogActions>
        </Dialog>

      )
        : null}

      <AppBar className={classes.appBar}>
        <Toolbar>
          {/* <Typography variant="h6" className={classes.title}>
            Sign Record
          </Typography> */}

          {nextJobTrimmed === "COMPL" ? null : (
            <Button className={classes.signButton} onClick={executeSign} disabled={disableButton}>
              <EditOutlinedIcon /> EXECUTE SIGN
            </Button>
          )}

          <Tooltip title="Hide">
            <IconButton edge="end" onClick={openCloseSignDrawer}>
              <ChevronRightIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container>
        {nextJobTrimmed === "COMPL" ? null : (
          <RadioGroup
            aria-label="signoption"
            name="signoption"
            row={true}
            value={value}
            onChange={handleChange}
          >
            <FormControlLabel
              value="Sign"
              // I still use color="primary" here even though we are overriding the colors
              // I could not find a way to override the hover shadow, and without setting primary
              // here, it seems to default to secondary, because the hover shadow was pink
              control={<Radio color="primary" classes={{
                root: classes.cssOutlinedInputRadio,
                checked: classes.cssCheckedRadio,
              }} />}
              label="Sign"
            />
            <FormControlLabel
              value="Partial"
              control={<Radio color="primary" classes={{
                root: classes.cssOutlinedInputRadio,
                checked: classes.cssCheckedRadio,
              }} />}
              label="Partial"
            />
            <FormControlLabel
              value="Kick"
              control={<Radio color="primary" classes={{
                root: classes.cssOutlinedInputRadio,
                checked: classes.cssCheckedRadio,
              }} />}
              label="Kick"
            />
          </RadioGroup>
        )}
        {nextJobTrimmed === "COMPL" ? (
          <Typography variant="h6" className={classes.title}>
            This XREF is complete.
          </Typography>
        ) : (
            getProperComments(value, oqeData)
          )}

        {getOQESignForm(value, oqeData)}
      </Container>
      {openConfirmSign ? (<ConfirmSignPopUp processType={"Structural"} userInfo={userInfo} openConfirmSign={openConfirmSign} setOpenConfirmSign={setOpenConfirmSign} setDisableButton={setDisableButton} createSignoffPayload={createSignoffPayload} oqeListPL={oqeListPL} />) : null}
    </div>
  );
}
