import React from "react";
import { withStyles } from "@material-ui/core/styles";
import InputLabel from "@material-ui/core/InputLabel";

const StyleInputLabel = withStyles({
  root: {
    fontSize: "24px",
    background: "rgb(52, 152, 219)", //Using screenshot and Paint color picker obtained the RGB values similar to OP.  Similar to a light baby blue color.
    // background: "linear-gradient(45deg, #000099 30%, #3366ff 90%)", //Gradient  https://www.w3schools.com/colors/colors_gradient.asp
    borderRadius: 1,
    border: 1,
    color: "#ffffff",
    textAlign: "left",
    height: 30,
    width: "auto-fill",
    paddingTop: "25px",
    paddingLeft: "25px",
    paddingBottom: "15px",
    marginBottom: "0px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)"
  }
})(InputLabel);

const TitleBar = props => {
  return <StyleInputLabel>{props.title}</StyleInputLabel>;
};

export default TitleBar;
