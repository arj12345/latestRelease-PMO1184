import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import React from "react";
import DetailedOQEInformation from "./DetailedOQEInformation";
import {P1} from "../../Constants"

export default function SignatureRadioButtons({
  radioButtons,
  id,
  title,
  oqeDetails,
  oqeRequired,
  oqeMaxSize,
  previousOQEValue,
  processType,
  parentOQEsValues,
  setParentOQEsValues,
  parentOQEsWithJSON,
  disableComponent,
  defaultValues,
  setDefaultValues,
  parentOQEsDefaults,
  setParentOQEsDefaults,
  collectionCount,
  originalID,
  lastEventTriggered,
  lastOQETriggered,
  setRtKickCorrectedOqeValues,
  setDisableCollections,
  additionalRequirements,
}) {
  
  if(!defaultValues){
    defaultValues = new Map()
  }
  
  //defaultValues ? defaultValues : new Map()

  //Initial show/hide state for this OQE.  Default should always be to hide.  However if this is part of 
  //  Admin Update then we could already have a previousOQE value in which case we would want to show this value.
  //  Previous OQE value can be empty string which we will check for.
  const radioSelectionInitialState = (previousOQEValue && previousOQEValue.trim().length > 0) ? previousOQEValue : "NO";

  const additionalReqsObj = (additionalRequirements) && JSON.parse(additionalRequirements);

  const [radioSelectionValue, setRadioSelectionValue] = React.useState(radioSelectionInitialState);

  React.useEffect(() => {
    if(defaultValues.has(id)){
      setRadioSelectionValue(defaultValues.get(id))

      const map = new Map(defaultValues)
      map.delete(id)
      setDefaultValues(new Map(map))

    }
  }, [defaultValues.size]);

  const updatedTitle = (oqeRequired === "Y") ? title + " *" : title;

  const checkForSpecialConditions = () =>{
    if(processType === "P2"){
      if(id==="GRADE_A" || id==="BUDDY_CHECK_REQUIRED"){
        return true
      }
    }
    else if(processType === "POLY"){
      if(id==="LAST_LAYER"){
        return true
      }
    }
    else{
      return false
    }
  }

  const getChildOQE = () => {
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

  //Special case where the condition for transition to GRADE A and BUDDY CHECK should not be changed for a Pending Corrective Signature.
  const disableSpecialConditions = (previousOQEValue && checkForSpecialConditions()) ? true : null;

  const handleChange = event => {

    const { name, value } = event.target;
    // alert(`Name ${name} Value: ${value}`);

    if(processType === P1 && name === "SHOT_QUAL_SAT"){
      if(value === "YES"){
        console.log("Activating RT Viewer Stations");
        setDisableCollections(false);
      }
      else{
        console.log("Deactivati RT Viewer Stations");
        setDisableCollections(true);
      }
    }

    if(lastEventTriggered){
      lastEventTriggered.current = name && {"collectionCount" : collectionCount, "eventObject" : event.target};
    }

    if (lastOQETriggered) {
      const childOQEs = getChildOQE();

      lastOQETriggered.current = {
        id: id,
        displayType: "BOOLEAN",
        selection: value,
        children: childOQEs,
      };
    }

    setRadioSelectionValue(value);

    if(parentOQEsWithJSON){
      if(parentOQEsWithJSON.current.size>0){
        const keys = parentOQEsWithJSON.current.keys()
        let i
        for(i of keys){
          if(i === id || i === originalID){ //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
            setParentOQEsValues(new Map(parentOQEsValues.set(id, value)))
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)))
          }
        }
      }
    }

    // We need to do hide/showing based on values for rt kick corrected radio buttons, set those values here
    if(id === "BLEND_REQUIRED" || id === "BASE_MAT_INDICATION_NOT_FOUND"){
      setRtKickCorrectedOqeValues(new Map(parentOQEsValues.set(id, value)))
    }
  };

  

  return (
    <>
      {updatedTitle}
      <RadioGroup
        aria-label={id}
        name={id}
        id={id}
        label={title}
        row={true}
        defaultValue="NO"
        value={radioSelectionValue}
        onChange={handleChange}
      >

        {radioButtons.map((radioButton, index) => (
          <FormControlLabel
            key={index}
            id={id}
            disabled={disableSpecialConditions || disableComponent}
            control={<Radio color="primary" />}
            value={radioButton}
            label={radioButton}
          />
        ))}
        <DetailedOQEInformation oqeID={id} oqeDetails={oqeDetails} oqeRequired={oqeRequired} />
      </RadioGroup>
    </>
  );
}
