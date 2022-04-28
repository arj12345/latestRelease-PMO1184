import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import { Typography } from '@material-ui/core';
import React from "react";
import DetailedOQEInformation from "./DetailedOQEInformation";
import SmartMenuListSelection from "./SmartMenuListSelection";
import { P2_FIT_SHIP_WELD_OQE, P2_FIT_SHOP_WELD_OQE, P2_FIT_FRAME_COMP_LVL_CLOCK_OQE } from "../../Constants";

const useStyles = makeStyles(theme => ({
  root: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center"
    // width: 400
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1
  },
  iconButton: {
    padding: 10
  },
  divider: {
    height: 28,
    margin: 4
  }
}));

const checkForDefaults = (id) => {
  if (id === "5X_VT_PERF_MEMBER1" || id === "5X_VT_PERF_MEMBER2" || id === "NEW_MATERIAL_MEMBER1" || id === "NEW_MATERIAL_MEMBER2") {
    return "NA"
  }
  else {
    return ""
  }
}

function checkForFitLocation(leadTrade) {
  let check = false
  if (leadTrade) {
    const firstChar = leadTrade.charAt(0)
    for (let i = 1; i < 10; i++) {
      if (i.toString() === firstChar) {
        check = true
        break
      }
    }
  }
  return check
}

export default function SignDropDownInput({
  requiredTextFieldRed,
  id,
  title,
  dropdownList,
  oqeDetails,
  oqeRequired,
  oqeMaxSize,
  disableTextField,
  previousOQEValue,
  setCheckForKickReasonOther,
  setHideSpecialOQECases,
  infoCPJDetails,
  parentOQEsValues,
  setParentOQEsValues,
  parentOQEsWithJSON,
  disableComponent,
  defaultValues,
  setDefaultValues,
  parentOQEsDefaults,
  setParentOQEsDefaults,
  additionalRequirements,
  oqesRequiringComment,
  setOqesRequiringComment
}) {

  if (!defaultValues) {
    defaultValues = new Map()
  }

  //defaultValues ? defaultValues : new Map()

  const classes = useStyles();

  const textFieldRows = (id.startsWith("KICKREASON") ? 4 : 1);  //Set Textfields for Kicks to be 4 rows.  Default to 1 row for all others.oqeMaxSize

  const maxCharacters = oqeMaxSize ? oqeMaxSize : 0;  //Default to 0, DB value for maxLength must be set!

  const [fieldValue, setFieldValue] = React.useState(previousOQEValue ? previousOQEValue : checkForDefaults(id)); //Default value

  const updatedTitle = (oqeRequired === "Y") ? title + " *" : title;

  let modifiableDropDownList = JSON.parse(JSON.stringify(dropdownList))

  //Below anchor open values used to pass to SmartMenuListSelection in order to open Dropdown list when user clicks anywhwere on TextField area.
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  // if(defaultValue){
  //   setFieldValue(defaultValue)
  // }

  // console.log(id)
  // console.log(fieldValue)
  //console.log(defaultValue)

  React.useEffect(() => {
    //Check previousOQEValue for special case SHIP JOINT, if so show the FRAME OQE
    previousOQEValue === P2_FIT_SHIP_WELD_OQE && setHideSpecialOQECases([""])

  }, []);

  React.useEffect(() => {
    if (defaultValues.has(id)) {
      setFieldValue(defaultValues.get(id))

      const map = new Map(defaultValues)
      map.delete(id)
      setDefaultValues(new Map(map))

    }
  }, [defaultValues.size]);

  const openSmartMenuListItems = () => {
    setAnchorEl(document.getElementById(id))
  }

  const handleChange = event => {
    const { value } = event.target;
    // console.log(` Selected Option is: ${value}`);
    setFieldValue(value);

  };

  if (id === "LOCATION") {
    const ebLocation = checkForFitLocation(infoCPJDetails.leadTrade)
    if (ebLocation) {

      modifiableDropDownList = modifiableDropDownList.replace(",NNS", "")
    }

  }

  const setTextfieldValue = selectedValueFromList => {
    // console.log(selectedValueFromList)

    //Set the actual value for this OQE
    setFieldValue(selectedValueFromList)

    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys()
        let i
        for (i of keys) {
          if (i === id) { //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
            setParentOQEsValues(new Map(parentOQEsValues.set(id, selectedValueFromList)))
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, selectedValueFromList)))
          }
        }
      }
    }


    //Should be made more flexible if more special scenarios comes up in the future.  For now we will hard code for the one know case on
    // P2 FIT routing for SHI WELD or SHOP WELD dropdown selection
    if (selectedValueFromList === P2_FIT_SHIP_WELD_OQE) {
      setHideSpecialOQECases([""])  //If the user selects SHIP JOINT then we show as required Frame, Comp, Deck Level, Clock Location
    } else if (selectedValueFromList === P2_FIT_SHOP_WELD_OQE) {
      setHideSpecialOQECases([P2_FIT_FRAME_COMP_LVL_CLOCK_OQE])
    }

    /*if (id === "NDT_PROCEDURE") {
      if (selectedValueFromList === "OTHER") {
        selectionRequiresComment(true)
      }
      else {
        selectionRequiresComment(false)
      }
    }*/

    /*else if (id === "INSP_OF_SHIM") {
      if (selectedValueFromList === "YES") {
        selectionRequiresComment(true)
      }
    }*/
    debugger
    if (additionalRequirements) {
      const jsonAdditonalRequirements = JSON.parse(additionalRequirements)
      let doesSelectionRequireComment = false
      let requiredCommentSelectionString = ""
      if (jsonAdditonalRequirements.selectionRequiresComment) {
        doesSelectionRequireComment = jsonAdditonalRequirements.selectionRequiresComment
        if (doesSelectionRequireComment && jsonAdditonalRequirements.requiredCommentSelectionString) {
          requiredCommentSelectionString = jsonAdditonalRequirements.requiredCommentSelectionString
        }
      }

      // console.log("REQUIRED COMMENT SELECTION STRING IS " + requiredCommentSelectionString)
      // console.log("SELECTION REQUIRED IS " + doesSelectionRequireComment)
      // console.log("SELECTED VALUE FROM LIST IS " + selectedValueFromList)

      // debugger
      let selectionCheck = false
      if (doesSelectionRequireComment && selectedValueFromList && selectedValueFromList.trim() === requiredCommentSelectionString) {
        selectionCheck = true
      }

      // A selection was made that requires a comment, add this oqe name to the oqesRequiringComment array
      if(selectionCheck){
        const oqesRequiringCommentCopy = [ ...oqesRequiringComment,  id];

        setOqesRequiringComment(oqesRequiringCommentCopy);
      }
      else{
        const oqesRequiringCommentCopy = [ ...oqesRequiringComment];

        let indexToRemove = -1

        // get the index of the oqe we want to remove from the comments required array
        indexToRemove = oqesRequiringCommentCopy.indexOf(id)
        
        if(indexToRemove != -1){

        oqesRequiringCommentCopy.splice(indexToRemove,1)
        }

        setOqesRequiringComment(oqesRequiringCommentCopy)
      }

      
    }



    //Set value in order for kick sign page to know to show/hide the Comments field for regular CPJ kicks.
    setCheckForKickReasonOther ? setCheckForKickReasonOther(`{"oqe": "${id}","reason": "${selectedValueFromList}"}`) : null;
  };

  return (
    <div>
      {updatedTitle.length < 30 ? (
        <Paper component="form" className={classes.root}>
          <TextField
            error={requiredTextFieldRed}
            disabled={disableTextField}
            variant="outlined"
            inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
            margin="dense"
            id={id}
            name={id}
            label={updatedTitle}
            fullWidth
            onChange={handleChange}
            onClick={disableComponent ? null : openSmartMenuListItems}  //Used to open up dropdown menu when user clicks anywhere in textfield
            value={fieldValue}
            multiline
            rows={textFieldRows}
          />
          <SmartMenuListSelection
            id={id}
            anchorEl={anchorEl}
            setAnchorEl={setAnchorEl}
            open={open}
            dropdownList={modifiableDropDownList}
            setTextfieldValue={setTextfieldValue}
            disableComponent={disableComponent}
          />
          <DetailedOQEInformation oqeID={id} oqeDetails={oqeDetails} oqeRequired={oqeRequired} oqeMaxSize={oqeMaxSize} />
        </Paper>
      ) :
        <div>
          {requiredTextFieldRed === true ? (
            <Typography
              color="error"
            >
              {updatedTitle}
            </Typography>
          ) :
            <Typography>
              {updatedTitle}
            </Typography>
          }
          <Paper component="form" className={classes.root}>
            <TextField
              error={requiredTextFieldRed}
              disabled={disableTextField}
              variant="outlined"
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
              margin="dense"
              id={id}
              name={id}
              //label=""
              fullWidth
              onChange={handleChange}
              onClick={disableComponent ? null : openSmartMenuListItems} //Used to open up dropdown menu when user clicks anywhere in textfield
              value={fieldValue}
              // defaultValue={previousOQEValue}
              multiline
              rows={textFieldRows}
            />
            <SmartMenuListSelection
              id={id}
              anchorEl={anchorEl}
              setAnchorEl={setAnchorEl}
              open={open}
              dropdownList={modifiableDropDownList}
              setTextfieldValue={setTextfieldValue}
              disableComponent={disableComponent}
            />
            <DetailedOQEInformation oqeID={id} oqeDetails={oqeDetails} oqeRequired={oqeRequired} oqeMaxSize={oqeMaxSize} />
          </Paper>
        </div>
      }
    </div>
  );
}
