import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import React from "react";

export default function SignatureRadioButtons({
  radioButtons,
  id,
  title,
  required,
  handleChangeDynamicObjects
}) {
  const [value, setValue] = React.useState("No");

     // Similar to componentDidMount and componentDidUpdate:
 React.useEffect(() => {  
  //Need to call this once to initialize radio button properly for when user leaves as default.
 handleChangeDynamicObjects(id, "No");
}, []);

  const handleChange = event => {

    const { name, value} = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setValue(value);

    handleChangeDynamicObjects(id, value);
  };

  // const radioButtonTitle = required ? title + "*" : title;

  return (
    <>
      {title}
      <RadioGroup
        aria-label={id}
        name={id}
        id={id}
        label={title}
        row={true}
        defaultValue="No"
        value={value}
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
      </RadioGroup>
    </>
  );
}
