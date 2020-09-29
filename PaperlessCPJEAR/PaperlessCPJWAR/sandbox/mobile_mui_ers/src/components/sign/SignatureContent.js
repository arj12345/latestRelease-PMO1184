import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { fade, makeStyles } from "@material-ui/core/styles";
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
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import Divider from '@material-ui/core/Divider';
// import CorrectionFactorTextField from '../customShared/CorrectionFactorTextField';
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";


const theme = createMuiTheme({});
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
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    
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
      backgroundColor: fade("#103859", 0.8)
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
    '&$cssFocused': {color: '#3498db !important'}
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

}));

export default function SignatureContent({
  xref,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  correctionFacto
}) {
  const classes = useStyles();
  const [open, setOpen] = React.useState(true);
  const [value, setValue] = React.useState("Sign");
  //const [correctionFactor, setCorrectionFactor] = React.useState("F");
  //const [correctionFactorValue, setCorrectionFactorValue] = React.useState(1)
  const [correctionFactorOpen, setCorrectionFactorOpen] = React.useState(true)
  const nextJobTrimmed = nextJob ? nextJob.trim() : null;
  //const [dropDownValue, setdropDownValue] = React.useState("");
  const [dynamicObjectsArray, setDynamicObjectsArray] = React.useState([]);
  const [disableCFconfirm, setDisableCfconfirm] = React.useState(true);
  const correctionFactor = "T";
  // HAVE CORRECTION FACTOR SET TO T, HAVE CORRECTION FACTOR POPUP CONFIRM DOING ROUNDING OF ALL NUMBERS.. ETC 9/18
  const [rounding, setRounding] = React.useState("F")
  // const handleDropDownChange = event => {
  //   setdropDownValueArray(event.target.value);
  // };
  
  const roundNonCFValues = () =>{
    console.log("ROUNDING")
    let i;
    for(i = 0; i<oqeData.length; i++){
      if(oqeData[i] && oqeData[i].roundValue==="T"){
        let field = document.getElementById(oqeData[i].labelName)
        field.value = Math.round(field.value)
      }
    }
  }

  const roundValue = (value) => {
    return Math.round(value);
  }

  const checkOnLengthAndRounding = (oqe) =>{
    if(oqe.roundValue==="T"){
      return Math.round(oqe.value)
    }
    else if(oqe.type === "NUMBER"){
      const precision = oqe.precision;

      let length

      let num = Number(oqe.value)
      
      // let formatted = num.toFixed(precision)

      // return String(formatted)
      let factor =  Math.pow(10, precision);

      const rounded = Math.round(num * factor) / factor; 

      if(rounded % 1 == 0){//whole number
        length = oqe.length
      }
      else{//decimal number
        length = parseInt(oqe.length) + 1 //add 1 to account for decimal
      }

      if(String(rounded).length>length){
        return "";
      }

      return Number(rounded)
    }
    else if(oqe.type === "STRING" && (oqe.value.length > oqe.length)){
      let precision

      const length = parseInt(oqe.length)

      let valueSplit = oqe.value.toString().split(".")

      console.log(valueSplit)

      if(valueSplit.length>1){ //if the number has a decimal point with digits after it (and therefore we can format it to fit)
        const beforeDec = String(valueSplit[0])
        console.log(beforeDec)
        precision = Number((length)-(beforeDec.length)- 1)// subtract 1 here to account for the decimal
      }
      else{ //this was a whole number that was too long for the field, leave blank to allow for user input
        return "";
      }

      let num = Number(oqe.value)

      //let formatted =  num.toPrecision(length)

      //return String(formatted)

      let factor =  Math.pow(10, precision);

      const rounded = Math.round(num * factor) / factor; 
      
      if(String(rounded).length>length){
        return "";
      }

      return String(rounded)
    }
    else{
      return oqe.value;
    }
  }

  // public static double round(double original, double numberOfDecimalPlaces){
	// 	double factor =  Math.pow(10, numberOfDecimalPlaces);
	// 	return Math.round(original * factor) / factor; 
	// }


  const roundCFValues = () =>{
    console.log("ROUNDING")
    let i;
    for(i = 0; i<oqeData.length; i++){
      if(oqeData[i] && oqeData[i].correctionFactor==="T"){
        let field = document.getElementById(oqeData[i].labelName)
        console.log(field.value)
        field.value = checkOnLengthAndRounding(field.value) //NEED TO FIGURE OUT WHY THIS IS PUTTING UNDEFINED INTO THE UI
      }
    }
  }

  const handleChangeCorrectionFactor = event => {
    let i;
    for(i = 0; i<oqeData.length; i++){
      if(oqeData[i] && oqeData[i].correctionFactor==="T"){
        let field = document.getElementById(oqeData[i].labelName)
        field.value = field.defaultValue*event.target.value
        //oqeData[i].value = field.defaultValue*event.target.value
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
    console.log(dynamicObjectsArrayCopy)
    //console.log(dropDownValueArray)
  };

  const handleChange = event => {
    setValue(event.target.value);
    // if(document.getElementById("NDT Used01")){
    //   console.log(dynamicObjectsArray["NDT Used01"])
    //   }
  };

  const getOQESignForm = oqeData => {
    if (oqeData) {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {oqeData.map((oqe, index) => (
                <Grid key={index} item xs={12}>
                  {oqeFieldMap(oqe, index)}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </>
      );
    }
  };

  const radioButtonMap = (data, index) => {
    if(data.oqeOption){
      return(
      <FormControlLabel
        key={index}
        value={data.oqeOption}
        control={<Radio color="primary" classes={{
              root: classes.cssOutlinedInputRadio,
              checked: classes.cssCheckedRadio,
              }}/>}
        label={data.oqeOption}
      />
      )
    }
  }

  const dropDownMap = (data, index) => {
    if(data.oqeOption){
      return(
        <MenuItem key={index} value={data.oqeOption}>{data.oqeOption}</MenuItem>
      )
    }

  }

  const oqeFieldMap = (data, index) => {
    //console.log(data)
    if (data.required === "F") {
      if((data.dropDown !=null && data.dropDown != undefined) && data.dropDown.length>0){
        return(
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
      else if((data.radioButton !=null && data.radioButton != undefined) && data.radioButton.length>0){
        return(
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
              }}/>}
          label="None"
          />
          {data.radioButton.map((data, index) => (
            radioButtonMap(data, index)
          ))}
          </RadioGroup>
          </div>
        )
      }
      else{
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
          inputProps={{ maxLength: data.length }}
          margin="dense"
          id={data.labelName}
          label={data.labelName}
          defaultValue={data.value ? data.value : ""}
          fullWidth
          variant="outlined"
          disabled={data.readOnly==='Y' ? true : false}
        />
      );
    }
    } else if (data.required === "T") {
      if((data.dropDown !=null && data.dropDown != undefined) && data.dropDown.length>0){
        return(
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
      else if((data.radioButton !=null && data.radioButton != undefined) && data.radioButton.length>0){
        return(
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
      // else if(data.correctionFactor !=null && data.correctionFactor==="T"){
      //   return(
      //   <TextField
      //     required
      //     InputLabelProps={{
      //       classes: {
      //         root: classes.cssLabel,
      //         focused: classes.cssFocused,
      //       },
      //     }}
      //     InputProps={{
      //       classes: {
      //         root: classes.cssOutlinedInput,
      //         focused: classes.cssFocused,
      //         notchedOutline: classes.notchedOutline,
      //       }
      //     }}
      //     key={index}
      //     inputProps={{ maxLength: data.length }}
      //     margin="dense"
      //     id={data.labelName}
      //     label={data.labelName}
      //     defaultValue={data.value ? data.value : ""}
      //     //value={data.value*correctionFactorValue}
      //     fullWidth
      //     variant="outlined"
      //     disabled={data.readOnly==='Y' ? true : false}
      //   />
      //   );
      // }
      else{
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
          inputProps={{ maxLength: (data.type === "NUMBER" ? (parseInt(data.length) + 1) : data.length) }}
          //maxLength={data.type === "NUMBER" ? data.length + 1 : data.length}
          margin="dense"
          id={data.labelName}
          label={data.labelName}
          defaultValue={data.value ? data.correctionFactor === "F" ? checkOnLengthAndRounding(data) : data.value : ""}
          fullWidth
          variant="outlined"
          disabled={data.readOnly==='Y' ? true : false}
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
    let value = "";

    if(((data.radioButton !=null && data.radioButton != undefined) && data.radioButton.length>0) || ((data.dropDown !=null && data.dropDown != undefined) && data.dropDown.length>0)){
      if(dynamicObjectsArray[data.labelName]){
        value = dynamicObjectsArray[data.labelName];
      }
    }
    else{
      value = document.getElementById(data.labelName).value;
    }
    const length = data.length;
    const sequence = data.sequence;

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
    if (oqeData) {
      const oqeList = oqeData.map(oqeData => createOQEList(oqeData));
      const oqeListPL = oqeListPayload(oqeList);

      createSignoffPayload(oqeListPL);
    } else {
      createSignoffPayload(null);
    }
  };

  //Web Service call to attempt to sign using given payload
  const createSignoffPayload = oqeListPayloadArray => {
    const postURL = EBDT_BASE + "/rest/ersso/signature/signoff/" + xref;

    const signoffOption = value;
    const comment = document.getElementById("comment").value;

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
            handleSubmit(xref);
          } else {
            notify(response.data.responseMsg, ERROR);
          }
        },
        error => {
          console.log(error);
          notify(error.toString(), ERROR);
        }
      );
  };

  //Gets the proper Textfield based on sign or partial radio selection.
  //Comments are required for Partial Signs but not for Full Signs.
  const getProperComments = value => {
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
        inputProps={{ maxLength: 50 }}
        margin="dense"
        id="comment"
        label="Comment"
        fullWidth
        variant="outlined"
      />
      <Divider style={{marginTop: '10px', marginBottom: '10px'}}/>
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
              classes={{ root: classes.buttonColor }}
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
            <Button className={classes.signButton} onClick={executeSign}>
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
              }}/>}
              label="Partial"
            />
          </RadioGroup>
        )}
        {nextJobTrimmed === "COMPL" ? (
          <Typography variant="h6" className={classes.title}>
            This XREF is complete.
          </Typography>
        ) : (
          getProperComments(value)
        )}

        {getOQESignForm(oqeData)}
      </Container>
    </div>
  );
}
