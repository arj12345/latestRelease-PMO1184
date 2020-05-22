import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import React from "react";

export default function SignatureRadioButtons({
  radioButtons,
  title,
  required
}) {
  const [value1, setValue] = React.useState();

  const handleChange = event => {
      console.log("Radio Button Value:" + event.target.value)
    setValue(event.target.value);
  };

  const radioButtonTitle = required === "T" ? title + "*" : title;

  return (
    <>
      {radioButtonTitle}
      <RadioGroup
        aria-label={title}
        name={title}
        id={title}
        label={title}
        row={true}
        defaultValue={value1}
        onChange={handleChange}
      >
      
        {radioButtons.map((radioButton, index) => (
          <FormControlLabel
            key={index}
            control={<Radio color="primary" />}
            value={radioButton.oqeOption}
            label={radioButton.oqeOption}
          />
        ))}
      </RadioGroup>
    </>
  );
}
