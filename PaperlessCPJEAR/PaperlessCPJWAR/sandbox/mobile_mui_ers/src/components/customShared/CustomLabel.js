import InputLabel from "@material-ui/core/InputLabel";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

const StyleFormLabel = withStyles({
  root: {
    color: "#25274D", 
    width: 160,
    // height: 25,
    border: 1,
    fontSize: "16px",
    fontWeight: "500",
    // marginBlockStart: "2.33em",
    marginBlockStart: "0em",
    marginBlockEnd: "0em",
    marginInlineStart: "0px",
    marginInlineEnd: "0px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)",
    textAlign: "left",
    paddingTop: "8px",
    paddingBottom: "8px",
    // background: "#ECF0F1",
  }
})(InputLabel);

const CustomLabel = props => {
  return <StyleFormLabel style={{ background: props.color}}>{props.label}</StyleFormLabel>;
};

export default CustomLabel;
