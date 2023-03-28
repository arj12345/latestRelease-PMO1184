import IconButton from "@material-ui/core/IconButton";
import Popover from "@material-ui/core/Popover";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import { BlockRounded } from "@material-ui/icons";
import HelpSharp from "@material-ui/icons/HelpSharp";
import React from "react";

const useStyles = makeStyles(theme => ({
  typography: {
    padding: theme.spacing(1),
    // fontFamily: "Times New Roman",
    fontFamily: "Roboto",
    fontSize: "16px",
    width: "100%",
    fontWeight: "bold",
    // color: "black",
    maxWidth: 500
  }
}));

const ITEM_HEIGHT = 100;

export default function DetailedOQEInformation({
  oqeID,
  oqeDetails,
  oqeRequired,
  oqeMaxSize
}) {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);

  //Let user know if the field is required or optional
  const requiredDisplay =
    oqeRequired === "Y" ? "Field is Required" : "Not Required";
  const maxCharsDisplay = oqeMaxSize
    ? ` | Maximum Field Length: ${oqeMaxSize}`
    : ""; //Only show maximum char length for field if defined.  e.g.  for Boolean entries there is no need to show length.

  const headerDisplay = `  ${oqeID} | ${requiredDisplay} ${maxCharsDisplay}`;

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <div>
      <IconButton
        aria-label="more"
        aria-controls="long-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <Tooltip title="OQE Details">
          <HelpSharp fontSize="small" />
        </Tooltip>
      </IconButton>
      <Popover
        style={{ maxHeight: ITEM_HEIGHT * 4.5, backGroundColor: "orange"}}
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center"
        }}
      >
        <Typography className={classes.typography}>{headerDisplay}</Typography>
        <Typography className={classes.typography}>{oqeDetails}</Typography>
      </Popover>
    </div>
  );
}
