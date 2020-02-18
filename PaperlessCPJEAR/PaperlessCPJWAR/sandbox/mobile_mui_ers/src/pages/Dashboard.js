import { Toolbar } from "@material-ui/core";
import { Box, CircularProgress, Container } from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import SideNav from "../components/SideNav";
import Comments from "../components/comments/Comments";
import Information from "../components/importantInfo/Information";
import Routings from "../components/routings/Routings";
import SimpleErrorPage from "./SimpleErrorPage";
import IconButton from '@material-ui/core/IconButton';
import scrollToComponent from 'react-scroll-to-component';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import WeldProcedures from "../components/weldProcedures/WeldProcedures";
import MechBCI from "../components/mechBCI/MechBCI";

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
              comments={propsData.commentsSection}
              commentEntry={propsData.commentEntry}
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
    </>
  );
}
