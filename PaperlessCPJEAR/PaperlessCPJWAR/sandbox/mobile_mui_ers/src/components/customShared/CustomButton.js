import React from "react";
import Button from "@material-ui/core/Button";
import { alpha, makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import KeyboardVoiceIcon from "@material-ui/icons/KeyboardVoice";
import Icon from "@material-ui/core/Icon";
import SaveIcon from "@material-ui/icons/Save";
import CreateOutlinedIcon from "@material-ui/icons/CreateOutlined";

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1),
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
    }
  },
  buttonNoMargin: {
    margin: 0,
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
    }
  }
}));

const CustomButton = props => {
  const classes = useStyles();

  return (
    <div>
      <Button
        variant="contained"
        color="primary"
        size="large"
        className={props.noMargin ? classes.buttonNoMargin : classes.button}
        startIcon={props.icon}
        onClick={props.onClick}
        disabled={props.disabled ? props.disabled : false}
      >
        {props.text}
      </Button>
    </div>
  );
};

export default CustomButton;

