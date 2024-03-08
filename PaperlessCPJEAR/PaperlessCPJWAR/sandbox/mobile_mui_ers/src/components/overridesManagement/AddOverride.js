import React, { useState } from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Fab from "@material-ui/core/Fab";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL, P1 } from "../../Constants";
import { CircularProgress } from "@material-ui/core/";
import axios from "axios";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import { makeStyles } from "@material-ui/core/styles";
import AddIcon from '@material-ui/icons/Add';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Tooltip from "@material-ui/core/Tooltip";

const useStyles = makeStyles(theme => ({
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
  buttonColor: {
    color: '#3498db !important'
  },
  addOverrideButton: {

    position: "fixed",
    bottom: theme.spacing(2),
    right: theme.spacing(3),
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad"
    }
  },
  errorText: {
    color: "red"
  },

}));

const AddOverride = ({xref, xrefSequence, processType, userInfo, handleSubmit, routings, setOverridesRows, getOverrides}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [routingType, setRoutingType] = useState("")
  const [overrideType, setOverrideType] = useState("")
  const [overrideErrors, setOverrideErrors] = useState([])//React.useRef([])

  
  const removeErrors = () => {
    while (overrideErrors.length > 0) {
      overrideErrors.pop();
    }
}


  const handleClickOpen = () => {
    removeErrors()
    //setOverrideErrors([])
    setRoutingType("")
    setOverrideType("")
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const changeRoutingType = (event) => {
    setRoutingType(event.target.value)
  }
  
  const changeOverrideType = (event) => {
    setOverrideType(event.target.value)
  }

  const handleAddOverride = () => {
    removeErrors()
    //setOverrideErrors([])

    let badge = document.getElementById("OVERRIDE_BADGE").value.toUpperCase()
    let overrideComment = document.getElementById("OVERRIDE_COMMENT").value.toUpperCase()

    // error checking here
    if(!(routingType && overrideType && badge && overrideComment)){
       // overrideErrors.current.push("All fields must be filled in to add an override.")
      setOverrideErrors([...overrideErrors, "All fields must be filled in to add an override."])
    }
    else if(routingType === "CUT CHIT" && overrideType !== "SUPER INTENDENT"){
      //overrideErrors.current.push("For CUT CHIT, the SUPER INTENDENT override is the only valid option.")
      setOverrideErrors([...overrideErrors, "For CUT CHIT, the SUPER INTENDENT override is the only valid option."])
    }
    else if(routingType !== "CUT CHIT" && overrideType === "SUPER INTENDENT"){
      //overrideErrors.current.push("For the SUPER INTENDENT override, CUT CHIT is the only valid routing type option.")
      setOverrideErrors([...overrideErrors, "For the SUPER INTENDENT override, CUT CHIT is the only valid routing type option."])
    }
    else if(routingType !== "FIT" && (overrideType === "MIC PART 1" || overrideType === "MIC PART 2")){
     // overrideErrors.current.push("For the MIC override, FIT is the only valid routing type option.")
      setOverrideErrors([...overrideErrors, "For the MIC override, FIT is the only valid routing type option."])
    }
    else{

        const bodyPayloadOverride = {
            id: {
              xrefId: xref,
              xrefSeq: xrefSequence,
              routingType: routingType,
              processType: processType,
              badge: badge,
              validationType: overrideType,
              counter: 0
            },
            active: "Y",
            enabledBadge: userInfo.badge,
            enabledUsername: userInfo.surname,
            enabledTime: null,
            overrideComment: overrideComment,
            disabledUsername: null,
            disabledBadge: null,
            disabledTime: null
          }
      
          insertOverrideService(bodyPayloadOverride)
    }

  }

  

  const insertOverrideService = (payload) => {
    const axios = require("axios");

    const url = MOBILE_ERS_BASE + "/insertOverride";

    return axios
      .post(url, payload, CREDS_LOCAL)
      .then(res => {
        if (res.data.success) {
          
          handleClose()
          notify(res.data.message, SUCCESS);
          setOverridesRows([])
          getOverrides()

        }
      },
      error => {
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
        }
        else {
          notify(error.toString(), ERROR);
        }
      });
  };

  //Override types. Name is what's displayed in the UI. Value must match
  //value appended to OVERRIDE in the corresponding permission ACTION value.
  //E.g. the Cornerstone override permission's ACTION value is OVERRIDE_CORNERSTONE, 
  //so the Cornerstone Override must have value: "CORNERSTONE"

  //Universal override types.
  let overrideTypes = [
    {
      name: "CORNERSTONE",
      value: "CORNERSTONE"
    },
    {
      name: "EDITORIAL",
      value: "EDITORIAL"
    }
  ];

  //P1-specific override types
  if(processType === P1){

    //For CGOLDM-2100 - New RT Kick Validation Override Needed If Welding Eng Required
    overrideTypes.push(
      {
        name: "WELDING ENGINEERING",
        value: "WELDING ENGINEERING"
      }
    );

    // If a user selects "Other" for a cut chit reason, this override is required for them to execute the cut chit
    overrideTypes.push(
      {
        name: "SUPER INTENDENT",
        value: "SUPER INTENDENT"
      }
    );

    overrideTypes.push(
      {
        name: "MIC PART 1",
        value: "MIC PART 1"
      }
    );

    overrideTypes.push(
      {
        name: "MIC PART 2",
        value: "MIC PART 2"
      }
    );
    
    //Added for CGOLDM-2112. Required to allow a non-standard NDT Procedure
    //to be used for any route step that has an NDT Procedure OQE
    //Disabled for CGOLDM-2183. Customer has stated that this feature
    //is no longer required.
    // overrideTypes.push(
    //   {
    //     name: "SUPERVISOR",
    //     value: "SUPERVISOR"
    //   }
    // );
  }

  return (
    <>
        <Tooltip title="Add Override" placement="left">
        <Fab className={classes.addOverrideButton}>
            <AddIcon onClick={handleClickOpen}/>
        </Fab>
        </Tooltip>

        
        <Dialog
        open={open}
        onClose={handleClose}
        
        >
        <DialogTitle>Add Override</DialogTitle>
        <DialogContent>
        {overrideErrors.length > 0 ? (

          overrideErrors.map((error) => {
            return (
              <DialogContentText className={classes.errorText}>{error}</DialogContentText>
            );
          })
          
        )
        :
            null
        }
        <FormControl variant="outlined" fullWidth>
        <InputLabel>Routing Type</InputLabel>
        <Select
            id="routingType"
            value={routingType}
            label="Routing Type"
            onChange={changeRoutingType}
            
        >
          {processType === P1 ? 
          <MenuItem value={"CUT CHIT"}>CUT CHIT</MenuItem> 
          :
          null
          }
          
            {routings.map((routing, index) => {
                return (
                <MenuItem key={index} value={routing}>{routing}</MenuItem>
                );
            })}
            
        </Select>
        
        </FormControl>

        <FormControl variant="outlined" margin="normal" fullWidth>
        <InputLabel>Override Type</InputLabel>
        <Select
            id="overrideType"
            value={overrideType}
            label="Override Type"
            onChange={changeOverrideType}
        >
            {overrideTypes.map((overrideType) => {
                return (
                  <MenuItem value={overrideType.value}>{overrideType.name}</MenuItem>
                );
            })}
        </Select>
        </FormControl>
        
            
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
            variant="outlined"
            margin="dense"
            id="OVERRIDE_BADGE"
            label="Enter badge for override"
            fullWidth
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 20 }}
            />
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
            variant="outlined"
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 255 }}
            margin="dense"
            id="OVERRIDE_COMMENT"
            label="Enter override comment"
            fullWidth
            />
        
        <DialogActions>
        <Button onClick={handleClose}  classes={{ root: classes.buttonColor }}>
            Cancel
        </Button>
        <CustomButton text="Submit" onClick={handleAddOverride}/>
        </DialogActions>
        </DialogContent>
        </Dialog>
        
    </>
  );
};

export default AddOverride;
