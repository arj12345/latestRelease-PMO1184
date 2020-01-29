import React from "react";
import Comments from "./Comments";
import InformationPage from "./InformationPage";
import Routings from "./Routings";
import { Divider, Box, Grid } from "@material-ui/core/";
import { Link } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import SideNav from "../components/SideNav";
import { Toolbar } from '@material-ui/core';

const goHome = () => {
  location.href = "./Mobile_MUI_ERS/";
};

export default function Dashboard({ propsData }) {
  // const { propsData} = props;

  return (
    <>
      
      <Toolbar>
          <SideNav />
          <Box>
            <li>
              <Link to="/Mobile_MUI_ERS/">Home</Link>
            </li>

            <InformationPage propsData={propsData} />

            <Routings routings={propsData.routings} />
      
            <Comments
              commentsSection={propsData.commentsSection}
              commentEntry={propsData.commentEntry}
              xref={propsData.xref}
            />
            </Box>
      
            </Toolbar>
    </>
  );
}
