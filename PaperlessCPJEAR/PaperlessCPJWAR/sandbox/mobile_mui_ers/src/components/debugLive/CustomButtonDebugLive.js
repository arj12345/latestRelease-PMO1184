import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import React from "react";

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1),
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
  customTooltip: {
    // backgroundColor: "rgba(220, 0, 78, 0.8)",
    // backgroundColor: "black",
    backgroundColor: "#5F5F5F",
    fontSize: "1rem",
    font: "serif",
  },
  customArrow: {
    color: "red"
  }
}));

//props
//text
//toolTipText
//icon
//onClick
const CustomButtonDebugLive = ({ text, toolTipText, icon, onClick }) => {

  const classes = useStyles();

  const toolTipLabel = toolTipText ? toolTipText : text;

  return (
    <>
      <Tooltip
        classes={{
          tooltip: classes.customTooltip,
          arrow: classes.customArrow
        }}
        arrow
        title={toolTipLabel}
        placement="top">
        <Button
          style={{
            maxWidth: "275px",
            maxHeight: "50px",
            minWidth: "275px",
            minHeight: "30px"
          }}
          variant="contained"
          color="primary"
          size="large"
          className={classes.button}
          startIcon={icon}
          onClick={onClick}
        >
          {text}
        </Button>
      </Tooltip>
    </>
  );
};

export default CustomButtonDebugLive;

