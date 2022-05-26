import convertStringToNumber from "../helpers/ConvertStringToNumber"
import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React, { useState, useRef } from "react";
import CustomButtonDebugLive from "./CustomButtonDebugLive";




export default function TestNumberInputOld() {

    const errorMessages = useRef([])


    const handleClickOpen = () => {
        const input = document.getElementById("standard-basic").value;
        const number = convertStringToNumber(input)
        console.log("Number Conversion Returned Value: " + number)
        console.log(errorMessages.current)
    };


    return (
        <>
            <Container
                maxWidth="sm"
                style={{
                    paddingTop: "10px",
                    paddingBottom: "10px",
                    marginTop: "5px",
                    borderStyle: "solid"
                }}
            >
                <TextField
                    autoFocus
                    variant="outlined"
                    margin="dense"
                    id="standard-basic"
                    label="Enter Number"
                    // fullWidth
                    inputProps={{ maxLength: 200 }}
                // onKeyDown={handleClickOpen}
                />
                <CustomButtonDebugLive text="Convert Number Input" onClick={handleClickOpen} />
            </Container>
        </>
    )
}