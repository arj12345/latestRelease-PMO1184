import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import { INITIAL_CPJ_ROUTING, FINAL_CPJ_ROUTING, P2_FINAL_NDT } from "../../Constants";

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
  workActivityQuals
}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRoutingCPJ);

  const notWorkActivitySignAuthorized = () => {
    
    //For P2 this validation is only needed for FINAL NDT routing
    if (currentRoutingCPJ === P2_FINAL_NDT) {
      if (workActivityQuals) {
        //First check if this user does not exist in the PQS DB.
        const badge = workActivityQuals.isqualifiedoutput
          ? workActivityQuals.isqualifiedoutput.inputbadge
          : null;

        if (badge === null) {
          return true;
        } else {
          const isQualified = workActivityQuals.isqualifiedoutput.isqualifiedlist[0]
            ? workActivityQuals.isqualifiedoutput.isqualifiedlist[0].isqualified
            : null;

          if (!isQualified) {
            return true;
          }
        }
      }
    }

    return false;
  };

  if (
    currentRoutingCPJ === INITIAL_CPJ_ROUTING ||
    currentRoutingCPJ === FINAL_CPJ_ROUTING ||
    notWorkActivitySignAuthorized()
  ) {
    return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
  }

  return (
    <div className={classes.spacing}>
      <Fab
        className={classes.fab}
        aria-label="Sign"
        onClick={openCloseSignDrawer}
      >
        <EditOutlinedIcon className={classes.icon} />
      </Fab>
    </div>
  );
}
