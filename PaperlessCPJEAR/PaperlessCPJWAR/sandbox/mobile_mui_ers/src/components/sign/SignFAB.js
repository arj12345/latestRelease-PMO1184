import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import { INITIAL_CPJ_ROUTING, FINAL_CPJ_ROUTING, P2_FINAL_NDT, JFP2 } from "../../Constants";
import Tooltip from "@material-ui/core/Tooltip";


const useStyles = makeStyles(theme => ({
  spacing: {
    position: "fixed",
    bottom: theme.spacing(2),
    right: theme.spacing(2)
  },
  fab: {
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  }
}));

export default function SignFAB({
  openCloseSignDrawer,
  currentRoutingCPJ,
  cpjStatus,
  nextJob
}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRoutingCPJ);

  if (
    currentRoutingCPJ === INITIAL_CPJ_ROUTING ||
    currentRoutingCPJ === FINAL_CPJ_ROUTING ||
    cpjStatus.trim() === "SOLD" ||
    cpjStatus.trim() === INITIAL_CPJ_ROUTING ||
    (nextJob ? nextJob.trim() : nextJob) === JFP2
  ) {
    return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
  }

  return (
    <div className={classes.spacing}>
      <Tooltip title="Sign Record" placement="left">
        <Fab
          className={classes.fab}
          aria-label="Sign"
          onClick={openCloseSignDrawer}
        >
          <EditOutlinedIcon className={classes.icon} />
        </Fab>
      </Tooltip>

    </div>
  );
}
