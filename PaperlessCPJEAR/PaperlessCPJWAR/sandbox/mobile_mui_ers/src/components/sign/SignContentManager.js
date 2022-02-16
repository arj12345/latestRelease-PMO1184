import React from "react";
import ResignSignatureAlert from "./ResignSignatureAlert";
import SignatureContent from "./SignatureContent";
import SignatureContentCPJ from "./SignatureContentCPJ";
import SignatureContentCPJ_AU from "./SignatureContentCPJ_AU";
import SignatureContentPolyLead from "./SignatureContentPolyLead";
import { P2 } from "../../Constants";
import { allLEADTypes } from '../helpers/processTypeCheck';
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
  relatedXREFS
}) => {

  console.log(`Sign Drawer Check for is Butt Weld Joint (WB) ${isJointButtWeld}`)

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

  //List of all signatures for this xref/seq.  If we find a Pending "P" sign for this routing then we know this is a administrative update
  // Editoral, Rework or Cut Chit scenario.
  const pendingSign = cpjSignatures && (processType === P2 || processType === "POLY" || allLEADTypes(processType)) ? findPendingSigns() : 0;

  if ((processType === P2 || processType === "POLY" || allLEADTypes(processType)) && pendingSign.length > 0) {
    console.log(
      "Corrective Signer=" + pendingSign[0].signature.correctiveSignerId
    );
    console.log(
      "Corrective Signer Badge=" +
      pendingSign[0].signature.correctiveSignerBadge
    );
    console.log("Admin Sign Type=" + pendingSign[0].signature.adminSignType);
    console.log(
      "Current SS User/badge " + userInfo.surname.toUpperCase() + "/" + userInfo.badge
    );

    console.log("Pendings: " + pendingSign);

    // console.log("Pending Length: " + pendingSign.length)

    //Validate that the current user from SS is the same person by badge as the required corrective signer.
    if (pendingSign[0].signature.correctiveSignerBadge !== userInfo.badge && !isCPJSuperUser) {
      //for superuser allow to sign otherwise show alert
      return (
        <ResignSignatureAlert
          pendingSign={pendingSign[0]}
          openCloseSignDrawer={openCloseSignDrawer}
        />
      );

    }
  }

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

  const content =
    (processType === "P2") ? (
      pendingSign.length > 0 ? (
        <SignatureContentCPJ_AU
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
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
          pendingSign={pendingSign}
          cpjSignatures={cpjSignatures}
          Info={Info}
          infoCPJDetails={infoCPJDetails}
          isCPJSuperUser={isCPJSuperUser}
          weldProcedures={weldProcedures}
          isJointButtWeld={isJointButtWeld}
          dxcNextJob={dxcNextJob}
          dxcCPJStatus={dxcCPJStatus}
          foremanCode={foremanCode}
          leadTrade={leadTrade}
          workOrder={workOrder}
        />
      ) : (
          <SignatureContentCPJ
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
          />
        )
    ) : (processType === "POLY"  || allLEADTypes(processType)) ? (
      <SignatureContentPolyLead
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
        leadExclusionOfInspection={"1, 2, 3, 4*"}
      />
    ) : (
          !oqeLoading
            ? (
              <SignatureContent
                oqeData={oqeData}
                xref={xref}
                handleSubmit={handleSubmit}
                nextJob={nextJob}
                openCloseSignDrawer={openCloseSignDrawer}
                correctionFactor={checkForCorrectionFactor()}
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

  return <>{content}</>;
};



export default SignContentManager;
