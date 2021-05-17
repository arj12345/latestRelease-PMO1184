import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";
import React from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";

import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import { fade, makeStyles } from "@material-ui/core/styles";

const theme = createMuiTheme({});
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

export default function SignFillers({fillersArray, setFillersArray, previousFillers, isJointButtWeld}) {

  console.log(fillersArray)
  //This useEffect loading is only done on corrective signs.  Needed to load any original filler oqe data.  
  // On a regular sign previousFillers will be undefined and thus not try to load anything.  Initial fillersArray
  // List will still be set to default Counter 1 with empty data.
  React.useEffect(() => {
    previousFillers ? (setFillersArray(previousFillers)): null;
  }, []);

  const handleChangeFillers = event => {
    //console.log(fillersArray)
    const fillersArrayCopy = [ ...fillersArray ];
    fillersArrayCopy[event.target.name][event.target.id] = event.target.value.toUpperCase();
    // console.log(event.target.name)
    // console.log(event.target.value)
    // console.log("TEST")
    // console.log(fillersArrayCopy)
    setFillersArray(fillersArrayCopy);
    //console.log(fillersArrayCopy)
  };

  const handleAdd = () => {
    const fillersArrayCopy = [...fillersArray];
    fillersArrayCopy.push({FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: fillersArray.length + 1});
    setFillersArray(fillersArrayCopy);
   // console.log(fillerCounter);
    //console.log(fillersArray);
  }

  function handleRemove(index) {
    const fillersArrayCopy = [...fillersArray];
    fillersArrayCopy.splice(index, 1);
    let counter = 1
    let filler
    for(filler of fillersArrayCopy){
        filler.Counter = counter;
        counter++
    }
    setFillersArray(fillersArrayCopy);
  }

  const fillerOqes = (index) =>{
      //console.log(index)
    return(
        <div>
        <TextField
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
            margin="dense"
            id={"FillerMic"}
            label={"Filler MIC"}
            name={index.toString()}
            value={fillersArray[index]["FillerMic"]}
            fullWidth
            variant="outlined"
            onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
        />
        <TextField
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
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
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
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
    );
}

const firstFillerOqes = (index) =>{
  //console.log(index)
return(
    <div>
    <TextField
        inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
        error={true}
        margin="dense"
        id={"FillerMic"}
        label={"Filler MIC *"}
        name={index.toString()}
        value={fillersArray[index]["FillerMic"]}
        fullWidth
        variant="outlined"
        onChange={handleChangeFillers}
        // disabled={data.readOnly==='Y' ? true : false}
    />
    <TextField
        inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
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
        inputProps={{style: { textTransform: "uppercase" }, maxLength: 15 }}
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
);
}


  return (
    <>
      <MuiThemeProvider theme={theme}>
        <Button type="button" onClick={() => handleAdd()}>+ Add Filler Layer</Button>
        {fillersArray.map((filler, index) => (
            <div key={index}>
            <Button type="button" onClick={() => handleRemove(index)}>Remove Filler</Button>
            {index === 0 && !isJointButtWeld ? (
            firstFillerOqes(index)
            ) : fillerOqes(index)}
            </div>
          ))}
      </MuiThemeProvider>{" "}
    </>
  );
}
