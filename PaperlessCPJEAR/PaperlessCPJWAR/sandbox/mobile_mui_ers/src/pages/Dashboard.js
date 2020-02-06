import { Toolbar } from "@material-ui/core";
import { Box, CircularProgress, Container } from "@material-ui/core/";
import Home from "@material-ui/icons/Home";
import React from "react";
import { Link } from "react-router-dom";
import SideNav from "../components/SideNav";
import Comments from "./Comments";
import Information from "./Information";
import Routings from "./Routings";
import SimpleErrorPage from "./SimpleErrorPage";

const goHome = () => {
  location.href = "./Mobile_MUI_ERS/";
};

export default function Dashboard({ propsData }) {
  // console.log(propsData);

  if (propsData.errorOnXREFSearch) {
    return (
      <>
        <Container>
          <Link to="/Mobile_MUI_ERS/">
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
        />
        {!propsData.xrefLoading ? (
          <Container fixed maxWidth="xl">
            <Information Info={propsData.Info} />

            <Routings routings={propsData.routings} />

            <Comments
              comments={propsData.commentsSection}
              commentEntry={propsData.commentEntry}
              xref={propsData.xref}
            />
          </Container>
        ) : (
          <Container fixed maxWidth="xl">
            <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
              <CircularProgress color="secondary" />
            </Box>
          </Container>
        )}
      </Toolbar>
    </>
  );
}
