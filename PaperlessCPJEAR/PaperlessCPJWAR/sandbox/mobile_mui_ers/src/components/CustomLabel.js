import React from "react";
import { withStyles } from "@material-ui/core/styles";
import InputLabel from "@material-ui/core/InputLabel";

const StyleFormLabel = withStyles({
  root: {
    // background: 'rgba(0,255,0,0.3)',  //Green light
    // background: "linear-gradient(45deg, #bfff00 30%, #00bfff 90%)",  //Funky Gradient Color
    // background: "linear-gradient(45deg, #C0C0C0	 30%, #C0C0C0	 90%)",  //Silver
    // background: "#bfff00", //Ugly Green
    // background: "#C0C0C0",    //Silver
    // // background: "#99ccff", //light blue
    // // borderRadius: 3,
    // // border: 3,
    // color: "#660066", //Dark Purple
    // // alignContent: "center",
    // // textAlign: "center",
    // // textAlignVertical: "center",
    // height: 20,
    // width: 175,
    // padding: "18px"

    fontSize: "15px",
    // background: "#C0C0C0",    //Silver
    background: "#25274D",    //Silver
    borderRadius: 3,
    border: 3,
    color: "#FEFFFF" ,      //whitish
    textAlign: "center",
    height: 27,
    width: 180,
    paddingTop: "15px",
    // paddingLeft: "25px",
    paddingBottom: "5px",
    boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)"
    // boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)"
  }
  //   label: {
  //     textTransform: "capitalize"
  //   }
})(InputLabel);

// export default function CustomInfoLabel() {
const CustomLabel = props => {
  return <StyleFormLabel>{props.label}</StyleFormLabel>;
};

export default CustomLabel;
