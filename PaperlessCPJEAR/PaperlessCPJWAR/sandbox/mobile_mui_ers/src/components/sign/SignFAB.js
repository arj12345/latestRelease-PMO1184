import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import { INITIAL_CPJ_ROUTING, FINAL_CPJ_ROUTING, P2_FINAL_NDT, JFP1, JFP2 } from "../../Constants";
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
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
    }
  }
}));

function returnTrimmedString(string) {
  if (string !== undefined && string !== null && string !== "") {
    return string.trim()
  }
  else {
    return ""
  }
}

export default function SignFAB({
  openCloseSignDrawer,
  currentRouting,
  ersStatus,
  cpjStatus,
  nextJob
}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRouting);
  const ersStatusTrimmed = returnTrimmedString(ersStatus)
  const cpjStatusTrimmed = returnTrimmedString(cpjStatus)
  const nextJobTrimmed = returnTrimmedString(nextJob)



  if (
    currentRouting === INITIAL_CPJ_ROUTING ||
    currentRouting === FINAL_CPJ_ROUTING ||
    cpjStatusTrimmed === "SOLD" ||
    ersStatusTrimmed === "SOLD" ||
    cpjStatusTrimmed === INITIAL_CPJ_ROUTING ||
    nextJobTrimmed === JFP1 ||
    nextJobTrimmed === JFP2 ||
    nextJobTrimmed === "COMPLM"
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
