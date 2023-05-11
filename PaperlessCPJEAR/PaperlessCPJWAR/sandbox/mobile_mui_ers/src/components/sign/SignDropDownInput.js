import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import { Typography } from '@material-ui/core';
import React from "react";
import DetailedOQEInformation from "./DetailedOQEInformation";
import SmartMenuListSelection from "./SmartMenuListSelection";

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

const COMMENT_REQ_TYPE_ENTRY = "ENTRY";
const COMMENT_REQ_TYPE_SELECT = "SELECT";

const CONDITION_TYPE_REPLACE = "REPLACE";
const CONDITION_TYPE_APPEND = "APPEND";
const CONDITION_TYPE_FILTER = "FILTER";

const LIST_ITEM_DELIMITER = ",";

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
  allowUserEntry,
  previousOQEValue,
  setCheckForKickReasonOther,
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
  setOqesRequiringComment,
  specialConditions,
  lastOQETriggered,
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

  const additionalReqsObj = (additionalRequirements) ? JSON.parse(additionalRequirements) : null;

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
    if (lastOQETriggered&&lastOQETriggered.current && defaultValues.has(id)) {
      lastOQETriggered.current.children.map((childOfLastOQEEvent) => {
        if (childOfLastOQEEvent === id) {
          // console.log(
          //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
          // );
          setFieldValue(defaultValues.get(id));

          handleCommentRequired(defaultValues.get(id));

          const map = new Map(defaultValues);
          map.delete(id);
          setDefaultValues(new Map(map));
        }
      });
    } else if (defaultValues.has(id)) {
      // console.log(
      //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
      // );

      setFieldValue(defaultValues.get(id));

      handleCommentRequired(defaultValues.get(id));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [defaultValues.size]);

  const openSmartMenuListItems = () => {
    setAnchorEl(document.getElementById(id))
  }

  const handleCommentRequired = (newVal) => {
    let commentRequired = false;

    if(newVal && additionalReqsObj && additionalReqsObj.commentReqs){
      let type = additionalReqsObj.commentReqs.type.trim();
      let selectedVal = newVal.trim();

      if(type === COMMENT_REQ_TYPE_ENTRY){
        //Comment required for any no-empty value other than the set list vals
        if(selectedVal){
          commentRequired = true;
          let listValues = modifiableDropDownList.split(LIST_ITEM_DELIMITER);

          for(let listVal of listValues){
            if(listVal.trim() == selectedVal){
              commentRequired = false;
              break;
            }
          }
        }
      }
      else if(type === COMMENT_REQ_TYPE_SELECT){
        //Comment required if configured list of vals contains selected val

        for(let value of additionalReqsObj.commentReqs.values){
          if(value.trim() == selectedVal){
            commentRequired = true;
            break;
          }
        }
      }
    }

    if(commentRequired){
      //Comment required. Add oqe to the oqesRequiringComment array if it's not already there
      if(oqesRequiringComment.indexOf(id) == -1){
        setOqesRequiringComment([...oqesRequiringComment, id]);
      }
    }
    else{
      //Comment not required. Remove oqe from the oqesRequiringComment array if it's already there
      let indexToRemove = oqesRequiringComment.indexOf(id);

      if(indexToRemove != -1){
        setOqesRequiringComment(oqesRequiringComment.filter((value, index) => {
            return index != indexToRemove;
        }));
      }
    }
  }

  const handleChange = event => {
    const { value } = event.target;

    let upperCaseValue = "" 

    if(value){
      upperCaseValue = value.toUpperCase();
    }

    console.log(` Selected Option is: ${upperCaseValue}`);

    setFieldValue(upperCaseValue);

    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys()
        let i
        for (i of keys) {
          if (i === id) { //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
            setParentOQEsValues(new Map(parentOQEsValues.set(id, upperCaseValue)))
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, upperCaseValue)))
          }
        }
      }
    }

    handleCommentRequired(value);
  };

  if (id === "LOCATION") {
    const ebLocation = checkForFitLocation(infoCPJDetails.leadTrade)
    if (ebLocation) {

      modifiableDropDownList = modifiableDropDownList.replace(",NNS", "")
    }

  }

  //Handle conditional modification of the list of options presented to the user
  if(additionalReqsObj && additionalReqsObj.conditions && additionalReqsObj.conditions.length > 0){

    //Functions containing the logic for whether or not a condition applies
    const conditionFunctions = {
      Test_Condition_Function_True: () => {
        return true;
      },

      Test_Condition_Function_False: () => {
        return false;
      },

      RootNDT_NDTType_Opto: () => {
        return specialConditions.opto();
      },

      All_NDTProcedure_HasNDTType: () => {
        return parentOQEsValues.has("NDT_TYPE");
      }
    }

    //Functions containing the logic for filtering the dropdown list values in filter cases
    //Input and output should both be an array of strings
    const filterFunctions = {
      Test_Filter_Function_1: (values) => {
        return ["A", "B", "C"];
      },

      Test_Filter_Function_2: (values) => {
        values.shift();
        values.pop();
        return values;
      },

      All_NDTProcedure_FilterByNDTType: (values) => {
        let filteredValues = [];
        let ndtType = parentOQEsValues.get("NDT_TYPE").trim();

        if(ndtType && additionalReqsObj && additionalReqsObj.listItemsAdditionalData){

          values.forEach(val => {
            val = val.trim();

            for(let itemData of additionalReqsObj.listItemsAdditionalData){
              if(val === itemData.name.trim()){
                if(ndtType === itemData.ndtType.trim()){
                  filteredValues.push(val);
                }

                break;
              }
            }
          });
        }

        return filteredValues;
      }
    }

    additionalReqsObj.conditions.forEach(condition => {
      try{
        if(!condition.condition) throw "no condition function specified";
        if(!condition.type) throw "no condition type specified";

        //This is the function that checks whether the condition is applicable to the OQE
        let conditionFunction = conditionFunctions[condition.condition];
        if(!conditionFunction) throw "no condition logic found";

        if(conditionFunction()){
          let conditionType = condition.type.toUpperCase();

          if(conditionType === CONDITION_TYPE_REPLACE){
            if(condition.values){
              modifiableDropDownList = condition.values.join(LIST_ITEM_DELIMITER).trim();
              console.log(title + " list values replaced");
            }
            else{
              throw "no values found for replace";
            }
          }

          else if(conditionType === CONDITION_TYPE_APPEND){
            if(condition.values){
              let origValues = modifiableDropDownList.trim();
              let appendValues = condition.values.join(LIST_ITEM_DELIMITER).trim();
              let addComma = (origValues.length > 0 && appendValues.length > 0);

              modifiableDropDownList = origValues + (addComma ? "," : "") + appendValues;

              console.log(title + " list values appended");
            }
            else{
              throw "no values found for append";
            }
          }

          else if(conditionType === CONDITION_TYPE_FILTER){
            if(!condition.filter) throw "no filter function specified";

            //This is the function that does the filtering of the default values list
            let filterFunction = filterFunctions[condition.filter];
            if(!filterFunction) throw "no filter logic found";

            //Turns CSV string of dropdown list values into an array, passes it to the filter
            //function, and converts returned array of filtered values back into a CSV string
            let inputValuesArray = modifiableDropDownList.split(LIST_ITEM_DELIMITER);
            let filteredValuesArray = filterFunction(inputValuesArray);
            let filteredValues = filteredValuesArray.join(LIST_ITEM_DELIMITER);

            //Note: We use different logic here to check if filteredValues
            //exists because we don't want it to fail for an empty string
            if(typeof filteredValues === "string"){
              modifiableDropDownList = filteredValues;
              console.log(title + " list values filtered");
            }
            else{
              throw "invalid result from filter";
            }
          }

          else{
            throw "unrecognized condition type";
          }
        }
      }
      catch(ex){
        console.error(title + " list value conditional update failed: " + ex);
      }
    });
  }

  const getChildOQE = () => {
    // console.log("RUnning Use EFFECT " + id );

    let childOQEs = [];

    const attGroups = additionalReqsObj && additionalReqsObj.attributeGroups;
    attGroups &&
      attGroups.map((ag) => {
        if (ag.childOQES) {
          ag.childOQES.map((childOQE) => {
            childOQEs.push(childOQE);
          });
        }
      });
    return childOQEs;
  };

  const setTextfieldValue = (selectedValueFromList) => {

    if (lastOQETriggered) {
      const childOQEs = getChildOQE();

      lastOQETriggered.current = {
        id: id,
        displayType: "DROPDOWN",
        selection: selectedValueFromList,
        children: childOQEs,
      };
    }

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

    handleCommentRequired(selectedValueFromList);

    //Set value in order for kick sign page to know to show/hide the Comments field for regular CPJ kicks.
    setCheckForKickReasonOther ? setCheckForKickReasonOther(`{"oqe": "${id}","reason": "${selectedValueFromList}"}`) : null;
  };

  return (
    <div>
      {updatedTitle.length < 30 ? (
        <Paper component="form" className={classes.root}>
          <TextField
            error={requiredTextFieldRed}
            disabled={disableComponent || !allowUserEntry}
            variant="outlined"
            inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
            margin="dense"
            id={id}
            name={id}
            label={updatedTitle}
            fullWidth
            onChange={handleChange}
            onClick={disableComponent ? null : allowUserEntry ? null : openSmartMenuListItems}  //Used to open up dropdown menu when user clicks anywhere in textfield, if allowUserEntry is false, allow user to click for drop down, if allowUserEntry is true (textfield enabled) dont allow user to click for dropdown
            value={fieldValue}
            multiline
            minRows={textFieldRows}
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
              disabled={disableComponent || !allowUserEntry}
              variant="outlined"
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: maxCharacters }}
              margin="dense"
              id={id}
              name={id}
              //label=""
              fullWidth
              onChange={handleChange}
              onClick={disableComponent ? null : allowUserEntry ? null : openSmartMenuListItems}  //Used to open up dropdown menu when user clicks anywhere in textfield, if allowUserEntry is false, allow user to click for drop down, if allowUserEntry is true (textfield enabled) dont allow user to click for dropdown
              value={fieldValue}
              // defaultValue={previousOQEValue}
              multiline
              minRows={textFieldRows}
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
