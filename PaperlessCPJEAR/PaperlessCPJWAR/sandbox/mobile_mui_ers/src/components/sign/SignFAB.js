import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Fab from '@material-ui/core/Fab';
import EditOutlinedIcon from '@material-ui/icons/EditOutlined';
import { INITIAL_CPJ_ROUTING, FINAL_CPJ_ROUTING } from "../../Constants";


const useStyles = makeStyles((theme) => ({
  spacing: {
    position: 'fixed',
    bottom: theme.spacing(2),
    right: theme.spacing(2),
  },
  fab: {
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
}));

export default function SignFAB({openCloseSignDrawer, currentRoutingCSP}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRoutingCSP);

  if (currentRoutingCSP === INITIAL_CPJ_ROUTING  || currentRoutingCSP === FINAL_CPJ_ROUTING ) {
    return null;   // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB
  }

  return (
    <div className={classes.spacing}>
      <Fab className={classes.fab} aria-label="Sign" onClick={openCloseSignDrawer}>
        <EditOutlinedIcon className={classes.icon}/>
      </Fab>
    </div>
  );
}