import {
  Box,
  CircularProgress,
  Container,
  Toolbar,
  Grid
} from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React, { useRef, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import ERSAlerts from "../components/alerts/ERSAlerts";
import Comments from "../components/comments/Comments";
import AdminSpeedDial from "../components/customShared/AdminSpeedDial";
import Information from "../components/importantInfo/Information";
import Signatures from "../components/routings/Signatures";
import MechBCI from "../components/mechBCI/MechBCI";
import Routings from "../components/routings/Routings";
import RoutingsSummary from "../components/routings/RoutingsSummary";
import SideNav from "../components/SideNav";
import SignatureDrawer from "../components/sign/SignatureDrawer";
import SignContentManager from "../components/sign/SignContentManager";
import SignFAB from "../components/sign/SignFAB";
import WeldProcedures from "../components/weldProcedures/WeldProcedures";
import SimpleErrorPage from "./SimpleErrorPage";

const goHome = () => {
  location.href = "./PPLSCPJ/";
};

export default function Dashboard({ propsData, handleSubmit }) {
  // console.log(propsData);

  const infoRef = useRef();
  const routingsRef = useRef();
  const commentsRef = useRef();
  const weldProceduresRef = useRef();
  const mechJointRef = useRef();

  const history = useHistory();

  const [drawerState, setOpenSignDrawer] = useState(false); //Signature Drawer initialize to false when Dashboard first opens.
  const [xrefReload, setXREFReload] = useState(propsData.xref); //Signature Drawer initialize to false when Dashboard first opens.

  //Function to pass down to children comp to handle open and close of signatures.
  const openCloseSignDrawer = () => {
    setOpenSignDrawer(!drawerState); //toggle
  };

  if (propsData.errorOnXREFSearch) {
    return (
      <>
        <Container>
          <Link to="/">
            <Home fontSize="large" />
          </Link>
          <SimpleErrorPage responseCode={propsData.responseCode} />
        </Container>
      </>
    );
  }

  if (!propsData.xref && !propsData.xrefLoading && !propsData.pplsLoading) {
    // alert("XREF Reload: " + xrefReload)
    history.push("/Home");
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
            mechJointRef={mechJointRef}
            mechJoint={propsData.mechJoint}
            // ebGatherAllData={propsData.ebGatherAllData}
            currentRouting={propsData.currentRoutingCPJ}
            currentWeldLayer={propsData.currentWeldLayer}
            processType={propsData.cpjJoint}
            // processType={"P2"} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
          />
          {!propsData.xrefLoading && !propsData.pplsLoading ? (
            //Sign and action item button is 56pixels, make right margin wide enough to help avoid cropping issue with material ui tables.
            <Container
              display="flex"
              maxWidth={false}
              style={{ marginRight: "40px" }}
            >
              {/* <Grid container spacing={spacing} style={{ paddingTop: "5%" }}> */}
              <Grid container spacing={3}>
                <Grid item xs={3}>
                  <div>
                    {propsData.ebGatherAllData ? (
                      <RoutingsSummary
                        routingsSummary={
                          propsData.ebGatherAllData.routingsSummary
                        }
                      />
                    ) : null}
                  </div>
                </Grid>
                <Grid item xs={9}>
                  <>
                    <Signatures
                      xref={propsData.xref}
                      xrefSequence={propsData.sequence}
                      processType={propsData.cpjJoint}
                      // processType={"P2"} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
                      currentRouting={propsData.currentRoutingCPJ}
                      cpjSignatures={propsData.cpjSignatures}
                    />
                  </>
                </Grid>
              </Grid>
              <div ref={infoRef}>
                <Information
                  Info={propsData.Info}
                  ebGatherAllData={propsData.ebGatherAllData}
                />
              </div>
              <div ref={routingsRef}>
                <Routings routings={propsData.routings} />
              </div>
              {/* <div ref={routingsRef}>
                <TablePage1/>
              </div> */}
              <div ref={commentsRef}>
                <Comments
                  comments={propsData.comments}
                  userInfo={propsData.userInfo}
                  ebGatherAllData={propsData.ebGatherAllData}
                  xref={propsData.xref}
                  xrefSequence={propsData.sequence}
                  handleSubmit={handleSubmit}
                  commentsRef={commentsRef}
                />
              </div>                  

              <div ref={weldProceduresRef}>
                <WeldProcedures
                  weldProcedures={propsData.weldProcedures}
                  xref={propsData.xref}
                  handleSubmit={handleSubmit}
                />
              </div>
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
          {drawerState ? (
            <SignatureDrawer
              content={
                <SignContentManager
                  oqeData={propsData.oqeData}
                  userInfo={propsData.userInfo}
                  ebGatherAllData={propsData.ebGatherAllData}
                  xref={propsData.xref}
                  xrefSequence={propsData.sequence}
                  processType={propsData.cpjJoint}
                  // processType={"P2"} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
                  hull={propsData.hull}
                  jointNumber={propsData.jointNum}
                  handleSubmit={handleSubmit}
                  nextJob={propsData.nextJob}
                  openCloseSignDrawer={openCloseSignDrawer}
                  currentWeldLayer={propsData.currentWeldLayer}
                  currentRoutingCPJ={propsData.currentRoutingCPJ}
                  cpjSignatures={propsData.cpjSignatures}
                />
              }
              openCloseSignDrawer={openCloseSignDrawer}
            />
          ) : null}
        </Toolbar>

        {!propsData.oqeLoading && !propsData.xrefLoading ? (
          <SignFAB
            openCloseSignDrawer={openCloseSignDrawer}
            currentRoutingCSP={propsData.currentRoutingCPJ}
          />
        ) : null}

        {!propsData.oqeLoading &&
        !propsData.xrefLoading &&
        propsData.userInfo ? (
          <AdminSpeedDial
            xref={propsData.xref}
            xrefSequence={propsData.sequence}
            processType={propsData.cpjJoint}
            // processType={"P2"} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
            hull={propsData.hull}
            jointNumber={propsData.jointNum}
            userInfo={propsData.userInfo}
            handleSubmit={handleSubmit}
            currentRoutingCPJ={propsData.currentRoutingCPJ}
            info={propsData.Info}
            comments={propsData.comments}
            weldProcedures={propsData.weldProcedures}
          />
        ) : null}

        <ERSAlerts />
      </div>
    </div>
  );
}
