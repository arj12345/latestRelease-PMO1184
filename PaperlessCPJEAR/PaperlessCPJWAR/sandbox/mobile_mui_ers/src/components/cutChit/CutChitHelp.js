import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import Box from "@material-ui/core/Box";
import IconButton from "@material-ui/core/IconButton";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Close from "@material-ui/icons/Close";
import HelpOutline from "@material-ui/icons/HelpOutline";
import React, { useState } from "react";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    padding: theme.spacing(0, 1)
  },
  paper: {
    maxWidth: 700,
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2)
  }
}));

const CutChitHelp = () => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className={classes.root}>
      <IconButton component="span" onClick={handleClickOpen}>
        <HelpOutline />
      </IconButton>

      <Dialog
        // fullScreen
        maxWidth="lg"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>
        </DialogActions>
        <Box component="span" m={2} style={{color: "#5F5F5F"}}>
          <Typography variant="h6" align="left">
            1. Review ERS Comments, Tech-Pub-278 and Weld Procedures.
          </Typography>
          <Typography variant="h6" align="left">
            2. Enter PREV over OPEN or Leave Alone.
          </Typography>
          <Typography variant="h6" align="left">
            3. Click on Information, Comments, Weld Procedures to see details.
          </Typography>
        </Box>
      </Dialog>
    </div>
  );
};

export default CutChitHelp;
