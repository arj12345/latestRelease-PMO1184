import { Toolbar } from "@material-ui/core";
import { Box, Container} from "@material-ui/core/";
import React from "react";
import { Link } from "react-router-dom";
import SideNav from "../components/SideNav";
import Information from "./Information";
import Comments from "./Comments";
import Routings from "./Routings";

const goHome = () => {
  location.href = "./Mobile_MUI_ERS/";
};

export default function Dashboard({ propsData }) {

  console.log(propsData)

  return (
    <>
      <Toolbar>
        <SideNav />
        {/* <Box style={{ marginTop: "10%", marginLeft: "5%" }}> */}
        {/* <Container style={{ marginTop: "5%", marginLeft: "1%" }}> */}
        <Container fixed maxWidth='xl'>
          
          <li>
            <Link to="/Mobile_MUI_ERS/">Home</Link>
          </li>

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
