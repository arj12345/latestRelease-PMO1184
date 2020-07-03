import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";
import React from "react";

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

const getDropDownMenuItems = ddl => {
  const menuItems = [];
  const delimitter = ",";

  const ddlArray = ddl.split(delimitter);

  if (ddlArray.length > 0) {
    ddlArray.map((item, index) => {
      const itemTrimmed = item.trim(); //Remove any potential whitespace characters
      menuItems.push(<MenuItem key={itemTrimmed} value={itemTrimmed}>{itemTrimmed}</MenuItem>);
    });
  }

  return menuItems;
};

export default function SignDropDown({
  id,
  title,
  dropdownList,
  required,
  dynamicObjectsArray,
  handleChangeDynamicObjects
}) {
  const classes = useStyles();

  const menuItemsList = getDropDownMenuItems(dropdownList);

  return (
    <>
      <MuiThemeProvider theme={theme}>
        <FormControl variant="outlined" className={classes.formControl}>
          <InputLabel>{title}</InputLabel>
          <Select
            // labelWidth={100}
            fullWidth
            key={id}
            labelId={id}
            id={id}
            name={id}
            defaultValue=""
            value={dynamicObjectsArray[id] ? dynamicObjectsArray[id] : ""}
            onChange={handleChangeDynamicObjects}
          >
            {menuItemsList}
            {/* <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem> */}
          </Select>
        </FormControl>
      </MuiThemeProvider>{" "}
    </>
  );
}
