import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Fab from '@material-ui/core/Fab';
import EditOutlinedIcon from '@material-ui/icons/EditOutlined';

const useStyles = makeStyles((theme) => ({
//   root: {
//     '& > *': {
//       margin: theme.spacing(1),
//     },
//   },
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

export default function SignFAB(props) {
  const classes = useStyles();
  const openCloseSignDrawer = props.openCloseSignDrawer;

  return (
    <div className={classes.spacing}>
      <Fab className={classes.fab} aria-label="Sign" onClick={openCloseSignDrawer}>
        <EditOutlinedIcon className={classes.icon}/>
      </Fab>
    </div>
  );
}