import Container from "@material-ui/core/Container";
import Box from "@material-ui/core/Box";
import Tooltip from "@material-ui/core/Tooltip";
import { makeStyles } from "@material-ui/core/styles";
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
    height: "80%",
    width: "80%",
    resizeMode: "contain"
  },
  customTooltip: {
    // backgroundColor: "rgba(220, 0, 78, 0.8)",
    // backgroundColor: "black",
    backgroundColor: "#5F5F5F",
    fontSize: "1rem",
    font: "serif",
  },
  customArrow: {
    color: "blue"
  }

}));

// const useStyles = makeStyles(() => ({
//   customTooltip: {
//     // backgroundColor: "rgba(220, 0, 78, 0.8)",
//     // backgroundColor: "black",
//     backgroundColor: "#5F5F5F",
//     fontSize: "1rem",
//     font: "serif",
//   },
//   customArrow: {
//     color: "red"
//   }
// }));

const ClickableImage = ({ url, toolTip, longLabel }) => {
  const classes = useStyles();

  const imageClick = () => {
    alert("image clicked");
  }

  const imageMouseOver = () => {
    // alert("image mouseOver");
  }

  return (
    <>
      <Tooltip
        classes={{
          tooltip: classes.customTooltip,
          arrow: classes.customArrow
        }}
        arrow
        title={toolTip ? toolTip : "?"} placement="right">
        <img src={url} onClick={imageClick} onMouseOver={imageMouseOver} className={classes.imageSizing} />
      </Tooltip>
    </>
  );
};

export default ClickableImage;
