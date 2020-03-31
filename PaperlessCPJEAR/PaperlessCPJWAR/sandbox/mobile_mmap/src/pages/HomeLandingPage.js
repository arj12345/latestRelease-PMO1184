import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { Component } from "react";

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1)
  },
  input: {
    display: "none"
  }
}));

class HomeLandingPage extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <React.Fragment>
        <br />
        <Typography
          component="h1"
          variant="h5"
          align="center"
          color="primary"
          gutterBottom
        >
          Welcome to MMAP Next Generation, Do you wish to submit a job to be
          processed?
        </Typography>
      </React.Fragment>
    );
  }
}

export default HomeLandingPage;
