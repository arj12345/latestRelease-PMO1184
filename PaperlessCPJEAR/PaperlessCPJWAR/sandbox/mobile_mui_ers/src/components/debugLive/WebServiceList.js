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
  "getLeadThickness/9BL6Y/04/LEADF1",
  "getOverrides/TESTX/1/P2",
  "getAllKafkaCodes",
  "getRoutings",
  "getInfo",
  "getComments/9ZUAJ",
  "gatherAllData/9ZUAJ/06/P2",
  "getPendingSignatures/9BPQU/01",
  // "getSignatures/9BP6T/01",  //No longer works
  // "getSignatures/ABCDE/01",
  // "getSignatures/test1/1",
  "totallyBogus/ABCDE/01",
  // "getSignatures/BadTestCase/123",
  "getRoutingsSummary/9ZUAJ/06",
  "getRoutingsSummary/9BP6Y/01",
  "getRoutingsSummary/9BP6T",
  "getRoutingsSummary/9BP6Y",
  "getCurrentRouting/9BPQU/01",
  "getOverallData/9BPQU",
  "getOqe/P2/FIT",
  "getOqe/P2/GRADE_A",
  "getOqe/P2/PRETACK_INSP",
  "getOqe/P2/REFIT",
  "getInfo/HP-8C120E/794",
  "getInfo/BOB-128/801",
  "getInfo/PROD/123",
  // "getSignaturesForRework/9BQK5/01/LEADP1",
  "getPendingSignatures/9BQK5/01",
  "getStopLightStatus/9ZUVM/09",
  "getAllStopLightStatuses/9ZUVM",
  "getPolyFirstLayerType/9ZUVM/09",
  "getStateTransition/P1/PRE-TACK INSP",
  "getStateTransition/P1/WELD INT OR FINAL",
];

// public static final String GET_NEXT_WITH_CONDITION_CHECK = "/getNextStateWithConditionCheck";
// public static final String GET_STOP_LIGHT_STATUS = "/getStopLightStatus/{xref}/{sequence}";9ZUWM/09
// public static final String GET_ALL_STOP_LIGHT_STATUS = "/getAllStopLightStatuses/{xref}";
// public static final String GET_THICKNESS_SUMMARY="/getThicknessSummary/{xref}/{sequence}";
// public static final String GET_ALL_THICKNESS_SUMMARYS="/getAllThicknessSummarys/{xref}/{sequence}";
// public static final String VALIDATE_MULTIPLE_SIGNERS="/validateMultipleSigners/{xref}/{sequence}/{processType}/{routingType}/{badge}";
// public static final String GET_NUMBER_OF_LEAD_LAYERS="/getNumberOfLeadLayers/{xref}/{sequence}";
// public static final String GET_LEAD_THICKNESS="/getLeadThickness/{xref}/{sequence}/{processType}";
// public static final String GET_POLY_FIRST_LAYER_TYPE="/getPolyFirstLayerType/{xref}/{sequence}";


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
