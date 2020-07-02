import TextField from "@material-ui/core/TextField";
import React from "react";

export default function SignatureTextField({
  id,
  title,
  required,
  dynamicObjectsArray,
  handleChangeDynamicObjects
}) {


  return (
    <>
      {title}
      <TextField
        required
        // InputLabelProps={{
        //   classes: {
        //     root: classes.cssLabel,
        //     focused: classes.cssFocused
        //   }
        // }}
        // InputProps={{
        //   classes: {
        //     root: classes.cssOutlinedInput,
        //     focused: classes.cssFocused,
        //     notchedOutline: classes.notchedOutline
        //   }
        // }}
        key={id}
        id={id}
        margin="dense"
        label={title}
        fullWidth
        variant="outlined"
        // defaultValue=""
        value={dynamicObjectsArray[id] ? dynamicObjectsArray[id] : ""}
        onChange={handleChangeDynamicObjects}

        // inputRef={valueRef}   //connecting inputRef property of TextField to the valueRef

        // disabled={data.readOnly==='Y' ? true : false}
      />
    </>
  );
}
