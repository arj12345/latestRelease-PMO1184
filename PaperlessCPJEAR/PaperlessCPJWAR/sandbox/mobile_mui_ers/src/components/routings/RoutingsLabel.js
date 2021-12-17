import InputLabel from "@material-ui/core/InputLabel";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

const SmallLabel = withStyles({
  root: {
    color: "#25274D",
    width: 200,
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

const MediumLabel = withStyles({
  root: {
    color: "#25274D",
    width: 425,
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

const LargeLabel = withStyles({
  root: {
    color: "#25274D",
    width: 625,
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

  // console.log(props.label);
  // console.log(props.label.length);

  // const labelWidth = props.label.length > 20 ? 400 :100

  if (props.label.length > 50) {
    return <LargeLabel>{props.label}</LargeLabel>;
  }
  else if (props.label.length > 25) {
    return <MediumLabel>{props.label}</MediumLabel>;
  }
  else {
    return <SmallLabel>{props.label}</SmallLabel>;
  }
};

export default RoutingsLabel;
