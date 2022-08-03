import React from "react";
import ResignSignatureAlert from "./ResignSignatureAlert";
import SignatureContent from "./SignatureContent";
import SignatureContentCPJ from "./SignatureContentCPJ";
import SignatureContentP1 from "./P1/SignatureContentP1";
import SignatureContentPolyLead from "./SignatureContentPolyLead";
import { LEAD, LEADC4, LEADF1, LEADF4, LEADL3, LEADL6, LEADP1, MECHANICAL, NAVS, P1, P2, P3, POLY, LEADB4, MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants";
import { allLEADTypes } from '../helpers/processTypeCheck';
import axios from "axios";
import {
  Box,
  CircularProgress,
  Container,
  Toolbar,
  Grid,
  Typography
} from "@material-ui/core/";

//Wrapper manager component to divert to the correct sign off pages.  Currently we only need to support CPJ P2 joints
//and non CPJ joints such as structural joints which should be handled only using DXC web services.
//Additional CPJ joints will be added in future drops.  P1, P3, Mechanical, NAVS
const SignContentManager = ({
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  drawingRev,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  Info,
  infoCPJDetails,
  weldProcedures,
  oqeData,
  currentLayer,
  ersRoutings,
  cpjSignatures,
  currentRouting,
  isJointButtWeld,
  isCPJSuperUser,
  dxcNextJob,
  dxcCPJStatus,
  oqeLoading,
  foremanCode,
  leadTrade,
  workOrder,
  stopLightStatus,
  thicknessSummaryData,
  bayDesignReqs,
  relatedXREFS,
  isTrainingOutOfDate,
  setOpenValidationReport
}) => {

  React.useEffect(() => {
    checkForPendings()
  }, []);

  // console.log(`Sign Drawer Check for is Butt Weld Joint (WB) ${isJointButtWeld}`)

  const [overrideFound, setOverrideFound] = React.useState(false)
  const [pendingNoMatch, setPendingNoMatch] = React.useState(false) //if there is a pending sign and the current users badge does not match
  const [doneCheckingForPendings, setDoneCheckingForPendings] = React.useState(false)
  const [pendingSign, setPendingSign] = React.useState([])

  const findPendingSigns = () => {
    // console.log("Current Routing: " + currentRouting)

    //Filter out based on the current routing and if it is a Pending.
    const routingPendingSign = cpjSignatures.filter(
      signature =>
        signature.signature.routingType === currentRouting &&
        signature.signature.pending === "P"
    );

    //If there is a pending there should only be one at most for each routing.  Flag error notify if more than one Pending is returned?
    //notify(ERROR multiple Pendings for this routing)

    return routingPendingSign;
  };


  const checkForPendings = () => {
    //List of all signatures for this xref/seq.  If we find a Pending "P" sign for this routing then we know this is a administrative update
    // Editoral, Rework or Cut Chit scenario.
    const pendingSigns = cpjSignatures && (processType === P2 || processType === P1 || processType === "POLY" || allLEADTypes(processType)) ? findPendingSigns() : 0;

    setPendingSign(pendingSigns)

    if (pendingSigns.length > 0 && (processType === P2 || processType === P1 || processType === "POLY" || allLEADTypes(processType))) {
      console.log(
        "Corrective Signer=" + pendingSigns[0].signature.correctiveSignerId
      );
      console.log(
        "Corrective Signer Badge=" +
        pendingSigns[0].signature.correctiveSignerBadge
      );
      console.log("Admin Sign Type=" + pendingSigns[0].signature.adminSignType);
      console.log(
        "Current SS User/badge " + userInfo.surname.toUpperCase() + "/" + userInfo.badge
      );

      console.log("Pendings: " + pendingSigns);

      // console.log("Pending Length: " + pendingSign.length)

      //Validate that the current user from SS is the same person by badge as the required corrective signer.
      if (pendingSigns[0].signature.correctiveSignerBadge !== userInfo.badge && !isCPJSuperUser) {
        setPendingNoMatch(true)
        // if we are on a non structural case and there are pendings, and the badges dont match up, check for overrides
        doesOverrideExist()
      }
      else {
        // if we are on a non structural case and there are pendings, but the badges match up correctly, we are done
        setDoneCheckingForPendings(true)
      }
    }
    else {
      // if we are on a structural case we are done, no need to check pendings
      setDoneCheckingForPendings(true)
    }
  }

  const doesOverrideExist = () => {
    const wsURL = `${MOBILE_ERS_BASE}/getOverrides/${xref}/${xrefSequence}/${processType}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        const overrides = res;
        let i
        for (i of overrides) {
          console.log("Override")
          console.log(i)
          if (i.active === "Y" && i.id.badge === userInfo.badge && i.id.routingType === currentRouting && i.id.validationType === "EDITORIAL") {
            console.log("OVERRIDE FOUND!")
            setOverrideFound(true)
          }
        }
        // we are done after overrides have been checked for
        setDoneCheckingForPendings(true)
      },
        error => {
          if (error.response.data.message) {
            notify(error.response.data.message, ERROR);
          }
          else {
            notify(error.toString(), ERROR);
          }
        });
  };

  const checkForCorrectionFactor = () => {
    if (oqeData) {
      let i;
      for (i = 0; i < oqeData.length; i++) {
        if (oqeData[i] && oqeData[i].correctionFactor === "T") {
          return "T";
        }
      }
    }

    return "F";
  }

  const getSignDrawer = (processType) => {

    switch (processType) {
      case P1:
        return <SignatureContentP1
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
          cpjSignatures={cpjSignatures}
          xref={xref}
          xrefSequence={xrefSequence}
          processType={processType}
          hull={hull}
          jointNumber={jointNumber}
          drawingRev={drawingRev}
          handleSubmit={handleSubmit}
          nextJob={nextJob}
          openCloseSignDrawer={openCloseSignDrawer}
          currentLayer={currentLayer}
          Info={Info}
          infoCPJDetails={infoCPJDetails}
          weldProcedures={weldProcedures}
          isJointButtWeld={isJointButtWeld}
          isCPJSuperUser={isCPJSuperUser}
          dxcNextJob={dxcNextJob}
          dxcCPJStatus={dxcCPJStatus}
          foremanCode={foremanCode}
          leadTrade={leadTrade}
          workOrder={workOrder}
          pendingSign={pendingSign}
        />
      case P2:
        return <SignatureContentCPJ
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
          cpjSignatures={cpjSignatures}
          xref={xref}
          xrefSequence={xrefSequence}
          processType={processType}
          hull={hull}
          jointNumber={jointNumber}
          drawingRev={drawingRev}
          handleSubmit={handleSubmit}
          nextJob={nextJob}
          openCloseSignDrawer={openCloseSignDrawer}
          currentLayer={currentLayer}
          Info={Info}
          infoCPJDetails={infoCPJDetails}
          weldProcedures={weldProcedures}
          isJointButtWeld={isJointButtWeld}
          isCPJSuperUser={isCPJSuperUser}
          dxcNextJob={dxcNextJob}
          dxcCPJStatus={dxcCPJStatus}
          foremanCode={foremanCode}
          leadTrade={leadTrade}
          workOrder={workOrder}
          pendingSign={pendingSign}
          isTrainingOutOfDate={isTrainingOutOfDate}
          setOpenValidationReport={setOpenValidationReport}
        />
      case POLY:
      case LEAD:
      case LEADF1:
      case LEADP1:
      case LEADL3:
      case LEADC4:
      case LEADF4:
      case LEADB4:
      case LEADL6:
        return <SignatureContentPolyLead
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
          ersRoutings={ersRoutings}
          signatures={cpjSignatures}
          xref={xref}
          xrefSequence={xrefSequence}
          processType={processType}
          hull={hull}
          jointNumber={jointNumber}
          drawingRev={drawingRev}
          handleSubmit={handleSubmit}
          nextJob={nextJob}
          openCloseSignDrawer={openCloseSignDrawer}
          currentLayer={currentLayer}
          Info={Info}
          infoCPJDetails={infoCPJDetails}
          isCPJSuperUser={isCPJSuperUser}
          dxcNextJob={dxcNextJob}
          dxcCPJStatus={dxcCPJStatus}
          foremanCode={foremanCode}
          leadTrade={leadTrade}
          workOrder={workOrder}
          pendingSign={pendingSign}
          stopLightStatus={stopLightStatus}
          thicknessSummaryData={thicknessSummaryData}
          bayDesignReqs={bayDesignReqs}
          relatedXREFS={relatedXREFS}
        />

      default:
        return (
          !oqeLoading
            ? (
              <SignatureContent
                oqeData={oqeData}
                xref={xref}
                handleSubmit={handleSubmit}
                nextJob={nextJob}
                openCloseSignDrawer={openCloseSignDrawer}
                correctionFactor={checkForCorrectionFactor()}
                userInfo={userInfo}
              />
            ) : (
              <Container>
                <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
                  <CircularProgress style={{ color: "#3498db" }} />
                </Box>
                <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                  Loading....
        </Box>
              </Container>
            )
        );
        break;
    };
  }

  return (
    <>
      {
        //if the badge signing does not match the corrective signer badge field and there is no override
        //we already check if they are super user in the checkForPendings function, so we do not need to check here
        (doneCheckingForPendings && pendingNoMatch && !overrideFound) ?
          <ResignSignatureAlert
            pendingSign={pendingSign[0]}
            openCloseSignDrawer={openCloseSignDrawer}
          />
          :
          (doneCheckingForPendings && getSignDrawer(processType))
      }
    </>)
};



export default SignContentManager;
