import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemText from "@material-ui/core/ListItemText";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { makeStyles } from "@material-ui/core/styles";
import axios from "axios";
import React from "react";
import notify, { ERROR } from "../alerts/notifier";
import stopWatch from "./stopWatch";

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: theme.palette.background.paper
  }
}));

const webServicesList = [
  "",
  "getRoutings",
  "gatherAllData/ABCDE/99",
  "getUsefulInformation",
  "getComments/test",
  "getSignatures/XWYNN/01",
  "getSignatures/test1/1",
  "totallyBogus/ABCDE/01",
  "getSignatures/BadTestCase/123",
  "getRoutingsSummary/TXREF/01",
  "getCurrentRouting/TXREF/01",
  "getOverallData/89222"
];

export default function WebServiceList({ setTableTitle, loadWebServiceCall }) {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);

  const handleClickListItem = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    const url = event.target.getAttribute("value");

    setSelectedIndex(index);
    loadWebServiceCall(url);
    setTableTitle(url);

    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const selectionListTitle =
    webServicesList.length +
    " Web Services available for testing.  Click here and select one to auto-run.";

  return (
    <div className={classes.root}>
      <List component="nav" aria-label="Device settings">
        <ListItem
          button
          aria-haspopup="true"
          aria-controls="lock-menu"
          aria-label={selectionListTitle}
          onClick={handleClickListItem}
        >
          <ListItemText
            primary={selectionListTitle}
            secondary={webServicesList[selectedIndex]}
          />
        </ListItem>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {webServicesList.map((option, index) => (
          <MenuItem
            key={option}
            disabled={index === 0}
            selected={index === selectedIndex}
            value={option}
            onClick={event => handleMenuItemClick(event, index)}
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
