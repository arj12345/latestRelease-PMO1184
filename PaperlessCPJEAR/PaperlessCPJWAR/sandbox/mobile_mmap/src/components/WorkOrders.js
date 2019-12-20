import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import axios from "axios";
import React, { Component } from "react";
import WorkOrderCard from "./WorkOrderCard";

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1)
  },
  input: {
    display: "none"
  }
}));


class WorkOrders extends Component {

  constructor(props) {
    super(props);
    this.state = {
      userEntry: "",
      allJSONRecords: ""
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
        // console.log(response.data);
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
    this.setState({ allJSONRecords: jd.data });
  }

  handleChange(event) {
    this.setState({userEntry: event.target.value });
  }

  handleSubmit(event) {
    const getRoutingPath = '/PPLSCPJ/rest/getAllOrderStatus'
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
          Use the backend MMAP WebService - getAllOrderStatus
        </Typography>
        

        <Button
          onClick={this.handleSubmit}
          color="primary"
          variant="outlined"
          margin="-10px 10px"
        >
          Find Work Orders
        </Button>

        <br/>

        <TextField
                    required
                    id="outlined-required"
                    label="Order/CC/Completed Date"
                    margin="normal"
                    variant="outlined"
                    defaultValue={this.state.userEntry}
                    onChange={this.handleChange}
                />

        <br />
        
        {/* <WorkOrderCard allJSONRecords={allRecords} userEntry={this.state.userEntry}/> */}
        <WorkOrderCard allJSONRecords={this.state.allJSONRecords} userEntry={this.state.userEntry}/>
      </React.Fragment>
    );
  }
}

export default WorkOrders;
