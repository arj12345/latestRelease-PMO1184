import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import CustomButton from "./CustomButton";


const useStyles = makeStyles(theme => ({
  button: {
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  buttonColor: {
    color: "#3498db !important"
  }
}));

const ClickableXREFLink = props => {
  const classes = useStyles();

  return (
    <div>
      <CustomButton text={props.text} onClick={props.onClick}/>
    </div>
  );
};

export default ClickableXREFLink;
