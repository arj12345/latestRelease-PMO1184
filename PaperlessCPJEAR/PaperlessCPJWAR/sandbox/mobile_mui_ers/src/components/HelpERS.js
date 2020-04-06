import Button from "@material-ui/core/Button";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { fade, withStyles } from "@material-ui/core/styles";
import Help from "@material-ui/icons/HelpOutline";
import PictureAsPdf from "@material-ui/icons/PictureAsPdf";
import React from "react";
import IconButton from '@material-ui/core/IconButton';
import {
  GDEB_ERROR_MESSAGE,
  SHIPYARD_SP_22_01_URL,
  MOBILE_ERS_TRAINING_GUIDE
} from "../Constants";

const StyledMenu = withStyles({
  paper: {
    border: "1px solid #d3d4d5"
  }
})(props => (
  <Menu
    elevation={0}
    getContentAnchorEl={null}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "center"
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "center"
    }}
    {...props}
  />
));

const StyledMenuItem = withStyles(theme => ({
  // root: {
  //   "&:focus": {
  //     backgroundColor: '#3498db',
  //     "& .MuiListItemIcon-root, & .MuiListItemText-primary": {
  //       color: theme.palette.common.white
  //     }
  //   }
  // },
  // colors: {
  //   backgroundColor: "#3498db",
  //   "&:hover": {
  //     backgroundColor: fade("#3498db", 0.7)
  //   }
  // }
}))(MenuItem);

export default function HelpERS() {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const openShipYard_SP_22_01 = () => {

    var win = window.open(SHIPYARD_SP_22_01_URL, "_blank");

    if (win) {
      win.focus();
    } else {
      alert(GDEB_ERROR_MESSAGE);
    }
  };

  const openMobileERSTrainingGuide = () => {

    var win = window.open(MOBILE_ERS_TRAINING_GUIDE, "_blank");

    if (win) {
      win.focus();
    } else {
      alert(GDEB_ERROR_MESSAGE);
    }
  };

  return (
    <div>
      {/* <Button
        aria-controls="customized-menu"
        aria-haspopup="true"
        variant="contained"
        color="primary"
        onClick={handleClick}
      >
        Help
        <Help />
      </Button> */}
      <IconButton 
        aria-controls="customized-menu"
        //aria-haspopup="true"
        variant="contained"
        //color="primary"
        style={{color: '#ffffff'}}
        onClick={handleClick}
      >
        <Help />
      </IconButton>
      <StyledMenu
        id="customized-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <StyledMenuItem button onClick={openShipYard_SP_22_01}>
          <ListItem>
            <ListItemIcon>
              <PictureAsPdf fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Shipyard Standard Procedure 22.01" />
          </ListItem>
        </StyledMenuItem>

        <StyledMenuItem button onClick={openMobileERSTrainingGuide}>
          <ListItem>
            <ListItemIcon>
              <PictureAsPdf fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Mobile ERS Web App Training Guide" />
          </ListItem>
        </StyledMenuItem>
      </StyledMenu>
    </div>
  );
}
