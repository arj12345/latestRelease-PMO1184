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

const GET_ROUTING_SUMMARY = "getRoutings";
const GET_USEFUL_INFORMATION = "getUsefulInformation";
const GET_OVERALL_DATA = "getOverallData/89222";
const TOTALLY_BOGUS_SERVICE = "totallyBogus/ABCDE/01";

const webServicesList = [
  "",
  GET_ROUTING_SUMMARY,
  GET_USEFUL_INFORMATION,
  "getComments/test",
  "getSignatures/XWYNN/01",
  "getSignatures/test1/1",
  TOTALLY_BOGUS_SERVICE,
  "getSignatures/BadTestCase/123",
  "getRoutingsSummary/TXREF/01",
  "getCurrentRouting/TXREF/01",
  GET_OVERALL_DATA
];

const loadWebServiceCall = (webServiceURL, setTableMap) => {
  //Clear out any loaded old records.
  setTableMap([]);

  const wsURL = "PPLSCPJ/rest/" + webServiceURL;

  let startTime = Date.now();

  axios
    .get(wsURL)
    .then(response => {
      console.log(response.data);
      setTableMap(response.data.data);

      const alertMessage =
        response.data.message +
        "   " +
        response.data.data.length +
        " Record(s)." +
        " Response Time: " +
        stopWatch(startTime);

      notify(alertMessage);
    })
    .catch(function(error) {
      // setTableMap([]);
      notify(error.toString(), ERROR);

      console.log("ERROR:=" + error);
      // notify(error, ERROR);
    });
};

export default function WebServiceList({ setTableTitle, setTableMap }) {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);

  const handleClickListItem = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    const url = event.target.getAttribute("value");

    setSelectedIndex(index);
    loadWebServiceCall(url, setTableMap);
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
