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

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    color: "black"
  },
  appBar: {
    position: "static",
    backgroundColor: "white"
  },
  textFields: {
    width: "20%"
  },
  commentField: {
    // width: "40%"
    flexWrap: "wrap"
  },
  icon: {
    backgroundColor: "#103859",
    "&:hover": {
      backgroundColor: fade("#103859", 0.8)
    }
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 300
  },
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important"
    }
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" }
  },
  cssOutlinedInputRadio: {
    "&$cssCheckedRadio": {
      color: "#3498db !important"
    }
  },
  cssCheckedRadio: {}
}));

// const getDropDownMenuItems = ddl => {
//   const menuItems = [];
//   const delimitter = ",";

//   const ddlArray = ddl.split(delimitter);

//   if (ddlArray.length > 0) {
//     ddlArray.map((item, index) => {
//       const itemTrimmed = item.trim(); //Remove any potential whitespace characters
//       menuItems.push(<MenuItem key={itemTrimmed} value={itemTrimmed}>{itemTrimmed}</MenuItem>);
//     });
//   }

//   return menuItems;
// };



export default function SignFillers({fillersArray, setFillersArray}) {
  const classes = useStyles();

  //const [fillersArray, setFillersArray] = React.useState([{FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: 1}]);

  let fillerCounter = 1;


  const handleChangeFillers = event => {
    console.log(fillersArray)
    const fillersArrayCopy = [ ...fillersArray ];
    fillersArrayCopy[event.target.id][event.target.name] = event.target.value;
    console.log(event.target.name)
    console.log(event.target.value)
    console.log("TEST")
    console.log(fillersArrayCopy)
    setFillersArray(fillersArrayCopy);
    console.log(fillersArrayCopy)
  };

  const handleAdd = () => {
    const fillersArrayCopy = [...fillersArray];
    fillersArrayCopy.push({FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: fillersArray.length + 1});
    setFillersArray(fillersArrayCopy);
   // console.log(fillerCounter);
    console.log(fillersArray);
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
      console.log(index)
    return(
        <div>
        <TextField
            required
            inputProps={{ maxLength: 10 }}
            margin="dense"
            id={index}
            label={"Filler MIC"}
            name={"FillerMic"}
            defaultValue={""}
            fullWidth
            variant="outlined"
            onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
        />
        <TextField
            required
            inputProps={{ maxLength: 10 }}
            margin="dense"
            id={index}
            label={"Filler Material Type"}
            name={"FillerMatType"}
            defaultValue={""}
            fullWidth
            variant="outlined"
            onChange={handleChangeFillers}
            // disabled={data.readOnly==='Y' ? true : false}
        />
        <TextField
            required
            inputProps={{ maxLength: 10 }}
            margin="dense"
            id={index}
            label={"Filler Material Size"}
            name={"FillerMatSize"}
            defaultValue={""}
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
            <div>
            <Button type="button" onClick={() => handleRemove(index)}>Remove Filler</Button>
            {fillerOqes(index)}
            </div>
          ))}
      </MuiThemeProvider>{" "}
    </>
  );
}
