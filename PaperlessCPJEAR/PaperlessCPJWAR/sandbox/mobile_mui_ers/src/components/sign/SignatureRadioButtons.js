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
  dynamicObjectsArray,
  handleDynamicRadioSelections,
  oqeDetails,
  oqeRequired,
  oqeMaxSize,
  previousOQEValue,
}) {

  // Similar to componentDidMount and componentDidUpdate:
  // React.useEffect(() => {
  //   //handleDynamicRadioSelections(id, previousOQEValue);
  //   dynamicObjectsArray.current.push({id, previousOQEValue})
  // }, []);
  
  //Initial show/hide state for this OQE.  Default should always be to hide.  However if this is part of 
  //  Admin Update then we could already have a previousOQE value in which case we would want to show this value.
  //  Previous OQE value can be empty string which we will check for.
  const radioSelectionInitialState = (previousOQEValue && previousOQEValue.trim().length > 0) ? previousOQEValue : "No";

  const [radioSelectionValue, setRadioSelectionValue] = React.useState(radioSelectionInitialState);

  const updatedTitle = (required === "Y") ? title + " *" : title;

  // const [value1, setValue] = React.useState("No");

  const handleChange = event => {

    const { name, value} = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setRadioSelectionValue(value);
    handleDynamicRadioSelections(name, value);
  };

  // const radioButtonTitle = required ? title + "*" : title;

  return (
    <>
      {updatedTitle}
      <RadioGroup
        aria-label={id}
        name={id}
        id={id}
        label={title}
        row={true}
        defaultValue="No"
        value={radioSelectionValue}
        onChange={handleChange}
      >
      
        {radioButtons.map((radioButton, index) => (
          <FormControlLabel
            key={index}
            id={id}
            control={<Radio color="primary" />}
            value={radioButton}
            label={radioButton}
          />
        ))}
      <DetailedOQEInformation oqeID={id} oqeDetails={oqeDetails} oqeRequired={oqeRequired}/>
      </RadioGroup>
    </>
  );
}
