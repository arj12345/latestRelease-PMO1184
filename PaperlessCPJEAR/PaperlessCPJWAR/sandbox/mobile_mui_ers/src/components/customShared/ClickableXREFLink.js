import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

const useStyles = makeStyles(theme => ({
  button: {
    "& > *": {
      margin: theme.spacing(1)
    }
  }
}));

const ClickableXREFLink = props => {
  const classes = useStyles();

  return (
    <div>
      <Button className={classes.button} size="large" onClick={props.onClick}>
        {props.text}
        {/* {props.text} click to open */}
      </Button>
    </div>
  );
};

export default ClickableXREFLink;
