import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import { useHistory } from "react-router-dom";
import styled from "styled-components";
import UserInfo from "../components/UserInfo";
import XREF from "../components/XREF";
import SGFeather from "../images/SGFeather.png";
import {HOMEPAGE_XREF_SEARCH_ID} from "../Constants";

const HomePageStyle = styled.div`
    background: blue,
    height: "100vh"
`;

const useStyles = makeStyles({
  root: {
    width: 500
  },
  bgc: {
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

  const history = useHistory();

  const handleXREFAction = event => {

    // console.log("KeyDown Entered:" + event.mouseDown)
    console.log(event.target.id + " Fired!!");

    if (event.keyCode === 13 || event.target.id === HOMEPAGE_XREF_SEARCH_ID) {
      // console.log("Enter Keyed In!!");

      props.handleSubmit();

      history.push("/Dashboard");
    }
  };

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
          handleXREFAction={handleXREFAction}
        />
      </Grid>
    </div>
  );
};

export default Home;
