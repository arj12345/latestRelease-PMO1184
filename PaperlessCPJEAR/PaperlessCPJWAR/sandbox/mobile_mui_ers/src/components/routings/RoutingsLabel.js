import InputLabel from "@material-ui/core/InputLabel";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

const StyleFormLabel = withStyles({
  root: {
    color: "#25274D", 
    width: 175,
    border: 1,
    height: 15,
    fontSize: "12px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)",
    textAlign: "center",
    paddingTop: "8px",
    paddingBottom: "8px",
    background: "#ECF0F1",
  }
})(InputLabel);

const RoutingsLabel = props => {
  return <StyleFormLabel>{props.label}</StyleFormLabel>;
};

export default RoutingsLabel;
