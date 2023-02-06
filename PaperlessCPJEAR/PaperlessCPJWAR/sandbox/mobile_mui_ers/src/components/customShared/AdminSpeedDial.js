import { makeStyles } from "@material-ui/core/styles";
import DeviceHub from "@material-ui/icons/DeviceHub";
import EditIcon from "@material-ui/icons/Edit";
import SpeedDial from "@material-ui/lab/SpeedDial";
import SpeedDialAction from "@material-ui/lab/SpeedDialAction";
import SpeedDialIcon from "@material-ui/lab/SpeedDialIcon";
import React from "react";
import { FINAL_CPJ_ROUTING, INITIAL_CPJ_ROUTING, JFP1, JFP2, P1, P2, POLY } from "../../Constants";
import AdminUpdateUI from "../adminUpdateEditorial/AdminUpdateUI";
import OverridesPage from "../overridesManagement/OverridesPage";
import AdminUpdateReworkUI from "../adminUpdateRework/AdminUpdateReworkUI";
import notify, { ERROR, SUCCESS, WARNING } from "../alerts/notifier";
import CutChitUI from "../cutChit/CutChitUI";
import { allCPJ, polyOrLead } from "../helpers/processTypeCheck";
import ConvertPPLSToDesktop from "./ConvertPPLSToDesktop";
import CPJJoint from "./CPJJoint";
import PolyLeadXREF from "./PolyLeadXREF";

const INIT_JOINT_KEY = "IJK";
const UPDATE_WELD_PROC_KEY = "UWPK";
const ADMIN_UPDATE_EDITORIAL_KEY = "AUE";
const ADMIN_UPDATE_REWORK_KEY = "AUR";
const OVERRIDES_MANAGEMENT_KEY = "OVM";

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
  allJSONData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  nextJob, //Not CPJ "current routing".  It is the routing from the DXC Service nextJob field.   Applies to SWSS joints e.g.  Structural
  routings, //This is NOT the CPJ current routings.  It is the routings from the DXC Service call on the XREF.
  userInfo,
  handleSubmit,
  currentRouting,
  info,
  comments,
  weldProcedures,
  ebGatherAllData,
  isCPJSuperUser,
  cpjSignatures,
  isJointButtWeld,
  dxcNextJob,
  dxcCPJStatus,
  stopLightStatus,
  bayDesignReqs,
  overrides,
  updateOverrides,
  specialConditions,
}) => {

  const joint = new CPJJoint(
    xref,
    xrefSequence,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit,
    info,
    ebGatherAllData,
    specialConditions,
    info,
  );

  const polyOrLeadXREF = new PolyLeadXREF(
    xref,
    xrefSequence,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit,
    info,
    bayDesignReqs,
    ebGatherAllData,
    specialConditions,
  );

  const classes = useStyles();
  const ttClasses = useTTStyles();
  const [open, setOpen] = React.useState(false);
  const [openPopUp, setOpenPopUp] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [actions, setActions] = React.useState([]);
  const cpjStatus = getCPJStatus()
  const nextJobDefined = getNextJob()
  const ersStatus = getERSStatus()

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    setActions(determineActions());
  }, [cpjSignatures]);

  const handleVisibility = () => {
    setHidden(prevHidden => !prevHidden);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  function handleClick(e, operation, handleSubmit) {
    e.preventDefault();
    if (operation == ADMIN_UPDATE_EDITORIAL_KEY) {
      // alert("Admin Update Selected!");
    }
    else if (operation == INIT_JOINT_KEY) {

      if (polyOrLead(processType)) {
        polyOrLeadXREF.initialize().then((response) => {
          handleSubmit(xref);
          if (response.includes("ERROR:")) {
            notify(`Initialize ${processType} Completed with errors - ` + response, ERROR);
          }
          else {
            notify(`Initialize ${processType} Completed - ` + response, SUCCESS);
          }
        }).catch(error => { notify(error.toString(), ERROR); })
      } else if (allCPJ(processType)) {

        joint.initialize().then((response) => {

          const responseMessage = response.data ? response.data.status.description : response;

          handleSubmit(xref);
          response.data ?
            notify(`Initialize Joint (PrintCPJ Card) Completed - ${responseMessage}`, SUCCESS)
            : notify(`Initialize Joint (PrintCPJ Card) Completed - ${responseMessage}`, WARNING)
        }).catch(error => {
          handleSubmit(xref);
          notify(error.toString(), ERROR);
        })
      }
    } else if (operation == UPDATE_WELD_PROC_KEY) {
      joint.updateWeldProcedures_DXCS("W");
    }
    else if (operation == JFP1 || operation == JFP2 || operation == "Desktop") {
      if (openPopUp === false) {
        openDialog()
      }
    }
    setOpen(!open); // to close the speed dial, remove this line if not needed.
  }

  function getCPJStatus() {
    let cpjStatus = ""
    if (info.cpjStatus !== undefined) {
      cpjStatus = info.cpjStatus
    }
    return cpjStatus.trim()
  }

  function getERSStatus() {
    let ersStatus = ""
    if (info.openStatus !== undefined) {
      ersStatus = info.openStatus
    }
    return ersStatus.trim()
  }

  function getNextJob() {
    let nextJobDefined = ""
    if (nextJob !== undefined) {
      nextJobDefined = nextJob
    }
    return nextJobDefined.trim()
  }

  function openDialog() {
    setOpenPopUp(true)
  }
  function closeDialog() {
    setOpenPopUp(false)
  }

  function lengthCheck(data) {

    let length = 0
    if (data !== undefined && data !== null) {
      length = data.length
    }
    return length
  }

  function getConvertToDesktop() {
    if (
      isCPJSuperUser &&
      nextJobDefined !== JFP1 &&
      nextJobDefined !== JFP2 &&
      nextJobDefined !== "NONWELD" &&
      nextJobDefined !== "" &&
      lengthCheck(comments) === 0 &&
      lengthCheck(cpjSignatures) === 0
    ) {
      if ((processType === POLY || processType.startsWith("LEAD")) && xrefSequence === "01") {
        return ({
          icon: (
            <ConvertPPLSToDesktop
              xref={xref}
              xrefSequence={xrefSequence}
              openDialog={openPopUp}
              closeDialog={closeDialog}
              handleSubmit={handleSubmit}
              processType={processType}
              ebGatherAllData={ebGatherAllData}
            />
          ),
          name: "Convert To Desktop",
          operation: "Desktop"
        })
      }
      else if (processType !== POLY && !processType.startsWith("LEAD")) {
        return ({
          icon: (
            <ConvertPPLSToDesktop
              xref={xref}
              xrefSequence={xrefSequence}
              openDialog={openPopUp}
              closeDialog={closeDialog}
              handleSubmit={handleSubmit}
              processType={processType}
              ebGatherAllData={ebGatherAllData}
            />
          ),
          name: "Convert To Desktop",
          operation: "Desktop"
        })
      }
    }

  }

  function getCutChit() {
    if (processType === P1 || processType === P2 || processType === "Other" || processType === "Unknown") {
      if (nextJobDefined === JFP1 || nextJobDefined === JFP2 ||
        cpjStatus !== INITIAL_CPJ_ROUTING) {
        return ({
          icon: (
            < CutChitUI
              allJSONData={allJSONData}
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRouting}
              nextJob={nextJob}
              routings={routings}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              cpjComments={ebGatherAllData ? ebGatherAllData.comments : null}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
              jointNumber={jointNumber}
              hull={hull}
              isJointButtWeld={isJointButtWeld}
              stopLightStatus={stopLightStatus}
              overallData={
                ebGatherAllData ? ebGatherAllData.overallData : null
              }
              bayDesignReqs={bayDesignReqs}
              specialConditions={specialConditions}
              overrides={overrides}
            />
          ),
          name: "Cut Chit",
          operation: "CC"
        })
      }
    }
    else if (processType === POLY) {
      if (currentRouting !== INITIAL_CPJ_ROUTING) {
        return ({
          icon: (
            < CutChitUI
              allJSONData={allJSONData}
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRouting}
              nextJob={nextJob}
              routings={routings}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              cpjComments={ebGatherAllData ? ebGatherAllData.comments : null}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
              jointNumber={jointNumber}
              hull={hull}
              isJointButtWeld={isJointButtWeld}
              stopLightStatus={stopLightStatus}
              overallData={
                ebGatherAllData ? ebGatherAllData.overallData : null
              }
              bayDesignReqs={bayDesignReqs}
            />
          ),
          name: "Cut Chit",
          operation: "CC"
        })
      }
    }
    else if (processType === "LEADF1" || processType === "LEADP1" || processType === "LEADL3"
      || processType === "LEADF4" || processType === "LEADC4" || processType === "LEADB4" || processType === "LEADL6") {
      if (currentRouting !== INITIAL_CPJ_ROUTING) {
        return ({
          icon: (
            < CutChitUI
              allJSONData={allJSONData}
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRouting}
              nextJob={nextJob}
              routings={routings}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              cpjComments={ebGatherAllData ? ebGatherAllData.comments : null}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
              jointNumber={jointNumber}
              hull={hull}
              isJointButtWeld={isJointButtWeld}
              stopLightStatus={stopLightStatus}
              overallData={
                ebGatherAllData ? ebGatherAllData.overallData : null
              }
              bayDesignReqs={bayDesignReqs}
            />
          ),
          name: "Cut Chit",
          operation: "CC"
        })
      }
    }

  }

  function getAdminUpdateRework() {
    if (
      nextJobDefined !== JFP1
      && nextJobDefined !== JFP2
      && cpjStatus !== "SOLD"
      && ersStatus !== "SOLD"
      && currentRouting !== "FILE RT FILM PACKS") {
      return (
        {
          icon: (
            <AdminUpdateReworkUI
              allJSONData={allJSONData}
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRouting}
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              cpjComments={ebGatherAllData ? ebGatherAllData.comments : null}
              weldProcedures={weldProcedures}
              joint={joint}
              routingsSummary={
                ebGatherAllData ? ebGatherAllData.routingsSummary : null
              }
              jointNumber={jointNumber}
              hull={hull}
              dxcNextJob={dxcNextJob}
              dxcCPJStatus={dxcCPJStatus}
              stopLightStatus={stopLightStatus}
              overallData={
                ebGatherAllData ? ebGatherAllData.overallData : null
              }
              bayDesignReqs={bayDesignReqs}
              specialConditions={specialConditions}
            />
          ),
          name: "Admin Update Rework",
          operation: ADMIN_UPDATE_REWORK_KEY
        }
      )
    }

  }
  function getAdminUpdateEditorial() {
    if (nextJobDefined !== JFP1
      && nextJobDefined !== JFP2
      && cpjStatus !== "SOLD"
      && ersStatus !== "SOLD"
      && currentRouting !== "FILE RT FILM PACKS") {
      return (
        {
          icon: (
            <AdminUpdateUI
              allJSONData={allJSONData}
              xref={xref}
              xrefSequence={xrefSequence}
              processType={processType}
              currentRouting={currentRouting}
              nextJob={nextJob}
              userInfo={userInfo}
              handleSubmit={handleSubmit}
              info={info}
              comments={comments}
              cpjComments={ebGatherAllData ? ebGatherAllData.comments : null}
              weldProcedures={weldProcedures}
              jointNumber={jointNumber}
              hull={hull}
              dxcNextJob={dxcNextJob}
              dxcCPJStatus={dxcCPJStatus}
              stopLightStatus={stopLightStatus}
              overallData={
                ebGatherAllData ? ebGatherAllData.overallData : null
              }
              bayDesignReqs={bayDesignReqs}
            />
          ),

          name: "Admin Update Editorial",
          operation: ADMIN_UPDATE_EDITORIAL_KEY
        }
      )
    }

  }

  function getOverridesManagement() {
    return (
      {
        icon: (
          <OverridesPage
            allJSONData={allJSONData}
            xref={xref}
            xrefSequence={xrefSequence}
            processType={processType}
            userInfo={userInfo}
            handleSubmit={handleSubmit}
            overrides={overrides}
            updateOverrides={updateOverrides}
          />
        ),

        name: "Manage Overrides",
        operation: OVERRIDES_MANAGEMENT_KEY
      }
    )
  }

  function getInitializeJoint() {
    if (cpjStatus === INITIAL_CPJ_ROUTING || currentRouting === INITIAL_CPJ_ROUTING) {
      return (
        { icon: <DeviceHub />, name: "Initialize Joint", operation: INIT_JOINT_KEY }
      )
    }
  }

  function getUpdateWeldProcedures() {
    if (processType === P2) {
      if (
        nextJobDefined !== JFP1
        && nextJobDefined !== JFP2
        && cpjStatus !== "SOLD"
        && cpjStatus !== INITIAL_CPJ_ROUTING
        && currentRouting !== INITIAL_CPJ_ROUTING
        && currentRouting !== FINAL_CPJ_ROUTING) {
        return (
          {
            icon: <DeviceHub />,
            name: "Update Weld Procedures",
            operation: UPDATE_WELD_PROC_KEY
          }
        )
      }
    }
  }




  const determineActions = () => {
    const totalActions = [
      getOverridesManagement(),
      getAdminUpdateEditorial(),
      getAdminUpdateRework(),
      getCutChit(),
      getInitializeJoint(),
      getUpdateWeldProcedures(),
      getConvertToDesktop()
    ]

    const newActions = []

    for (let i = 0; i < totalActions.length; i++) {
      if (totalActions[i] !== undefined) {
        newActions.push(totalActions[i])
      }
    }
    return newActions
  };

  return (
    <>
      <SpeedDial
        ariaLabel="CPJ SpeedDial Administrator Functions"
        className={classes.speedDial}
        hidden={hidden}
        // direction="left"
        icon={<SpeedDialIcon openIcon={<EditIcon />} />}
        // onBlur={handleClose}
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
              handleClick(e, action.operation, handleSubmit);
            }}
            style={{ paddingTop: "20px" }}
          />
        ))}
      </SpeedDial>
    </>
  );
};

export default AdminSpeedDial;
