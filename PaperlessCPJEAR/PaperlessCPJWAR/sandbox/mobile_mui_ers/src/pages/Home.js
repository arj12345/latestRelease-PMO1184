import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import styled from "styled-components";
import ActivateTesting from "../components/testing/ActivateTesting";
import JointAndHullSearch from "../components/JointAndHullSearch";
import UserInfo from "../components/UserInfo";
import XREF from "../components/XREF";
import Feather from "../images/Feather.svg";

const HomePageStyle = styled.div`
    background: blue,
    height: "100vh"
`;

const useStyles = makeStyles({
  root: {
    width: 500
  },
  bgc: {
    padding: 0,
    margin: 0,
    backgroundColor: "#103859",
    height: "100vh"
  },
  logo: {
    height: 138,
    width: 114
  }
});

const Home = props => {
  const classes = useStyles();

  return (
    <div className={classes.bgc}>
      <Grid container justify="center" style={{ paddingTop: "5%" }}>
        <img src={Feather} style={{ marginLeft: "2.5%" }} alt="homePageLogo" />
      </Grid>
      <Typography align="center" style={{ paddingTop: "20px", color: "white" }}>
        <UserInfo
          firstName={props.propsData.firstName}
          lastName={props.propsData.lastName}
          jobTitle={props.propsData.jobTitle}
        />
      </Typography>

      <Typography
        align="center"
        style={{ paddingTop: "20px", color: "#BDC3C7" }}
      >
        To begin, enter the XREF of the record you would like to review and sign
        for and hit ENTER
      </Typography>

      <Grid container justify="center" style={{ paddingTop: "15px" }}>
        <XREF
          handleChange={props.handleChange}
          // handleXREFAction={handleXREFAction}
        />
      </Grid>

      <Typography
        align="center"
        style={{ paddingTop: "20px", color: "#BDC3C7" }}
      >
        OR
      </Typography>

      <Grid container justify="center" style={{ paddingTop: "25px" }}>
        <JointAndHullSearch
          handleSubmit={props.handleSubmit}
          setXREFState={props.setXREFState}
        />
      </Grid>
      <Grid container justify="center" style={{ paddingTop: "500px" }}>
        <ActivateTesting />
      </Grid>
    </div>
  );
};

export default Home;
