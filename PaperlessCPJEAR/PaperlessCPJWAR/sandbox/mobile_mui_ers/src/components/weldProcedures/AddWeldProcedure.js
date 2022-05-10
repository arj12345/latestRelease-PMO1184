import React, { useState } from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { EBDT_BASE } from "../../Constants";
import { CircularProgress } from "@material-ui/core/";
import axios from "axios";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: '#3498db !important',
    }

  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: '1px',
  },
  cssLabel: {
    '&$cssFocused': { color: '#3498db !important' }
  },
  buttonColor: {
    color: '#3498db !important'
  }
}));

const AddWeldProcedure = props => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);

  const [loadingAction, setLoadingAction] = useState(false);

  const xref = props.xref;
  const handleSubmit = props.handleSubmit;
  const setOpenSignDrawer = props.setOpenSignDrawer;

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const weldProcedurePayLoad = (
    techSheet,
    revision,
    electrode,
    procedure,
    pos1,
    pos2,
    pos3,
    pos4,
    pos5,
    pos6,
  ) => {
    const payload = {
      wp_selected: "M",
      wp_tech_sht: techSheet,//verify
      wp_revision: revision,//verify
      wp_consum: electrode,
      wp_proc: procedure,//verify
      wp_pos1: pos1,
      wp_pos2: pos2,
      wp_pos3: pos3,
      wp_pos4: pos4,
      wp_pos5: pos5,
      wp_pos6: pos6
    };

    return payload;
  };

  //Web Service call to attempt to add new weld procedure form
  const addWeldProcedure = () => {
    setLoadingAction(true);

    const postURL = EBDT_BASE + "/rest/ersso/weldprocedure/add/" + xref;

    const techSheet = document.getElementById("techSheet").value.toUpperCase();
    const revision = document.getElementById("revision").value.toUpperCase();
    const electrode = document.getElementById("electrode").value.toUpperCase();
    const procedure = document.getElementById("procedure").value.toUpperCase();
    const pos1 = document.getElementById("pos1").value.toUpperCase();
    const pos2 = document.getElementById("pos2").value.toUpperCase();
    const pos3 = document.getElementById("pos3").value.toUpperCase();
    const pos4 = document.getElementById("pos4").value.toUpperCase();
    const pos5 = document.getElementById("pos5").value.toUpperCase();
    const pos6 = document.getElementById("pos6").value.toUpperCase();

    axios
      .post(
        postURL,
        JSON.stringify(
          weldProcedurePayLoad(
            techSheet,
            revision,
            electrode,
            procedure,
            pos1,
            pos2,
            pos3,
            pos4,
            pos5,
            pos6
          )
        ),
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      )
      .then(
        response => {
          console.log(response);

          if (response.data.status.toUpperCase() == "SUCCESS") {
            handleClose(); //Closes Weld Procedure Add Form
            setLoadingAction(false);
            notify(response.data.responseMsg, SUCCESS);
            handleSubmit(xref);
            setOpenSignDrawer(false)
          } else {
            handleClose(); //Closes Weld Procedure Add Form
            setLoadingAction(false);
            notify(response.data.responseMsg, ERROR);
          }
        },
        error => {
          console.log(error);
          setLoadingAction(false);
          notify(error.toString(), ERROR);
        }
      );
  };

  return (
    <>

      <CustomButton
        text="Add Weld Procedure"
        onClick={handleClickOpen}
      />

      {loadingAction ? (
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            ... Adding Weld Procedure
          </DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
          <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="form-dialog-title"
          >
            <DialogTitle id="form-dialog-title">Add Weld Procedure</DialogTitle>
            <DialogContent>
              <DialogContentText>* Indicates required field.</DialogContentText>
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                required
                autoFocus
                variant="outlined"
                margin="dense"
                id="techSheet"
                label="Technique Sheet (max 13 chars)"
                fullWidth
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 13 }}
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                required
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="revision"
                label="Revision  (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                required
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 5 }}
                margin="dense"
                id="electrode"
                label="Electrode (max 5 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                required
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 5 }}
                margin="dense"
                id="procedure"
                label="Procedure  (max 5 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                required
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos1"
                label="Position 1  (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos2"
                label="Position 2 (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos3"
                label="Position 3 (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos4"
                label="Position 4 (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos5"
                label="Position 5 (max 2 chars)"
                fullWidth
              />
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused,
                  },
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline,
                  }
                }}
                variant="outlined"
                inputProps={{style: { textTransform: "uppercase" }, maxLength: 2 }}
                margin="dense"
                id="pos6"
                label="Position 6 (max 2 chars)"
                fullWidth
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} classes={{ root: classes.buttonColor }}>
                Cancel
            </Button>
              <Button onClick={addWeldProcedure} classes={{ root: classes.buttonColor }}>
                Add Weld
            </Button>
            </DialogActions>
          </Dialog>
        )}
    </>
  );
};

export default AddWeldProcedure;
