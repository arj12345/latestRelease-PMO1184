import InputLabel from "@material-ui/core/InputLabel";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

const StyleFormLabel = withStyles({
  root: {
    color: "#25274D", 
    width: 180,
    border: 1,
    height: 28,
    fontSize: "14px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)",
    textAlign: "center",
    paddingTop: "15px",
    background: "#ECF0F1",
    // borderRadius: 3,
    paddingBottom: "8px"
  }
})(InputLabel);

const CustomLabel = props => {
  return <StyleFormLabel>{props.label}</StyleFormLabel>;
};

export default CustomLabel;
