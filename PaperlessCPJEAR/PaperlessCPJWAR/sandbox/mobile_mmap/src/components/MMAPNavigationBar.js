import AppBar from "@material-ui/core/AppBar";
import Divider from "@material-ui/core/Divider";
import IconButton from "@material-ui/core/IconButton";
import { fade, makeStyles } from "@material-ui/core/styles";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Home from "@material-ui/icons/Home";
import React from "react";
import HelpERS from "./HelpERS";
import XREFNavBar from "./XREFNavBar";

const useStyles = makeStyles(theme => ({
  rootDivider: {
    width: 'fit-content',
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    // color: theme.palette.text.secondary,
    color: 'red',
    '& svg': {
      margin: theme.spacing(9),
    },
    '& hr': {
      margin: theme.spacing(9, 9.5),
    },
  },
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    display: "none",
    [theme.breakpoints.up("sm")]: {
      display: "block"
    }
  },
  search: {
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: fade(theme.palette.common.white, 0.15),
    "&:hover": {
      backgroundColor: fade(theme.palette.common.white, 0.25)
    },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      marginLeft: theme.spacing(1),
      width: "auto"
    }
  },
  searchIcon: {
    width: theme.spacing(7),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  inputRoot: {
    color: "inherit"
  },
  divStyle: {
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: fade(theme.palette.common.white, 0.15),
    "&:hover": {
      backgroundColor: fade(theme.palette.common.white, 0.25)
    },
    marginLeft: 0,
    width: "100%",
    align: "right",
    [theme.breakpoints.up("sm")]: {
      marginLeft: theme.spacing(1),
      width: "auto"
    }
  },
  inputInput: {
    padding: theme.spacing(1, 1, 1, 7),
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: 120,
      "&:focus": {
        width: 200
      }
    }
  }
}));

export default function MMAPNavigationBar() {
  const classes = useStyles();

  const goHome = () => {
    // location.href = "../Mobile_MMAP/";
    location.href = "./";
  };

  return (
    // <div className={classes.root}>
      <AppBar position="static">
        <Toolbar>
          <Typography
            className={classes.title}
            variant="h6"
            noWrap
            align="left"
          >
            General Dynamics Electric Boat
            <IconButton
              // edge="start"
              className={classes.menuButton}
              color="inherit"
              aria-label="open drawer"
              onClick={goHome}
            >
              <Home />
            </IconButton>
          </Typography>
          <XREFNavBar />
          {/* <div className={classes.rootDivider}> */}
          <Divider orientation="vertical" className={classes.divStyle}/>
          {/* </div> */}
          <HelpERS />
        </Toolbar>
      </AppBar>
    // </div>
  );
}
