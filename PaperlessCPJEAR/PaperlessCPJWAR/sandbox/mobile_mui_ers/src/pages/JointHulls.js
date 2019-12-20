import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import TextField from "@material-ui/core/TextField";
import axios from "axios";
import React, { Component } from "react";
import JointHullCard from "./JointHullCard";

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1)
  },
  input: {
    display: "none"
  }
}));

class JointHulls extends Component {
  constructor(props) {
    super(props);
    this.state = {
      jointSearchEntry: "",
      allJointHulls: ""
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.getAllJointHullRecords = this.getAllJointHullRecords.bind(this);
    this.fetchMyInfo = this.fetchMyInfo.bind(this);
  }

  fetchMyInfo(getRoutingPath) {
    let self = this;

    axios
      .get(getRoutingPath)
      .then(function(response) {
        console.log(response.data);
        self.getAllJointHullRecords(response.data);
      })
      .catch(function(error) {
        if (error.response) {
          self.showAlert(error);
        }
      });
  }

  showAlert = error => {
    window.alert(error);
  };

  getAllJointHullRecords(jd) {
    this.setState({ allJointHulls: jd.data });
  }

  handleChange(event) {
      console.log(event.target.value)
    this.setState({jointSearchEntry: event.target.value });
    console.log(this.props.jointSearchEntry)
  }

  handleSubmit(event) {
    const getRoutingPath = "/PPLSCPJ/rest/getAllJointHulls";
    this.fetchMyInfo(getRoutingPath);
    event.preventDefault();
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
          Use the backend MMAP WebService - getAllJointHulls
        </Typography>
        

        <Button
          onClick={this.handleSubmit}
          color="primary"
          variant="outlined"
          margin="-10px 10px"
        >
          Find Joint Hulls
        </Button>

        <br/>

        <TextField
                    required
                    id="outlined-required"
                    label="Hull Number"
                    margin="normal"
                    variant="outlined"
                    defaultValue={this.state.jointSearchEntry}
                    onChange={this.handleChange}
                />

        <br />
        <JointHullCard jsonJointDataAll={this.state.allJointHulls}
        userEntry={this.state.jointSearchEntry}/>
      </React.Fragment>
    );
  }
}

export default JointHulls;
