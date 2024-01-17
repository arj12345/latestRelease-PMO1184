import Button from "@material-ui/core/Button";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import TextField from "@material-ui/core/TextField";
import React from "react";
import FillersMICDropDown from "../customShared/FillersMICDropDown";
import DetailedOQEInformation from './DetailedOQEInformation';

import { MuiThemeProvider, createTheme } from "@material-ui/core/styles";
import { P1, P2 } from "../../Constants";

const theme = createTheme({});
theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db !important"
      }
    }
  },
  MuiInputLabel: {
    root: {
      "&$focused": {
        color: "#3498db !important"
      }
    }
  }
};

export default function SignFillers({ fillersArray, setFillersArray, previousFillers, isJointButtWeld, processType, heatNumbers }) {

//  console.log(fillersArray)
  //This useEffect loading is only done on corrective signs.  Needed to load any original filler oqe data.  
  // On a regular sign previousFillers will be undefined and thus not try to load anything.  Initial fillersArray
  // List will still be set to default Counter 1 with empty data.
  React.useEffect(() => {
    previousFillers ? (setFillersArray(previousFillers)) : null;
  }, []);

  const handleChangeFillers = event => {
    // console.log(fillersArray)
    const fillersArrayCopy = [...fillersArray];

    if (event.target.id) { //change was made to a textfield
      fillersArrayCopy[event.target.name][event.target.id] = event.target.value.toUpperCase();
    }
    else { // P1 only: change was made to the FillerNotRecordedMQS radiobutton, radiobutton does not have event.target.id as an option, hard code FillerNotRecordedMQS
      fillersArrayCopy[event.target.name]["FillerNotRecordedMQS"] = event.target.value.toUpperCase();
    }


    // console.log(event.target.name)
    // console.log(event.target.value)
    // console.log("TEST")
    // console.log(fillersArrayCopy)
    setFillersArray(fillersArrayCopy);
    //console.log(fillersArrayCopy)
  };

  //CGOLDM-1998 function added to be passed to new special FillersMICDropDown component to update the fillers array for FILLER MIC.
  //Since FILLER MIC must be dropdown vs TEXTFIELD only when heatnumbers are available.
  const updateMICDropDownSelection = (fillerMicIndex, fillerMicValue) => {
    // console.log(fillersArray)
    const fillersArrayCopy = [...fillersArray];
    fillersArrayCopy[fillerMicIndex]["FillerMic"] = fillerMicValue.toUpperCase();

    setFillersArray(fillersArrayCopy);
  };

  const handleAdd = () => {
    const fillersArrayCopy = [...fillersArray];
    if (processType === P1) { //for P1 we have extra fields, so we need to account for that here
      fillersArrayCopy.push({ FillerMic: "", FillerMatType: "", FillerMatSize: "", FillerRmrNum: "", FillerNotRecordedMQS: "NO", Counter: fillersArray.length + 1 });
    }
    else {
      fillersArrayCopy.push({ FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: fillersArray.length + 1 });
    }
    setFillersArray(fillersArrayCopy);
    // console.log(fillerCounter);
    //console.log(fillersArray);
  }

  function handleRemove(index) {
    const fillersArrayCopy = [...fillersArray];
    fillersArrayCopy.splice(index, 1);
    let counter = 1
    let filler
    for (filler of fillersArrayCopy) {
      filler.Counter = counter;
      counter++
    }
    setFillersArray(fillersArrayCopy);
  }

  const fillerOqes = (index) => {
    //console.log(index)
    return (

      <div>
        {processType === P1 ? (
          <div>
            <FillersMICDropDown
              id={"FillerMic"}
              micIndex={index}
              name={index.toString()}
              title={"Filler MIC"}
              dropdownList={heatNumbers}
              maxNumberCharacters="75"
              textFieldRows={1}
              disableTextField={false} //false will ENABLE the user entry for textfield. Entry can come from dropdown list or user entered textfield.
              previousValue={fillersArray[index]["FillerMic"]}
              updateMICDropDownSelection={updateMICDropDownSelection}
              fillersArray={fillersArray}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              margin="dense"
              id={"FillerMatType"}
              label={"Filler Material Type"}
              name={index.toString()}
              value={fillersArray[index]["FillerMatType"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              margin="dense"
              id={"FillerMatSize"}
              label={"Filler Material Size"}
              name={index.toString()}
              value={fillersArray[index]["FillerMatSize"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              margin="dense"
              id={"FillerRmrNum"}
              label={"Record RMR # (If Part is on Hold or Rejected)"}
              name={index.toString()}
              value={fillersArray[index]["FillerRmrNum"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            {"Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?"}
            <RadioGroup
              id={"FillerNotRecordedMQS"}
              //label={title}
              name={index.toString()}
              row={true}
              defaultValue="NO"
              value={fillersArray[index]["FillerNotRecordedMQS"]}
              onChange={handleChangeFillers}
            >
              <FormControlLabel
                id={"FillerNotRecordedMQS"}
                control={<Radio color="primary" />}
                value={"YES"}
                label={"YES"}
              />
              <FormControlLabel
                id={"FillerNotRecordedMQS"}
                control={<Radio color="primary" />}
                value={"NO"}
                label={"NO"}
              />

              <DetailedOQEInformation oqeID={"FILLER_NOT_RECORDED_MQS"} oqeDetails={"Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?"} oqeRequired={false} />
            </RadioGroup>
          </div>
        )
          :
          (
            <div>
              <FillersMICDropDown
                id={"FillerMic"}
                micIndex={index}
                name={index.toString()}
                title={"Filler MIC"}
                dropdownList={heatNumbers}
                maxNumberCharacters="75"
                textFieldRows={1}
                disableTextField={false} //false will ENABLE the user entry for textfield. Entry can come from dropdown list or user entered textfield.
                previousValue={fillersArray[index]["FillerMic"]}
                updateMICDropDownSelection={updateMICDropDownSelection}
                fillersArray={fillersArray}
              />
              <TextField
                inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
                margin="dense"
                id={"FillerMatType"}
                label={"Filler Material Type"}
                name={index.toString()}
                value={fillersArray[index]["FillerMatType"]}
                fullWidth
                variant="outlined"
                onChange={handleChangeFillers}
              // disabled={data.readOnly==='Y' ? true : false}
              />
              <TextField
                inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
                margin="dense"
                id={"FillerMatSize"}
                label={"Filler Material Size"}
                name={index.toString()}
                value={fillersArray[index]["FillerMatSize"]}
                fullWidth
                variant="outlined"
                onChange={handleChangeFillers}
              // disabled={data.readOnly==='Y' ? true : false}
              />
            </div>
          )}
      </div>

    );
  }

  const firstFillerOqes = (index) => {
    //console.log(index)
    return (
      <div>
        {processType === P1 ? (
          <div>
            <FillersMICDropDown
              id={"FillerMic"}
              micIndex={index}
              name={index.toString()}
              title={"Filler MIC"}
              dropdownList={heatNumbers}
              maxNumberCharacters="75"
              textFieldRows={1}
              disableTextField={false} //false will ENABLE the user entry for textfield. Entry can come from dropdown list or user entered textfield.
              previousValue={fillersArray[index]["FillerMic"]}
              updateMICDropDownSelection={updateMICDropDownSelection}
              requiredTextFieldRed={true}
              fillersArray={fillersArray}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              error={true}
              margin="dense"
              id={"FillerMatType"}
              label={"Filler Material Type *"}
              name={index.toString()}
              value={fillersArray[index]["FillerMatType"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              error={true}
              margin="dense"
              id={"FillerMatSize"}
              label={"Filler Material Size *"}
              name={index.toString()}
              value={fillersArray[index]["FillerMatSize"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            <TextField
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
              margin="dense"
              id={"FillerRmrNum"}
              label={"Record RMR # (If Part is on Hold or Rejected)"}
              name={index.toString()}
              value={fillersArray[index]["FillerRmrNum"]}
              fullWidth
              variant="outlined"
              onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
            />
            {"Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?"}
            <RadioGroup
              id={"FillerNotRecordedMQS"}
              //label={title}
              name={index.toString()}
              row={true}
              defaultValue="NO"
              value={fillersArray[index]["FillerNotRecordedMQS"]}
              onChange={handleChangeFillers}
            >
              <FormControlLabel
                id={"FillerNotRecordedMQS"}
                control={<Radio color="primary" />}
                value={"YES"}
                label={"YES"}
              />
              <FormControlLabel
                id={"FillerNotRecordedMQS"}
                control={<Radio color="primary" />}
                value={"NO"}
                label={"NO"}
              />

              <DetailedOQEInformation oqeID={"FILLER_NOT_RECORDED_MQS"} oqeDetails={"Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?"} oqeRequired={false} />
            </RadioGroup>
          </div>
        )
          :
          (
            <div>
              <FillersMICDropDown
                id={"FillerMic"}
                micIndex={index}
                name={index.toString()}
                title={"Filler MIC"}
                dropdownList={heatNumbers}
                maxNumberCharacters="75"
                textFieldRows={1}
                disableTextField={false} //false will ENABLE the user entry for textfield. Entry can come from dropdown list or user entered textfield.
                previousValue={fillersArray[index]["FillerMic"]}
                updateMICDropDownSelection={updateMICDropDownSelection}
                fillersArray={fillersArray}
              />
              <TextField
                inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
                error={true}
                margin="dense"
                id={"FillerMatType"}
                label={"Filler Material Type *"}
                name={index.toString()}
                value={fillersArray[index]["FillerMatType"]}
                fullWidth
                variant="outlined"
                onChange={handleChangeFillers}
              // disabled={data.readOnly==='Y' ? true : false}
              />
              <TextField
                inputProps={{ style: { textTransform: "uppercase" }, maxLength: 15 }}
                error={true}
                margin="dense"
                id={"FillerMatSize"}
                label={"Filler Material Size *"}
                name={index.toString()}
                value={fillersArray[index]["FillerMatSize"]}
                fullWidth
                variant="outlined"
                onChange={handleChangeFillers}
              // disabled={data.readOnly==='Y' ? true : false}
              />
            </div>


          )}
      </div>
    );
  }
  return (
    <>
      <MuiThemeProvider theme={theme}>
        <Button type="button" variant="contained" size="medium" style={{color: "#16a085", width: "200px"}} onClick={() => handleAdd()}>+ Add Filler Layer</Button>
        {fillersArray.map((filler, index) => (
          <div key={index}>
            {(processType !== P1 || (processType === P1 && index !== 0)) && <Button type="button" variant="contained"  size="medium" style={{color: "#d35400", width: "200px"}} onClick={() => handleRemove(index)}>Remove Below Filler</Button>}
            {index === 0 && (processType === P1 || (processType === P2 && !isJointButtWeld)) ? (
              firstFillerOqes(index)
            ) : fillerOqes(index)}
          </div>
        ))}
      </MuiThemeProvider>{" "}
    </>
  );
}
