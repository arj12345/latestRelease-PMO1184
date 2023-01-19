import {
  Box,
  CircularProgress,
  Container,
  Toolbar,
  Grid,
  Typography
} from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React, { useRef, useState, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import ERSAlerts from "../components/alerts/ERSAlerts";
import Comments from "../components/comments/Comments";
import AdminSpeedDial from "../components/customShared/AdminSpeedDial";
import Signatures from "../components/routings/Signatures";
import MechBCI from "../components/mechBCI/MechBCI";
import Routings from "../components/routings/Routings";
import RoutingsSummary from "../components/routings/RoutingsSummary";
import RoutingsTimeLine from "../components/routings/RoutingsTimeLine";
import SideNav from "../components/SideNav";
import SignatureDrawer from "../components/sign/SignatureDrawer";
import SignContentManager from "../components/sign/SignContentManager";
import SignFAB from "../components/sign/SignFAB";
import PrintPDFReport from "../components/pdfReports/PrintPDFReport";
import HistoryPreviousSequences from "../components/xrefHistory/HistoryPreviousSequences";
import WeldProcedures from "../components/weldProcedures/WeldProcedures";
import SimpleErrorPage from "./SimpleErrorPage";
import { TURN_ON_SIGN_DRAWER_STOPS } from "../Configs";
import { P2, P2_FINAL_NDT, POLY, INITIAL_CPJ_ROUTING } from "../Constants";
import { INIT_ALLOWED_BAY_STATUS } from "../constants/PolyConstants";
import { paperlessProcessType, poly, cpjP2, allLEADTypes, polyOrLead } from "../components/helpers/processTypeCheck";
import { jfpTypes } from "../components/helpers/nextJobChecks";
import notify, { ERROR } from "../components/alerts/notifier";
import ThicknessSummary from "../components/thicknessSummary/ThicknessSummary";
import RelatedXREFs from "../components/sign/finalSignOffERS/POLY/RelatedXREFs";
import InformationMainTabs from "../components/importantInfo/InformationMainTabs";
import PMIViewsMain from "../components/pmi/PMIViewsMain";
import AttachmentsMain from "../components/attachments/AttachmentsMain";

export default function Dashboard({ xref, propsData, handleSubmit, fetchMyInfoOQE, updateOverrides }) {

  const infoRef = useRef();
  const routingsRef = useRef();
  const commentsRef = useRef();
  const weldProceduresRef = useRef();
  const thicknessSummaryRef = useRef();
  const mechJointRef = useRef();

  const history = useHistory();

  const [drawerState, setOpenSignDrawer] = useState(false); //Signature Drawer initialize to false when Dashboard first opens.
  const [isTrainingOutOfDate, setIsTrainingOutOfDate] = useState(false) //Put this state variable here so at the signFAB level we can determine if trainings are out of date and pass that into the sign drawer components
  const [openValidationReport, setOpenValidationReport] = React.useState(false)

  const [toggleWarningAlert, setToggleWarningAlert] = useState(); //Default is to not hide this warning.  Alert will be dismissive.

  if (!xref && !propsData.xrefLoading && !propsData.pplsLoading && propsData.extraDetails && propsData.bayDesignReqs) {
    history.push("/Mobile_ERS/");
  }

  // Use effect with its second parameter being [] acts the same as componentDidMount in class components
  useEffect(() => {
    handleSubmit(xref);
  }, []);


  // const workActivitySignAuthorized = () => {
  //   let isQualified = false;
  //   //For P2 this validation is only needed for FINAL NDT routing
  //   if (propsData.currentRouting === P2_FINAL_NDT) {
  //     if (propsData.workActivityQuals) {
  //       const waq = propsData.workActivityQuals;
  //       //First check if this user does not exist in the PQS DB.
  //       const badge = waq.isqualifiedoutput ? waq.isqualifiedoutput.inputbadge : null;

  //       if (badge !== null) {
  //         waq.isqualifiedoutput && waq.isqualifiedoutput.isqualifiedlist && waq.isqualifiedoutput.isqualifiedlist.map(isQual => {

  //           // console.log("PQS Qual ID: " + isQual.qualid)
  //           // console.log("PQS isQualified: " + isQual.isqualified)

  //           //If either of the 2 checks VTP and SSP311 pass for this user then allow authorization.
  //           if (isQual.isqualified) {
  //             isQualified = true;
  //           }
  //         })

  //       }
  //     }
  //   }

  //   return isQualified;
  // };

  //Function to pass down to children comp to handle open and close of signatures.
  const openCloseSignDrawer = () => {
    
   console.group(`Sign Details`);
  //  console.log(console);
   //console.clear();
   console.log(`%cProcess Type is ${propsData.processType}`, 'color: #fff; background: #1e90ff; padding: 4px')
   console.table(propsData)
   console.groupEnd()


    let listOfUnSats = [];  //Default is empty,  This will only get populated if processType is POLY and related XREFS are lower level and "U" or unsat.  
    // If this is a POLY xref then check to see if any related xrefs are still not SOLD.  Prevent sign if listOfUnSats is not empty.
    if (poly(propsData.processType) || allLEADTypes(propsData.processType)) {
      const rx = new RelatedXREFs(propsData)
      listOfUnSats = rx.getRelatedXREFsUNSAT();
    }

    // if (!workActivitySignAuthorized() && !propsData.isCPJSuperUser && propsData.currentRouting === P2_FINAL_NDT && TURN_ON_SIGN_DRAWER_STOPS) {
    //   notify("You are not qualified IAW MDD-01464 to perform FVT", ERROR);
    // }
    if(poly(propsData.processType) && propsData.bayDesignReqs && propsData.bayDesignReqs.polyInstallReq && propsData.bayDesignReqs.polyInstallReq.bayStatus !== INIT_ALLOWED_BAY_STATUS && TURN_ON_SIGN_DRAWER_STOPS) {
      notify(`Bay Status needs to be at ${INIT_ALLOWED_BAY_STATUS} to proceed`, ERROR)
    }
    else if (poly(propsData.processType) && propsData.bayDesignReqs && !propsData.bayDesignReqs.polyInstallReq && propsData.bayDesignReqs.includes("ERROR:") && TURN_ON_SIGN_DRAWER_STOPS) {
      notify(propsData.bayDesignReqs, ERROR)
    }
    else if ((poly(propsData.processType) || allLEADTypes(propsData.processType)) && propsData.relatedXREFS.includes("ERROR:") && TURN_ON_SIGN_DRAWER_STOPS) {
      notify(propsData.relatedXREFS, ERROR)
    }
    else if ((poly(propsData.processType) || allLEADTypes(propsData.processType)) && listOfUnSats.length > 0 && TURN_ON_SIGN_DRAWER_STOPS) {  //Only on POLY and LEAD XREFS if there are related XREFS with lower status level that are still not SOLD then do not allow sign drawer to appear. Notify user of error with a list of Unsat XREFs
      notify(`Prior shielding lines are not complete for bay: ${listOfUnSats}`, ERROR);
    }
    else {
      // We ONLY want to call the signature service if we are not on a P2 joint. If it is P2, this service has no value to us
      if (propsData.processType === "Other" && !propsData.oqeData) {
        fetchMyInfoOQE(xref)
      }


      setOpenSignDrawer(!drawerState); //toggle
    }
  };

  if (propsData.errorOnXREFSearch) {
    return (
      <>
        <Container style={{ marginTop: "100px" }}>
          <Link to="/Mobile_ERS/">
            <Home fontSize="large" />
            <Typography variant="h6" color="secondary" gutterBottom>
              Go back home (Click Here)
            </Typography>
          </Link>
          <SimpleErrorPage responseCode={propsData.responseCode} />
        </Container>
      </>
    );
  }

  return (
    // May need to revisit. Created a background grey that is the full size, and also one that expands with the components
    <div style={{ backgroundColor: "#ecf0f1", height: "100vh" }}>
      <div style={{ backgroundColor: "#ecf0f1" }}>
        <Toolbar>
          <SideNav
            xref={propsData.xref}
            seq={propsData.sequence}
            jointNum={propsData.jointNum}
            hull={propsData.hull}
            drawing={propsData.drawing}
            rev={propsData.rev}
            nextJob={propsData.nextJob}
            commentsRef={commentsRef}
            infoRef={infoRef}
            routingsRef={routingsRef}
            weldProceduresRef={weldProceduresRef}
            thicknessSummaryRef={thicknessSummaryRef}
            mechJointRef={mechJointRef}
            mechJoint={propsData.mechJoint}
            currentRouting={propsData.currentRouting}
            currentLayer={propsData.currentLayer}
            processType={propsData.processType}
            info={propsData.Info}
          />
          {!propsData.xrefLoading && !propsData.pplsLoading && propsData.extraDetails && propsData.bayDesignReqs ? (

            // console.table(propsData),

            //Sign and action item button is 56pixels, make right margin wide enough to help avoid cropping issue with material ui tables.
            <Container
              display="flex"
              maxWidth={false}
              style={{ marginRight: "40px" }}
            >
              <Grid container spacing={1}>

                <Grid item xs={3}>
                  <RoutingsSummary
                    routingsSummary={propsData && propsData.ebGatherAllData && propsData.ebGatherAllData.routingsSummary}
                    processType={propsData.processType}
                    stopLightStatus={propsData.stopLightStatus}
                    bayDesignReqs={propsData.bayDesignReqs}
                    currentLayer={propsData.currentLayer}
                  />
                </Grid>
                <Grid item xs={9}>
                  <>
                    {paperlessProcessType(propsData.processType) &&
                      <Signatures
                        xref={propsData.xref}
                        xrefSequence={propsData.sequence}
                        processType={propsData.processType}
                        currentRouting={propsData.currentRouting}
                        cpjSignatures={propsData.cpjSignatures}
                      />
                    }
                  </>
                </Grid>
              </Grid>
              <RoutingsTimeLine
                routingsSummary={propsData && propsData.ebGatherAllData && propsData.ebGatherAllData.routingsSummary}
                processType={propsData.processType}
                currentRouting={propsData.currentRouting}
                stopLightStatus={propsData.stopLightStatus}

              />
              <div ref={infoRef}>
                <InformationMainTabs
                  xref={propsData.xref}
                  processType={propsData.processType}
                  Info={propsData.Info}
                  InfoExtra={propsData.extraDetails}
                  bayDesignReqs={propsData.bayDesignReqs}
                  stopLightStatus={propsData.stopLightStatus}
                />
              </div>
              <>
              {propsData.attachments &&
                <AttachmentsMain
                  xref={propsData.xref}
                  sequence={propsData.sequence}
                  processType={propsData.processType}
                  routingType={propsData.currentRouting}
                  Info={propsData.Info}
                  InfoExtra={propsData.extraDetails}
                  bayDesignReqs={propsData.bayDesignReqs}
                  stopLightStatus={propsData.stopLightStatus}
                  userInfo={propsData.userInfo}
                  handleSubmit={handleSubmit}
                  isAuthorizedForAttDelete={propsData.isAuthorizedForAttDelete}
                  isAuthorizedForAttAdd={propsData.isAuthorizedForAttAdd}
                  attachments={propsData.attachments}
                />
              }
              </>
              <>
                <PMIViewsMain
                  xref={propsData.xref}
                  processType={propsData.processType}
                  Info={propsData.Info}
                  InfoExtra={propsData.extraDetails}
                  bayDesignReqs={propsData.bayDesignReqs}
                  stopLightStatus={propsData.stopLightStatus}
                  toggleWarningAlert={toggleWarningAlert}
                  setToggleWarningAlert={setToggleWarningAlert}
                />
              </>
              <div ref={routingsRef}>
                <Routings routings={propsData.routings} />
              </div>
              <div ref={commentsRef}>
                <Comments
                  comments={propsData.comments}
                  userInfo={propsData.userInfo}
                  ebGatherAllData={propsData.ebGatherAllData}
                  xref={propsData.xref}
                  xrefSequence={propsData.sequence}
                  handleSubmit={handleSubmit}
                  commentsRef={commentsRef}
                  jointType={propsData.processType}
                  setOpenSignDrawer={setOpenSignDrawer}
                />
              </div>
              {poly(propsData.processType) &&
                (
                  <div ref={thicknessSummaryRef}>
                    <ThicknessSummary
                      thicknessSummaryData={propsData.thicknessSummaryData}
                    />
                  </div>
                )
              }
              {!polyOrLead(propsData.processType) &&
                (
                  <div ref={weldProceduresRef}>
                    <WeldProcedures
                      weldProcedures={propsData.weldProcedures}
                      xref={propsData.xref}
                      handleSubmit={handleSubmit}
                      setOpenSignDrawer={setOpenSignDrawer}
                    />
                  </div>
                )
              }
              <div ref={mechJointRef}>
                <MechBCI mechJoint={propsData.mechJoint} />
              </div>
            </Container>
          ) : (
              <Container>
                <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
                  <CircularProgress style={{ color: "#3498db" }} />
                </Box>
                <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                  Loading....
              </Box>
              </Container>
            )}{" "}
          {drawerState && (
            <SignatureDrawer
              content={
                <SignContentManager
                  oqeData={propsData.oqeData}
                  userInfo={propsData.userInfo}
                  ebGatherAllData={propsData.ebGatherAllData}
                  xref={propsData.xref}
                  xrefSequence={propsData.sequence}
                  processType={propsData.processType}
                  hull={propsData.hull}
                  jointNumber={propsData.jointNum}
                  drawingRev={propsData.rev}
                  handleSubmit={handleSubmit}
                  nextJob={propsData.nextJob}
                  Info={propsData.Info}
                  infoCPJDetails={propsData.extraDetails}
                  weldProcedures={propsData.weldProcedures}
                  openCloseSignDrawer={openCloseSignDrawer}
                  currentLayer={propsData.currentLayer}
                  currentRouting={propsData.currentRouting}
                  ersRoutings={propsData.routings}
                  cpjSignatures={propsData.cpjSignatures}
                  isJointButtWeld={propsData.isJointButtWeld}
                  isCPJSuperUser={propsData.isCPJSuperUser}
                  dxcNextJob={propsData.dxcNextJob}
                  dxcCPJStatus={propsData.dxcCPJStatus}
                  oqeLoading={propsData.oqeLoading}
                  foremanCode={propsData.extraDetails ? propsData.extraDetails.foremanCode : ""}
                  leadTrade={propsData.extraDetails ? propsData.extraDetails.leadTrade : ""}
                  workOrder={propsData.extraDetails ? propsData.extraDetails.order : ""}
                  stopLightStatus={propsData.stopLightStatus}
                  thicknessSummaryData={propsData.thicknessSummaryData}
                  bayDesignReqs={propsData.bayDesignReqs}
                  relatedXREFS={propsData.relatedXREFS}
                  isTrainingOutOfDate={isTrainingOutOfDate}
                  setOpenValidationReport={setOpenValidationReport}
                  overrides={propsData.overrides}
                  requiredValidations={propsData.requiredValidations}
                  specialConditions={propsData.specialConditions}
                  heatNumbers={propsData.heatNumbers}
                  allSeqSignatures={propsData.allSeqSignatures}
                />
              }
              openCloseSignDrawer={openCloseSignDrawer}
            />
          )}
        </Toolbar>

        {
          !propsData.xrefLoading && !propsData.pplsLoading
            && propsData.extraDetails
            ? (
              <SignFAB
                openCloseSignDrawer={openCloseSignDrawer}
                currentRouting={propsData.currentRouting}
                ersStatus={propsData.extraDetails.openStatus}
                cpjStatus={propsData.extraDetails.cpjStatus}
                nextJob={propsData.nextJob}
                requiredValidations={propsData.requiredValidations}
                userInfo={propsData.userInfo}
                setIsTrainingOutOfDate={setIsTrainingOutOfDate}
                setOpenValidationReport={setOpenValidationReport}
                openValidationReport={openValidationReport}
                drawerState={drawerState}
                overrides={propsData.overrides}
                isCPJSuperUser={propsData.isCPJSuperUser}
              />
            ) : null}

        {!propsData.xrefLoading && propsData.extraDetails && (paperlessProcessType(propsData.processType)) && (!jfpTypes(propsData.nextJob)) && <PrintPDFReport allJSONData={propsData} />}

        {!propsData.xrefLoading && propsData.extraDetails && (paperlessProcessType(propsData.processType)) && (!jfpTypes(propsData.nextJob)) &&  <HistoryPreviousSequences allJSONData={propsData} />}

        {
          !propsData.xrefLoading &&
          !propsData.pplsLoading &&
          propsData.extraDetails &&
          propsData.bayDesignReqs &&
          (paperlessProcessType(propsData.processType)) &&
          <AdminSpeedDial
            allJSONData={propsData}
            xref={propsData.xref}
            xrefSequence={propsData.sequence}
            processType={propsData.processType}
            hull={propsData.hull}
            jointNumber={propsData.jointNum}
            nextJob={propsData.nextJob}
            routings={propsData.routings}
            userInfo={propsData.userInfo}
            handleSubmit={handleSubmit}
            currentRouting={propsData.currentRouting}
            info={propsData.extraDetails}
            comments={propsData.comments}
            weldProcedures={propsData.weldProcedures}
            ebGatherAllData={propsData.ebGatherAllData}
            isCPJSuperUser={propsData.isCPJSuperUser}
            cpjSignatures={propsData.cpjSignatures}
            isJointButtWeld={propsData.isJointButtWeld}
            dxcNextJob={propsData.dxcNextJob}
            dxcCPJStatus={propsData.dxcCPJStatus}
            stopLightStatus={propsData.stopLightStatus}
            bayDesignReqs={propsData.bayDesignReqs}
            overrides={propsData.overrides}
            updateOverrides={updateOverrides}
            specialConditions={propsData.specialConditions}
          />
        }
        
        {/* {propsData.Info && !propsData.pplsLoading && propsData.extraDetails && propsData.bayDesignReqs  && (console.clear(), console.log(`%cProcess Type is ${propsData.processType}`, 'color: #fff; background: #1e90ff; padding: 4px'), console.table(propsData))} */}

        <ERSAlerts />
      </div>
    </div>
  );
}
