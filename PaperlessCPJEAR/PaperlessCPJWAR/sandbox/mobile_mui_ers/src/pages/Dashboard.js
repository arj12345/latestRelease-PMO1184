import { Toolbar } from "@material-ui/core";
import { Box, CircularProgress, Container } from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React, { useRef } from "react";
import { Link, useHistory} from "react-router-dom";
import Comments from "../components/comments/Comments";
import Information from "../components/importantInfo/Information";
import MechBCI from "../components/mechBCI/MechBCI";
import Routings from "../components/routings/Routings";
import SideNav from "../components/SideNav";
import WeldProcedures from "../components/weldProcedures/WeldProcedures";
import SimpleErrorPage from "./SimpleErrorPage";
import SignFullScreenDialog from "../components/sign/SignFullScreenDialog";
import ERSAlerts from "../components/alerts/ERSAlerts";
import { SUCCESS, WARNING, ERROR } from "../components/alerts/notifier";
import notify from "../components/alerts/notifier";

const goHome = () => {
  location.href = "./PPLSCPJ/";
};

export default function Dashboard({ propsData, handleSubmit, setLoadingState}) {
  // console.log(propsData);

  const infoRef = useRef();
  const routingsRef = useRef();
  const commentsRef = useRef();
  const weldProceduresRef = useRef();
  const mechJointRef = useRef();

  const history = useHistory();

  console.log("Routed to DashBoard Component")
  console.log(history)
  // console.log(propsData)
  // console.log(propsData.oqeData);
  // console.log(propsData.xrefLoading);
  
  if (propsData.errorOnXREFSearch) {
    return (
      <>
        <Container>
          <Link to="/PPLSCPJ/">
            <Home fontSize="large" />
          </Link>
          <SimpleErrorPage responseCode={propsData.responseCode} />
        </Container>
      </>
    );
  }

  return (
    <>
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
        />
        
        {!propsData.xrefLoading ? (
          <Container fixed maxWidth="xl">
          <div ref={infoRef}>
            <Information Info={propsData.Info} />
          </div>
          <div ref={routingsRef}>
            <Routings routings={propsData.routings} />
          </div>
          <div ref = {commentsRef}>
            <Comments 
              comments={propsData.comments}
              xref={propsData.xref}
              handleSubmit={handleSubmit}
            />
          </div>
          <div ref={weldProceduresRef}>
            <WeldProcedures weldProcedures={propsData.weldProcedures} xref={propsData.xref} handleSubmit={handleSubmit} setLoadingState={setLoadingState}/>
          </div>
          <div ref = {mechJointRef}>
            <MechBCI mechJoint={propsData.mechJoint}/>
          </div>
          </Container>
        ) : (
          <Container fixed maxWidth="xl">
            <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
              <CircularProgress color="secondary" />
            </Box>
            <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
              Loading....
            </Box>
          </Container>
        )}
      </Toolbar>

      {!propsData.oqeLoading && !propsData.xrefLoading ? (
      <Box style={{marginLeft: "10%"}}>
        <SignFullScreenDialog oqeData={propsData.oqeData} xref={propsData.xref} handleSubmit={handleSubmit} nextJob={propsData.nextJob}/>
      </Box>
      ) : null}

      <ERSAlerts />
    </>
  );
}
