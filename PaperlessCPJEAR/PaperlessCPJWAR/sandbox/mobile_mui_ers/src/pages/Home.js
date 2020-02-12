import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import styled from "styled-components";
import UserInfo from "../components/UserInfo";
import XREF from "../components/XREF";
import SGFeather from "../images/SGFeather.png";
import Feather from '../images/Feather.svg';
import { CardMedia, SvgIcon } from '@material-ui/core';

const HomePageStyle = styled.div`
    background: blue,
    height: "100vh"
`;

const useStyles = makeStyles({
  root: {
    width: 500,
  },
  bgc: {
    backgroundColor: "#103859",
    height: "100vh"
  },
  logo: {
    height: 138,
    width: 114,
  }
});

const Home = props => {
  const classes = useStyles();
  return (
    <div className={classes.bgc}>
      <Grid container justify="center" style={{ paddingTop: "200px" }}>
        <img src={SGFeather} alt="homePageLogo" />
        {/* <CardMedia className={classes.logo} image={Feather} component="svg"/> */}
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
        for.
      </Typography>

      <Grid container justify="center" style={{ paddingTop: "15px" }}>
        <XREF
          propsData={props.propsData}
          handleChange={props.handleChange}
          handleKeyDown={props.handleKeyDown}
          handleSubmit={props.handleSubmit}
        />
      </Grid>
    </div>
  );
};

export default Home;
