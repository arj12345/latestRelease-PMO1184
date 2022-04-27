import TextField from "@material-ui/core/TextField";
import React from "react";

export default function ShowDisplayOQE({
    id,
    label,
    value,
    specialDisplayType,
    requiredTextFieldRed,
    parentOQEsValues,
    setParentOQEsValues,
    parentOQEsWithJSON,
    disableComponent,
    parentOQEsDefaults,
    setParentOQEsDefaults
}) {

    //COMMENTED OUT FOR NOW, WAS CAUSING ISSUES WITH FIREFOX. WE ONLY HAVE ONE 'DISPLAY' OQE AND IT HAS NO PARENT, SO FOR NOW WE DO NOT NEED THIS CODE
    // React.useEffect(() => {
    //     if (value && value !== undefined && value !== null) {
    //         const { name, value } = event.target;

    //         if (parentOQEsWithJSON) {
    //             if (parentOQEsWithJSON.current.size > 0) {
    //                 const keys = parentOQEsWithJSON.current.keys()
    //                 let i
    //                 for (i of keys) {
    //                     if (i === id) { //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map  
    //                         setParentOQEsValues(new Map(parentOQEsValues.set(id, value)))
    //                         setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)))
    //                     }
    //                 }
    //             }
    //         }
    //     }
    // }, [value]);

    return (
        <>
            <TextField
                //key={index}
                type={specialDisplayType}  //Currently only used to switch to MUI textfield of type Date
                multiline={label.length > 42 && true}  //If the label for textfield is too long go to multiline 2 rows to prevent UI cropping
                rows={label.length > 42 && 2}
                margin="dense"
                id={id}
                label={label}
                value={value ? value : 0}
                fullWidth
                variant="outlined"
                disabled={true}
            />
        </>
    );
}