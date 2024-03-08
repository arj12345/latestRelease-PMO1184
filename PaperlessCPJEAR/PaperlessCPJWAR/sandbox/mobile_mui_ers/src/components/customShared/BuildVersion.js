import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogTitle from "@material-ui/core/DialogTitle";
import Tooltip from "@material-ui/core/Tooltip";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Close from "@material-ui/icons/Close";
import HelpOutline from "@material-ui/icons/HelpOutline";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import { BUILD_VERSION } from "../../Configs";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    font: "Roboto",
    fontSize: "16px",
    padding: theme.spacing(0, 3)
  },
  paper: {
    maxWidth: 2500,
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2)
  }
}));

const BuildVersion = ({
}) => {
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
        {/* About Mobile ERS */}
        <Tooltip title="About Mobile ERS/Paperless CPJ" placement="right">
          <HelpOutline style={{ color: "#2d3436" }} />
        </Tooltip>
      </IconButton>

      <Dialog
        // fullScreen
        // fullWidth
        maxWidth="lg"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>{" "}
        </DialogActions>
        <DialogTitle>Paperless Mobile ERS</DialogTitle>
        <Paper className={classes.paper}>
          <Grid container wrap="nowrap" spacing={2} direction="column">
            <RoutingsOQERow label={"Build"} labelData={BUILD_VERSION} />
            <RoutingsOQERow label={"Copyright"} labelData={"Electric Boat 2021-2024"} />
            <RoutingsOQERow label={"Product Management"} labelData="Victor Niezrecki, Rashmi Shrestha, Brian Clang" />
            <RoutingsOQERow label={"Software Engineering"} labelData={"Nguyen La, Callhan Luzzi, Jordan Hakes, Timothy Wicks, Walter Mercier Sr."} />
            <RoutingsOQERow label={"Systems Engineering"} labelData={"Brandon Markiewicz, Joshua Dugas"} />
            <RoutingsOQERow label={"Quality Control Engineering"} labelData={"Keith \"QA Guru\" Gagne, Jason Taylor, Christine Davies, Bob Ruffo"} />
          </Grid>
        </Paper>
      </Dialog>
    </div>
  );
};

export default BuildVersion;
