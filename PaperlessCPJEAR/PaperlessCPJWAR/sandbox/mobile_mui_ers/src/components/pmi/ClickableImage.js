import Container from "@material-ui/core/Container";
import Box from "@material-ui/core/Box";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import { withStyles, makeStyles } from '@material-ui/core/styles';
import React from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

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
  }

}));

const HtmlTooltip = withStyles((theme) => ({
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

const ClickableImage = ({ url, viewName, disclosure, disclosreRev }) => {
  const classes = useStyles();

  const handleImageClick = (e) => {

    switch (e.detail) {  //Check for number of mouse clicks
      case 1:
        var win = window.open(url, "_blank");

        if (win) {
          setTimeout(function () {
            win.document.title = viewName;
          }, 1000);
          win.focus();
        } else {
          notify(`Unable to open up image. Try again later.`, ERROR)
        }
        break;
      // case 2:
      //   // console.log("Double Click!!");
      //   var win = window.open(url, "_blank");

      //   if (win) {
      //     win.focus();
      //   } else {
      //     notify(`Unable to open up image. Try again later.`, ERROR)
      //   }
      //   break;
      // case 3:
      // console.log("Triple Clicked!!!");
      // break;
    }

  }

  // const imageMouseOver = () => {
  //   // alert("image mouseOver");
  // }

  return (


    <>
      <HtmlTooltip
        title={
          <React.Fragment>
            <Typography color="inherit">{viewName}</Typography>
            <Typography color="inherit">{disclosure}/{disclosreRev}</Typography>
            <b><em>{"Click for fullscreen view"}</em></b>
          </React.Fragment>
        }>
        <img src={url} onClick={handleImageClick} className={classes.imageSizing} />
        {/* <img src={url} ondblclick={handleImageClick} onMouseOver={imageMouseOver} className={classes.imageSizing} />   //ondblclick does not work with react, will handle using event details. */}
      </HtmlTooltip>
    </>
  );
};

export default ClickableImage;
