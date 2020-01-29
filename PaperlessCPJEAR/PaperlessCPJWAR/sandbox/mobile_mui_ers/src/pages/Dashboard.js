import React from "react";
import Comments from "./Comments";
import InformationPage from "./InformationPage";
import Routings from "./Routings";
import { Divider, Box, Grid } from "@material-ui/core/";
import { Link } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import SideNav from "../components/SideNav";

const goHome = () => {
  location.href = "./Mobile_MUI_ERS/";
};

export default function Dashboard({ propsData }) {
  // const { propsData} = props;

  return (
    <>
      <Box style={{ marginLeft: "100px"}}>
        <Grid
          container
          direction="column"
          style={{ height: "100%", width: "100%" }}
        >
          <Grid container>
            <li>
              <Link to="/Mobile_MUI_ERS/">Home</Link>
            </li>
          </Grid>

          <Grid container>
            <InformationPage propsData={propsData} />
          </Grid>

          <Grid container>
            <Routings routings={propsData.routings} />
          </Grid>
 
          <Grid container>
            <Comments
              commentsSection={propsData.commentsSection}
              commentEntry={propsData.commentEntry}
              xref={propsData.xref}
            />
          </Grid> 
        </Grid>
      </Box>
      <SideNav />
    </>
  );
}
