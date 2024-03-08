import { Typography } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import IconButton from "@material-ui/core/IconButton";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Close from "@material-ui/icons/Close";
import HelpOutlineIcon from '@material-ui/icons/HelpOutline';
import React from "react";
import { P1_FINAL_LAYER_VT, P1_RECORDS_REVIEW, P1_RT_KICK_CORRECTED, P1_RT_VIEWER } from "../../../Constants";
import P1FinalLayerVT from "/src/images/P1FinalLayerVT.png";
import P1RTViewer from "/src/images/P1RTViewer.png";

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

const specialTransitionRouting = (routing, specialRoutingsList) => {

  let specialTransRouting = false;

  if (specialRoutingsList.includes(routing)) {
    specialTransRouting = true;
  }

  return specialTransRouting;
}

const SpecialTransitionDetails = ({
  message,
  severityLevel,
  ctx,
}) => {

  //Only below routings will show special state transtion detail rules.
  const specialRoutingsList = [P1_FINAL_LAYER_VT, P1_RT_VIEWER, P1_RT_KICK_CORRECTED, P1_RECORDS_REVIEW];
  const routing = ctx && ctx.thisXREF.currentRouting;

  if (severityLevel !== "warning" || (ctx && !specialTransitionRouting(routing, specialRoutingsList))) {
    return null;
  }

  const classes = useStyles();

  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const showHeaderMessage = () => {
    return <>
      <Typography variant="h5">{routing} {message}</Typography>
    </>
  }

  const P1FinalLayerVTFlowChartImage = () => {
    return (
      <img
        src={P1FinalLayerVT}
        width="125%"
        height="150%"
      //  style={{ marginLeft: "2.5%", width: "150px", height: "5.5rem" }}
      />
    )
  }

  const P1RTViewerFlowChartImage = () => {
    return (
      <img
        src={P1RTViewer}
        width="125%"
        height="150%"
      //  style={{ marginLeft: "2.5%", width: "150px", height: "5.5rem" }}
      />
    )
  }

  const showRules = () => {

    let routingRules = [];

    if (routing === P1_FINAL_LAYER_VT) {
      routingRules.push(
        <Typography variant="h6">3 Possible Sign Transitions</Typography>,
        <Typography variant="body1">
          Records Review = GTA is performed on all layers and Note 4016 is Invoked and Not Opto.
    </Typography>,
        <Typography variant="body1">
          RT Shooter = Repair Welding Performed is No.
    </Typography>,
        <Typography variant="body1">
          Final PT MT Insp = RT 60 dgrees and Note 4042 invoked.  Accessible for PT is Yes.
    </Typography>,
        <Typography variant="h6">
          A Standard Kick will transition to FVT KICK CORRECTED.
    </Typography>,
        P1FinalLayerVTFlowChartImage()
      )
    }
    else if (routing === P1_RT_VIEWER) {
      routingRules.push(
        <Typography variant="h5">2 Possible Sign Transitions</Typography>,
        <Typography variant="h6">
          Records Review
    </Typography>,
        <Typography variant="body1">
          Rule 1: GTA on all routings, WELD INT OR FINAL, TACK, WELD ROOT.  Weld Process OQE must all include "GTA"
    </Typography>,
        <Typography variant="body1">
          Rule 2: FINAL LAYER VT Sign OQE for Heat Treated and Cryogenic Material must be No
    </Typography>,
        <Typography variant="body1">
          Rule 3: Must be EB Welder Badge.
    </Typography>,
        <Typography variant="body1">
          Rule 4: Must be EB Lead Trade (LT starts with 1-9)
    </Typography>,
        <Typography variant="body1">
          Rule 5: Not Opto Joint.
    </Typography>,
        <Typography variant="h6">
          Final PT MT Insp = If all conditions on Records Review rules are false then go here.
    </Typography>,
        <Typography variant="h5">
          2 Possible Special Kick Transitions
    </Typography>,
        <Typography variant="body1">
          RT KICK CORRECTED = Shot quality SAT.  Kick Forward Routing.
      </Typography>,
        <Typography variant="body1">
          RT SHOOTER = Shot quality not SAT.
      </Typography>,
        P1RTViewerFlowChartImage()

      )
    }
    else if (routing === P1_RT_KICK_CORRECTED) {
      routingRules.push(
        <Typography variant="h5">6 Possible Sign Transitions Based on Final Disp values R,V,B </Typography>,
        <Typography variant="h6">
          FINAL LAYER VT
    </Typography>,
        <Typography variant="body1">
          Rule 1: GTA on all routings, WELD INT OR FINAL, TACK, WELD ROOT.  Weld Process OQE must all include "GTA"
    </Typography>,
        <Typography variant="body1">
          Rule 2: FINAL LAYER VT Sign OQE for Heat Treated and Cryogenic Material must be No
    </Typography>,
        <Typography variant="body1">
          Rule 3: Must be EB Welder Badge.
    </Typography>,
        <Typography variant="body1">
          Rule 4: Must be EB Lead Trade (LT starts with 1-9)
    </Typography>,
        <Typography variant="body1">
          Rule 5: Not Opto Joint.
    </Typography>,
        <Typography variant="h6">
          Final PT MT Insp = If all conditions on Records Review rules are false then go here.
    </Typography>,
        <Typography variant="h5">
          2 Possible Special Kick Transitions
    </Typography>,
        <Typography variant="body1">
          RT KICK CORRECTED = Shot quality SAT.  Kick Forward Routing.
      </Typography>,
        <Typography variant="body1">
          RT SHOOTER = Shot quality not SAT.
      </Typography>,
      )
    }
    else if (routing === P1_RECORDS_REVIEW) {
      routingRules.push(
        <Typography variant="h5">2 Possible Sign Transitions</Typography>,
        <Typography variant="h6">
          FILE RT FILM PACKS if RT is Yes
    </Typography>,
        <Typography variant="h6">
          COMPLETE if RT is NO.
    </Typography>,

      )
    }

    return routingRules;
  }

  return (
    <>
      <IconButton component="span" onClick={handleClickOpen}>
        <HelpOutlineIcon />
      </IconButton>

      <Dialog
        maxWidth="xl"
        fullWidth={true}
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
          {showHeaderMessage()}
          {showRules()}
        </Paper>
      </Dialog>
    </>
  );
};

export default SpecialTransitionDetails;
