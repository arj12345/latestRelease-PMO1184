import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import styled from "styled-components";
import ActivateTesting from "../components/debugLive/ActivateTesting";
import JointAndHullSearch from "../components/JointAndHullSearch";
import JointAndHullSearchExpanded from "../components/JointAndHullSearchExpanded";
import UserInfo from "../components/UserInfo";
import XREF from "../components/XREF";
import Feather from "../images/Feather.svg";

const useStyles = makeStyles({
  root: {
    width: "30rem"
  },
  bgc: {
    padding: 0,
    margin: 0,
    backgroundColor: "#103859",
    height: "100vh"
  },
  logo: {
    height: "5.5rem",
    width: 114
  }
});

const Home = props => {
  const classes = useStyles();

  return (
    <div className={classes.bgc}>
      <Grid container justifyContent="center" style={{ paddingTop: "5%" }}>
        <img
          src={Feather}
          style={{ marginLeft: "2.5%", width: "150px", height: "5.5rem" }}
          alt="homePageLogo"
        />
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
        for and hit the "enter" key
      </Typography>

      <Grid container justifyContent="center" style={{ paddingTop: "15px" }}>
        <XREF handleChange={props.handleChange} />
      </Grid>

      <Typography
        align="center"
        style={{ paddingTop: "20px", color: "#BDC3C7" }}
      >
        OR
      </Typography>

      <Grid container justifyContent="center" style={{ paddingTop: "25px" }}>
        <JointAndHullSearch
          handleSubmit={props.handleSubmit}
          setXREFState={props.setXREFState}
        />
        <JointAndHullSearchExpanded
          handleSubmit={props.handleSubmit}
          setXREFState={props.setXREFState}
        />
      </Grid>
      <Grid container justifyContent="center" style={{ paddingTop: "500px" }}>
        <ActivateTesting />
      </Grid>
    </div>
  );
};

export default Home;
