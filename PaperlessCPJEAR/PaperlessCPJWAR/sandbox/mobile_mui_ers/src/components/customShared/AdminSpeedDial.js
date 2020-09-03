import { makeStyles } from "@material-ui/core/styles";
import ClosedCaption from "@material-ui/icons/ClosedCaption";
import DeviceHub from "@material-ui/icons/DeviceHub";
import EditIcon from "@material-ui/icons/Edit";
import SupervisorAccount from "@material-ui/icons/SupervisorAccount";
import SpeedDial from "@material-ui/lab/SpeedDial";
import SpeedDialAction from "@material-ui/lab/SpeedDialAction";
import SpeedDialIcon from "@material-ui/lab/SpeedDialIcon";
import React from "react";
import CPJJoint from "./CPJJoint";
import { INITIAL_CPJ_ROUTING, FINAL_CPJ_ROUTING } from "../../Constants";
import AdminUpdateUI from "../adminUpdate/AdminUpdateUI";
import Tooltip from "@material-ui/core/Tooltip";

const useStyles = makeStyles(theme => ({
  speedDial: {
    position: "fixed",
    bottom: theme.spacing(10),
    right: theme.spacing(2),
    fontSize: "16px"
  },
  tooltip: {
    marginTop: "-.01rem",
    fontSize: "16px"
  }
}));

const useTTStyles = makeStyles(theme => ({
  tooltip: {
    marginTop: "-.01rem",
    fontSize: "16px"
  }
}));

const AdminSpeedDial = ({
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  userInfo,
  handleSubmit,
  currentRoutingCPJ,
  info,
  comments,
  weldProcedures
}) => {
  const jointToInit = new CPJJoint(
    xref,
    xrefSequence,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit
  );

  const classes = useStyles();
  const ttClasses = useTTStyles();
  const [open, setOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  let actions = [];

  const handleVisibility = () => {
    setHidden(prevHidden => !prevHidden);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  //handler function
  function handleClick(e, operation) {
    e.preventDefault();
    if (operation == "AU") {
      // alert("Admin Update Selected!");
    } else if (operation == "CC") {
      alert("Cut Chit Selected");
    } else if (operation == "UWP") {
      //   alert('Update Weld Procedures');
      //   jointToInit.getCurrentRoutingFromRoutingsSummaryTable();
      jointToInit.initJoint();
    }
    setOpen(!open); // to close the speed dial, remove this line if not needed.
  }

  const determineActions = () => {
    if (currentRoutingCPJ === INITIAL_CPJ_ROUTING) {
      actions = [
        {
          icon: (
            <AdminUpdateUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),
          name: "Admin Update",
          operation: "AU"
        },
        { icon: <ClosedCaption />, name: "Cut Chit", operation: "CC" },
        { icon: <DeviceHub />, name: "Initialize Joint", operation: "UWP" }
      ];
    } else if (currentRoutingCPJ === FINAL_CPJ_ROUTING) {
      actions = [
        {
          icon: (
            <AdminUpdateUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),
          name: "Admin Update",
          operation: "AU"
        },
        { icon: <ClosedCaption />, name: "Cut Chit", operation: "CC" }
      ];
    } else {
      actions = [
        {
          icon: (
            <AdminUpdateUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),
          name: "Admin Update",
          operation: "AU"
        },
        { icon: <ClosedCaption />, name: "Cut Chit", operation: "CC" },
        {
          icon: <DeviceHub />,
          name: "Update Weld Procedures",
          operation: "UWP"
        }
      ];
    }
  };

  return (
    // <div className={classes.speedDial}>
    <div>
      {determineActions()}
      <SpeedDial
        ariaLabel="CPJ SpeedDial Administrator Functions"
        className={classes.speedDial}
        hidden={hidden}
        // direction="left"
        icon={<SpeedDialIcon openIcon={<EditIcon />} />}
        onBlur={handleClose}
        onClick={handleClick}
        onClose={handleClose}
        onFocus={handleOpen}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        open={open}
      >
        {actions.map(action => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            tooltipTitle={action.name}
            // tooltipOpen
            TooltipClasses={ttClasses}
            onClick={e => {
              handleClick(e, action.operation);
            }}
            style={{ paddingTop: "20px" }}
          />
        ))}
      </SpeedDial>
    </div>
  );
};

export default AdminSpeedDial;
