import { makeStyles } from "@material-ui/core/styles";
import ClosedCaption from "@material-ui/icons/ClosedCaption";
import DeviceHub from "@material-ui/icons/DeviceHub";
import EditIcon from "@material-ui/icons/Edit";
import SpeedDial from "@material-ui/lab/SpeedDial";
import SpeedDialAction from "@material-ui/lab/SpeedDialAction";
import SpeedDialIcon from "@material-ui/lab/SpeedDialIcon";
import React from "react";
import { FINAL_CPJ_ROUTING, INITIAL_CPJ_ROUTING } from "../../Constants";
import AdminUpdateUI from "../adminUpdateEditorial/AdminUpdateUI";
import AdminUpdateReworkUI from "../adminUpdateRework/AdminUpdateReworkUI";
import CutChitUI from "../cutChit/CutChitUI";
import notify, { ERROR } from "../alerts/notifier";
import CPJJoint from "./CPJJoint";

const INIT_JOINT_KEY = "IJK";
const UPDATE_WELD_PROC_KEY = "UWPK";
const ADMIN_UPDATE_EDITORIAL_KEY = "AUE";
const ADMIN_UPDATE_REWORK_KEY = "AUR";

const useStyles = makeStyles(theme => ({
  speedDial: {
    position: "fixed",
    bottom: theme.spacing(30),
    right: theme.spacing(2)
    // fontSize: "16px"
  }
}));

const useTTStyles = makeStyles(theme => ({
  //Only use one of the below for overriding MUI speed dial tooltip styling.  If both left in then warnings/errors will show up.

  //Use in combo with toolTipOpen flag disabled/off.  Will override tooltip styling
  // tooltip: {
  //   width: "100px",
  //   color: "darkblue",
  //   fontWeight: "bold",
  //   fontSize: "16px",
  // },

  //Use below in combo with tooltipOpen flag for speed dial action
  staticTooltipLabel: {
    width: "110px",
    color: "darkblue",
    fontWeight: "bold",
    fontSize: "16px"
  }
}));

const AdminSpeedDial = ({
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  nextJob, //Not CPJ "current routing".  It is the routing from the DXC Service nextJob field.   Applies to SWSS joints e.g.  Structural
  routings, //This is NOT the CPJ current routings.  It is the routings from the DXC Service call on the XREF.
  userInfo,
  handleSubmit,
  currentRoutingCPJ,
  info,
  comments,
  weldProcedures,
  ebGatherAllData
}) => {
  const joint = new CPJJoint(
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

  function handleClick(e, operation) {
    e.preventDefault();
    if (operation == ADMIN_UPDATE_EDITORIAL_KEY) {
      // alert("Admin Update Selected!");
    }
    else if (operation == INIT_JOINT_KEY) {
      // alert("Initialize Joint");
      joint.initJoint();
    } else if (operation == UPDATE_WELD_PROC_KEY) {
      // alert("Update Weld Procedures");
      joint.updateWeldProcedures_DXCS("W");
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
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),

          name: "Admin Update Editorial",
          operation: ADMIN_UPDATE_EDITORIAL_KEY
        },
        {
          icon: (
            <AdminUpdateReworkUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
            />
          ),
          name: "Admin Update Rework",
          operation: ADMIN_UPDATE_REWORK_KEY
        },
        { icon: <ClosedCaption />, name: "Cut Chit", operation: "CC" },
        { icon: <DeviceHub />, name: "Initialize Joint", operation: INIT_JOINT_KEY }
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
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),
          name: "Admin Update Editorial",
          operation: ADMIN_UPDATE_EDITORIAL_KEY
        },
        {
          icon: (
            <AdminUpdateReworkUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
            />
          ),
          name: "Admin Update Rework",
          operation: ADMIN_UPDATE_REWORK_KEY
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
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
            />
          ),
          name: "Admin Update Editorial",
          operation: ADMIN_UPDATE_EDITORIAL_KEY
        },
        {
          icon: (
            <AdminUpdateReworkUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
            />
          ),
          name: "Admin Update Rework",
          operation: ADMIN_UPDATE_REWORK_KEY
        },
        {
          icon: (
            <CutChitUI
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRoutingCPJ}
              nextJob={nextJob}
              routings={routings}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
            />
          ),
          name: "Cut Chit",
          operation: "CC"
        },
        {
          icon: <DeviceHub />,
          name: "Update Weld Procedures",
          operation: UPDATE_WELD_PROC_KEY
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
            tooltipOpen
            classes={ttClasses} //Use in combo with persistant tooltipOpen flag
            // TooltipClasses={ttClasses}  //Use in combo with toolTipOpen flag disabled/off.  Will override tooltip styling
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
