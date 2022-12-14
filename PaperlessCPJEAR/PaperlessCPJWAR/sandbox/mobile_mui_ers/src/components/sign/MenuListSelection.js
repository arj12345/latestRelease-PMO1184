import IconButton from "@material-ui/core/IconButton";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import Tooltip from "@material-ui/core/Tooltip";
import MoreVertIcon from "@material-ui/icons/MoreVert";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import React from "react";

const ITEM_HEIGHT = 50;

export default function MenuListSelection({ dropdownList, setTextfieldValue }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const getMenuItems = ddl => {
    const menuItems = [];
    const delimitter = ",";

    const ddlArray = ddl ? ddl.split(delimitter) : [];  //In case DB defined as a dropdown item but no list was defined.  

    if (ddlArray.length > 0) {
      ddlArray.map((item, index) => {
        const itemTrimmed = item.trim(); //Remove any potential whitespace characters
        menuItems.push(
          <MenuItem
            style={{ fontFamily: "Times New Roman", fontSize: "16px" }}
            key={item}
            // disabled={index === 0}
            // selected={index === selectedIndex}
            value={itemTrimmed}
            onClick={event => handleMenuItemClick(event, index)}
          >
            {itemTrimmed}
          </MenuItem>
        );
      });
    }

    return menuItems;
  };

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = selected => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (event, index) => {
    const menuItemValue = event.target.getAttribute("value");
    setTextfieldValue(menuItemValue);
    setAnchorEl(null);
  };

  return (
    <div>
      <IconButton
        aria-label="more"
        aria-controls="long-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <Tooltip title="Show List of items.">
          <ArrowDropDown fontSize="small" />
        </Tooltip>
      </IconButton>
      <Menu
        id="long-menu"
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left"
        }}
        getContentAnchorEl={null}
        anchorEl={anchorEl}
        disableScrollLock={true}
        keepMounted
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: "100%",
            maxWidth: 350
          }
        }}
      >
        {getMenuItems(dropdownList)}
      </Menu>
    </div>
  );
}
