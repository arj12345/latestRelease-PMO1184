import { CircularProgress } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Checkbox from "@material-ui/core/Checkbox";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import FormControl from "@material-ui/core/FormControl";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormLabel from "@material-ui/core/FormLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import React, { useState } from "react";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import SignDropDownInput from "../sign/SignDropDownInput";

const useStyles = makeStyles(theme => ({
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
  buttonColor: {
    color: "#3498db !important"
  }
}));

const ExtraQuestions = props => {
  const classes = useStyles();
  const [checked, setChecked] = React.useState(false);
  const [disableTF, setDisableTF] = React.useState(true);
  const [enterPlugSerial, setEnterPlugSerial] = React.useState(false);
  const [radioSelectionValue, setRadioSelectionValue] = React.useState("No");
  const [radioSelectionValue2, setRadioSelectionValue2] = React.useState("No");
  const [disableRadioTF, setDisableRadioTF] = React.useState(true);

  const [open, setOpen] = useState(false);

  const [loadingAction, setLoadingAction] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCheckBox = event => {
    setChecked(event.target.checked);
    // alert(event.target.checked);  //Check box true or false
    setEnterPlugSerial(!enterPlugSerial);
  };

  const handleCheckBoxDisableTextField = event => {
    setDisableTF(!event.target.checked);
  };

  const handleRadioSelection = event => {
    setRadioSelectionValue(event.target.value);
  };

  const handleTFDisableRadioSelection = event => {
    setRadioSelectionValue2(event.target.value);

    if (event.target.value === "Yes") {
      setDisableRadioTF(false);
    } else {
      setDisableRadioTF(true);
    }
  };

  return (
    <>
      <CustomButtonDebugLive text="Extra Question Examples" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            ... Extra Questions Examples
          </DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
          <Dialog
            fullScreen
            open={open}
            onClose={handleClose}
            aria-labelledby="form-dialog-title"
          >
            <DialogTitle id="form-dialog-title">
              Signature Extra Questions Examples
          </DialogTitle>
            <DialogContent>
              <DialogContentText>* Indicates required field.</DialogContentText>

              <TextField id="All Caps Test" label="AlL CAPS tEsT" inputProps={{ style: { textTransform: "uppercase" } }} />

              <SignDropDownInput
                requiredTextFieldRed={""}
                id={"test"}
                title={"test"}
                dropdownList={"A, B, C, D"}
                required={true}
                dynamicObjectsArray={"TBD"}
                handleChangeDynamicObjects={null}
              />

              <Typography variant="h6">
                Example 1. Checkbox question with hide/show of textfield entry.
            </Typography>

              <FormControlLabel
                value="start"
                control={<Checkbox onChange={handleCheckBox} color="primary" />}
                label="Is a non-lanyarded plug installed?"
                labelPlacement="start"
              />

              {enterPlugSerial ? (
                <TextField
                  InputLabelProps={{
                    classes: {
                      root: classes.cssLabel,
                      focused: classes.cssFocused
                    }
                  }}
                  InputProps={{
                    classes: {
                      root: classes.cssOutlinedInput,
                      focused: classes.cssFocused,
                      notchedOutline: classes.notchedOutline
                    }
                  }}
                  variant="outlined"
                  inputProps={{ maxLength: 20 }}
                  margin="dense"
                  id="plugSerialNumber"
                  label="Plug Serial Number (max 20 chars)"
                  fullWidth
                />
              ) : null}

              <Typography variant="h6">
                Example 2. Checkbox question with enable and disable of textfield
                entry.
            </Typography>

              <FormControlLabel
                value="start2"
                control={
                  <Checkbox
                    onChange={handleCheckBoxDisableTextField}
                    color="primary"
                  />
                }
                label="Is a non-lanyarded plug installed?"
                labelPlacement="start"
              />

              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused
                  }
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline
                  }
                }}
                disabled={disableTF}
                variant="outlined"
                inputProps={{ maxLength: 20 }}
                margin="dense"
                id="plugSerialNumber"
                label="Plug Serial Number (max 20 chars)"
                fullWidth
              />

              <Typography variant="h6">
                {" "}
                Example 3. RadioButton Yes/No question that will show or hide
                textfield to enter LanYard Plug Data
            </Typography>

              <FormControl component="fieldset">
                <FormLabel component="legend">
                  Is a non-lanyarded plug installed?
              </FormLabel>
                <RadioGroup
                  row
                  aria-label="lanyardPlug"
                  name="lanyardPlug"
                  value={radioSelectionValue}
                  onChange={handleRadioSelection}
                >
                  <FormControlLabel
                    value="Yes"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="No"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="No"
                  />
                  {/* <FormControlLabel value="disabled" disabled control={<Radio />} label="(Disabled option)" /> */}
                </RadioGroup>
              </FormControl>

              {radioSelectionValue === "Yes" ? (
                <TextField
                  InputLabelProps={{
                    classes: {
                      root: classes.cssLabel,
                      focused: classes.cssFocused
                    }
                  }}
                  InputProps={{
                    classes: {
                      root: classes.cssOutlinedInput,
                      focused: classes.cssFocused,
                      notchedOutline: classes.notchedOutline
                    }
                  }}
                  variant="outlined"
                  inputProps={{ maxLength: 20 }}
                  margin="dense"
                  id="plugSerialNumber"
                  label="Plug Serial Number (max 20 chars)"
                  fullWidth
                />
              ) : null}

              <Typography variant="h6">
                {" "}
                Example 4. RadioButton Yes/No question that will enable or disable
                textfield to enter LanYard Plug Data
            </Typography>

              <FormControl component="fieldset">
                <FormLabel component="legend">
                  Is a non-lanyarded plug installed?
              </FormLabel>
                <RadioGroup
                  row
                  aria-label="lanyardPlug"
                  name="lanyardPlug"
                  value={radioSelectionValue2}
                  onChange={handleTFDisableRadioSelection}
                >
                  <FormControlLabel
                    value="Yes"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="No"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="No"
                  />
                  {/* <FormControlLabel value="disabled" disabled control={<Radio />} label="(Disabled option)" /> */}
                </RadioGroup>
              </FormControl>

              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused
                  }
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline
                  }
                }}
                disabled={disableRadioTF}
                variant="outlined"
                inputProps={{ maxLength: 50 }}
                margin="dense"
                id="plugSerialNumber"
                label="Plug Serial Number (max 50 chars)"
                fullWidth
              />

              <Typography variant="h6">
                {" "}
                Example 5. RadioButton Yes/No question during FIT Routing of is
                Grade A Inspection required.
            </Typography>

              <FormControl component="fieldset">
                <FormLabel component="legend">
                  Is Grade A Final Closure Inspection required?
              </FormLabel>
                <RadioGroup
                  row
                  aria-label="gradeA"
                  name="gradeA"
                // value={radioSelectionGradeA}
                >
                  <FormControlLabel
                    value="Yes"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="No"
                    labelPlacement="start"
                    control={<Radio color="primary" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button
                onClick={handleClose}
                classes={{ root: classes.buttonColor }}
              >
                Cancel
            </Button>
              {/* <Button onClick={addWeldProcedure} classes={{root: classes.buttonColor}}>
              Add Weld
            </Button> */}
            </DialogActions>
          </Dialog>
        )}
    </>
  );
};

export default ExtraQuestions;
