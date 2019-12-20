import IconButton from "@material-ui/core/IconButton";
import InputBase from "@material-ui/core/InputBase";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import SearchIcon from "@material-ui/icons/Search";
import { withStyles } from "@material-ui/styles";
import axios from "axios";
import React, { Component } from "react";
import XREFInfoPage from "../pages/XREFInfoPage";

const useStyles = makeStyles(theme => ({
  root: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center",
    width: 200
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1
  },
  iconButton: {
    padding: 10
  },
  divider: {
    height: 28,
    margin: 4
  }
}));

class XREF extends Component {
  constructor(props) {
    super(props);
    this.state = {
      workOrder: "",
      xref: "31T7D",
      sequence: "",
      hull: "",
      drawing: "",
      drawingRev: "",
      jointNumber: "",
      nextJob: "",
      weldSpec: "",
      part1: "",
      part2: "",
      responseCode: "Unknown"
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.fetchMyInfo = this.fetchMyInfo.bind(this);
  }

  setXREFData = jsonData200 => {
    // console.log(jsonData200);

    this.setState({ xref: jsonData200.xref });
    this.setState({ sequence: jsonData200.sequence });
    this.setState({ jointNumber: jsonData200.jointNum });
    this.setState({ hull: jsonData200.hull });
    this.setState({ drawing: jsonData200.drawing });
    this.setState({ drawingRev: jsonData200.rev });
    this.setState({ nextJob: jsonData200.nextJob });
    this.setState({ weldSpec: jsonData200.Info.weldSpec });
    this.setState({ part1: jsonData200.Info.part1 });
    this.setState({ part2: jsonData200.Info.part2 });

    const weldProcSize = jsonData200.weldProcs.length;

    let weldProcedures = "";

    if (weldProcSize > 0) {
      for (var i = 0; i < weldProcSize; i++) {
        weldProcedures = weldProcedures + jsonData200.weldProcs[i].wp_consum;
      }
    }
  };

  fetchMyInfo(getRoutingPath) {
    let self = this;

    axios
      .get(getRoutingPath)
      .then(function(response) {
        self.setXREFData(response.data);
        self.setState({ responseCode: response.status });
      })
      .catch(function(error) {
        // console.log(error);
        self.setState({ responseCode: error });
      });
  }

  handleChange(event) {
    this.setState({ xref: event.target.value });
    // console.log(event.target.value);
  }

  handleSubmit(event) {
    const getRoutingPath = "/rest/ersso/" + this.state.xref;

    this.fetchMyInfo(getRoutingPath);
    event.preventDefault();
  }

  render() {
    const { classes } = this.props;

    return (
      <React.Fragment>
        <Paper component="form" className={classes.root}>
          <InputBase
            className={classes.input}
            placeholder=" Search XREF"
            inputProps={{ "aria-label": "Search XREF" }}
            defaultValue={this.state.xref}
            onChange={this.handleChange}
          />
          <IconButton
            type="submit"
            onClick={this.handleSubmit}
            className={classes.iconButton}
            aria-label="search"
          >
            <SearchIcon />
          </IconButton>
          <XREFInfoPage propsData={this.state} />
        </Paper>
      </React.Fragment>
    );
  }
}

// XREF.propTypes = {
//   classes: PropTypes.object.isRequired
// };

export default withStyles(useStyles)(XREF);
