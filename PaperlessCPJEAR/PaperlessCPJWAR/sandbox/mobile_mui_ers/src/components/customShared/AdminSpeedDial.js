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

const useStyles = makeStyles(theme => ({
  speedDial: {
    position: "fixed",
    bottom: theme.spacing(10),
    right: theme.spacing(2)
  }
}));

const actions = [
  { icon: <SupervisorAccount />, name: "Admin Update", operation: "AU" },
  { icon: <ClosedCaption />, name: "Cut Chit", operation: "CC" },
  { icon: <DeviceHub />, name: "Update Weld Procedures", operation: "UWP" }
];

const AdminSpeedDial = ({
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  userInfo,
  handleSubmit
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
  const [open, setOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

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
      alert("Admin Update Selected!");
    } else if (operation == "CC") {
      alert("Cut Chit Selected");
    } else if (operation == "UWP") {
      //   alert('Update Weld Procedures');
      //   jointToInit.getCurrentRoutingFromRoutingsSummaryTable();
      jointToInit.initJoint();
    }
    setOpen(!open); // to close the speed dial, remove this line if not needed.
  }

  return (
    <div className={classes.speedDial}>
      <SpeedDial
        ariaLabel="CPJ SpeedDial Administrator Functions"
        // className={classes.speedDial}
        hidden={hidden}
        direction="left"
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
            onClick={e => {
              handleClick(e, action.operation);
            }}
          />
        ))}
      </SpeedDial>
    </div>
  );
};

export default AdminSpeedDial;
