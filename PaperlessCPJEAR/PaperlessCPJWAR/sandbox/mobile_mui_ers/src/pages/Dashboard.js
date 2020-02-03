import { Toolbar } from "@material-ui/core";
import { Box, CircularProgress, Container } from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React from "react";
import { Link } from "react-router-dom";
import SideNav from "../components/SideNav";
import Comments from "./Comments";
import Information from "./Information";
import Routings from "./Routings";

const goHome = () => {
  location.href = "./Mobile_MUI_ERS/";
};

export default function Dashboard({ propsData }) {
  console.log(propsData);

  if (!propsData.xrefLoaded) {
    return (
      <>
        <Link to="/Mobile_MUI_ERS/">
          <Home fontSize="large" />
        </Link>
        <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
          <CircularProgress color="secondary" />
        </Box>
      </>
    );
  }

  return (
    <>
      <Toolbar>
        <SideNav xref={propsData.xref} seq={propsData.sequence} jointNum={propsData.jointNum} hull={propsData.hull} drawing={propsData.drawing} rev={propsData.rev} nextJob={propsData.nextJob}/>
        {/* <Box style={{ marginTop: "10%", marginLeft: "5%" }}> */}
        {/* <Container style={{ marginTop: "5%", marginLeft: "1%" }}> */}
        <Container fixed maxWidth="xl">
          <Link to="/Mobile_MUI_ERS/">
            {" "}
            <Home fontSize="large" />
          </Link>

          <Information Info={propsData.Info} />

          <Routings routings={propsData.routings} />

          <Comments
            comments={propsData.commentsSection}
            commentEntry={propsData.commentEntry}
            xref={propsData.xref}
          />
        </Container>
      </Toolbar>
    </>
  );
}
