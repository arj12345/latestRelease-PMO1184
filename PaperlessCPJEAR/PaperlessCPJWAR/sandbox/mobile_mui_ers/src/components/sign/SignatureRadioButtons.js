import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import React from "react";
import DetailedOQEInformation from "./DetailedOQEInformation";

export default function SignatureRadioButtons({
  radioButtons,
  id,
  title,
  required,
  oqeDetails,
  oqeRequired,
  oqeMaxSize,
  previousOQEValue,
  processType,
  parentOQEsValues,
  setParentOQEsValues,
  parentOQEs,
  disableComponent
}) {
  //Initial show/hide state for this OQE.  Default should always be to hide.  However if this is part of 
  //  Admin Update then we could already have a previousOQE value in which case we would want to show this value.
  //  Previous OQE value can be empty string which we will check for.
  const radioSelectionInitialState = (previousOQEValue && previousOQEValue.trim().length > 0) ? previousOQEValue : "NO";

  const [radioSelectionValue, setRadioSelectionValue] = React.useState(radioSelectionInitialState);

  const updatedTitle = (required === "Y") ? title + " *" : title;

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

  //Special case where the condition for transition to GRADE A and BUDDY CHECK should not be changed for a Pending Corrective Signature.
  const disableSpecialConditions = (previousOQEValue && checkForSpecialConditions()) ? "disabled" : null;

  const handleChange = event => {

    const { name, value } = event.target;
    // alert(`Name ${name} Value: ${value}`);

    setRadioSelectionValue(value);

    if(parentOQEs){
      if(parentOQEs.current.size>0){
        const keys = parentOQEs.current.keys()
        let i
        for(i of keys){
          if(i === id){ //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
            setParentOQEsValues(new Map(parentOQEsValues.set(id, value)))
          }
        }
      }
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
