import { CircularProgress } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Close from "@material-ui/icons/Close";
import InfoIcon from "@material-ui/icons/Info";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import IconButton from "@material-ui/core/IconButton";
import PhoneBookLinkToOwl from "./PhoneBookLinkToOwl";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    padding: theme.spacing(0, 3)
  },
  paper: {
    maxWidth: 800,
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2)
  }
}));

const SignRecordDetails = ({
  routingType,
  signType,
  dateTime,
  formattedModifiedDate,
  user,
  badge,
  comments,
  changeNumber,
  kicked,
  adminSignType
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
        <InfoIcon style={{ color: "#2d3436" /*City Lights*/ }} />
      </IconButton>

      <Dialog
        // fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>{" "}
        </DialogActions>
        <Paper className={classes.paper}>
          <Grid container wrap="nowrap" spacing={2} direction="column">
            <RoutingsOQERow label={"Routing"} labelData={routingType} />
            <RoutingsOQERow label={"Sign Type"} labelData={signType} />
            <RoutingsOQERow label={"Admin Signed"} labelData={adminSignType} />
            <RoutingsOQERow label={"Sign Date"} labelData={dateTime} />
            <RoutingsOQERow label={"Modified Date"} labelData={formattedModifiedDate} />
            <RoutingsOQERow label={"ES Name"} labelData={user} />
            <RoutingsOQERow label={"Badge"} labelData={badge} />
            <RoutingsOQERow label={"Kicked"} labelData={kicked} />
            <RoutingsOQERow label={"Comments"} labelData={comments} />
            <RoutingsOQERow label={"PhoneBook"} labelData={ <PhoneBookLinkToOwl/>} />
            {/* <RoutingsOQERow label={"Change Number"} labelData={changeNumber} /> */}
            {/* <PhoneBookLinkToOwl/> */}
          </Grid>
        </Paper>
      </Dialog>
    </div>
  );
};

export default SignRecordDetails;
