import IconButton from "@material-ui/core/IconButton";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import Tooltip from "@material-ui/core/Tooltip";
import ArrowDropDown from "@material-ui/icons/ArrowDropDown";
import React from "react";

const ITEM_HEIGHT = 50;

export default function SmartMenuListSelection({id, anchorEl, setAnchorEl, open, dropdownList, setTextfieldValue, disableComponent }) {

  const getMenuItems = ddl => {
    const menuItems = [];
    const delimitter = ",";

    const ddlArray = ddl ? ddl.split(delimitter) : [];  //In case DB defined as a dropdown item but no list was defined.  

    if(disableComponent){

      //PLACE HOLDER, WE WILL PUSH THE DEFUALT VALUE TO THE MENU ITEMS HERE
      // menuItems.push(
      //   <MenuItem
      //     disabled={true}
      //     style={{ fontFamily: "Times New Roman", fontSize: "16px" }}
      //     key={item}
      //     value={itemTrimmed}
      //     onClick={event => handleMenuItemClick(event, index)}
      //   >
          
      //   </MenuItem>
      // );
    }
    else{
      if (ddlArray.length > 0) {
        ddlArray.map((item, index) => {
          const itemTrimmed = item.trim(); //Remove any potential whitespace characters
            menuItems.push(
              <MenuItem
                style={{ fontFamily: "Times New Roman", fontSize: "16px" }}
                key={item}
                value={itemTrimmed}
                onClick={event => handleMenuItemClick(event, index)}
              >
                {itemTrimmed}
              </MenuItem>
            );
        });
      }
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
      {disableComponent ? 
        null
      :
      <IconButton
        id={id+"iconB"}
        aria-label="more"
        aria-controls="long-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <Tooltip title="Show List of items.">
          <ArrowDropDown fontSize="small" />
        </Tooltip>
      </IconButton>
      }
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
        disableScrollLock={true}
        getContentAnchorEl={null}
        anchorEl={anchorEl}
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
