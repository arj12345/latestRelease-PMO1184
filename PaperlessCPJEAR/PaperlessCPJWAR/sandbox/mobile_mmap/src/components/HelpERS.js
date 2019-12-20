import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import InboxIcon from '@material-ui/icons/MoveToInbox';
import DraftsIcon from '@material-ui/icons/Drafts';
import PictureAsPdf from '@material-ui/icons/PictureAsPdf';
import SendIcon from '@material-ui/icons/Send';
import Help from '@material-ui/icons/Help';


const StyledMenu = withStyles({
  paper: {
    border: '1px solid #d3d4d5',
  },
})(props => (
  <Menu
    elevation={0}
    getContentAnchorEl={null}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'center',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'center',
    }}
    {...props}
  />
));

const StyledMenuItem = withStyles(theme => ({
  root: {
    '&:focus': {
      backgroundColor: theme.palette.primary.main,
      '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
        color: theme.palette.common.white,
      },
    },
  },
}))(MenuItem);

export default function CustomizedMenus() {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const openShipYardProc = () => {
    const url = 'https://ora.ebnet.gdeb.com/pls/APPL/!display.form/SSP_22.01_RevR.Draft.8_eb_081816.pdf?form_id=10003426885338&access_id=11290426920850&application_id=10101202541506';
    var win = window.open(url, '_blank');
    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }

  };

  const openMobileERSTrainingGuide = () => {
    const url = 'X:\\Eng.604\\Production_Apps\\Electronic_Desktop_Help\\Mobile ERS Web App Training Guide.pdf';
    var win = window.open(url, '_blank');
    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
  };

  return (
    <div>
      <Button
        aria-controls="customized-menu"
        aria-haspopup="true"
        variant="contained"
        color="primary"
        onClick={handleClick}
      >
        Help
        <Help />
      </Button>
      <StyledMenu
        id="customized-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >

        <StyledMenuItem>
          <ListItem button onClick={openShipYardProc}>
            <ListItemIcon>
              <PictureAsPdf fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Shipyard Standard Procedure 22.01" />
          </ListItem>
        </StyledMenuItem>

        <StyledMenuItem>
          <ListItem button onClick={openMobileERSTrainingGuide}>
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