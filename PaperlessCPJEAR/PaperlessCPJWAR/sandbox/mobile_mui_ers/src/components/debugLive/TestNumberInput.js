import convertStringToNumber from "../helpers/ConvertStringToNumber"
import TextField from "@material-ui/core/TextField";
import Container from "@material-ui/core/Container";
import React, { useState, useRef } from "react";
import CustomButton from "../customShared/CustomButton";




export default function TestNumberInput() {

    const errorMessages = useRef([])


    const handleClickOpen = () => {
        const input = document.getElementById("standard-basic").value;
        const number = convertStringToNumber(input, errorMessages)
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
                <CustomButton text="Convert Number Input" onClick={handleClickOpen} />
            </Container>
        </>
    )
}