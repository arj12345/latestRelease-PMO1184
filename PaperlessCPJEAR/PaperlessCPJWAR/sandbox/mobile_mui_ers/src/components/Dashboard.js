import AppBar from "@material-ui/core/AppBar";
import IconButton from "@material-ui/core/IconButton";
import { fade, makeStyles } from "@material-ui/core/styles";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Home from "@material-ui/icons/Home";
import React from "react";
import DashboardXREF from "./DashboardXREF";
import HelpERS from "./HelpERS";


const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  rootSXREF: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center",
    width: 200
  },
  inputSXREF: {
    marginLeft: theme.spacing(1),
    flex: 1
  },
  menuButton: {
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(4)
  },
  title: {
    flexGrow: 1,
    display: "none",
    fontFamily: "Roboto",
    fontSize: "30px",
    fontWeight: "500",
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

const goHome = () => {
  // location.href = "../Mobile_MMAP/";
  location.href = "./";
};

export default function Dashboard(props) {
  const classes = useStyles();
  const { propsData, handleChange, handleSubmit, handleKeyDown } = props;

  return (
    <div className={classes.root}>
      <AppBar position="fixed">
        <Toolbar>
          <Typography
            className={classes.title}
            variant="h4"
            align="left"
          >
            Mobile ERS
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

          {/* <UserInfo /> */}

          <DashboardXREF classes={classes} propsData={props} />
          <HelpERS />
        </Toolbar>
      </AppBar>
    </div>
  );
}
