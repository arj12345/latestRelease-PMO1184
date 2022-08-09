import { makeStyles, withStyles } from '@material-ui/core/styles';
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import React from "react";

const useStyles = makeStyles(theme => ({
  button: {
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  buttonColor: {
    color: "#3498db !important"
  },
  imageSizing: {
    flex: 1,
    // height: "20%",
    width: "80%",
    resizeMode: "contain"
  },
  customTooltip: {
    // backgroundColor: "rgba(220, 0, 78, 0.8)",
    // backgroundColor: "black",
    // backgroundColor: "#5F5F5F",
    backgroundColor: "#FF69B4",  //Hot Pink
    fontSize: "1rem",
    font: "serif",
  },
  customArrow: {
    color: "blue"
  },
  dialog: {
    boxShadow: "0 8px 6px -6px black",
    position: "static",
    left: "70%",
    top: "50%",
  },
  image: {
    width: "900px"
  }

}));

const HTMLToolTip = withStyles((theme) => ({
  tooltip: {
    // backgroundColor: "white",  //Hot Pink
    // backgroundColor: "#FF69B4",  //Hot Pink
    // backgroundColor: '#f5f5f9',
    // backgroundColor: '#bdc3c7',  //Silver
    // backgroundColor: '#dfe6e9',  //City Light
    // backgroundColor: '#b8e994',  //Paradise Green
    backgroundColor: 'black',  //Paradise Green
    // color: 'rgba(0, 0, 0, 0.87)',
    // color: 'rgba(0, 0, 0, 0.87)',
    color: 'white',
    maxWidth: 400,
    fontSize: "1rem",
    // fontSize: theme.typography.pxToRem(12),
    border: '1px solid #dadde9',
  },
}))(Tooltip);



export default HTMLToolTip;
