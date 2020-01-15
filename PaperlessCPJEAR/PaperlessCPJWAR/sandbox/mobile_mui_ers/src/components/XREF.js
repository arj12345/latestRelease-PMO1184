import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import axios from "axios";
import React, { Component } from "react";
import XREFInfoPage from "../pages/XREFInfoPage";
import Comments from "../pages/Comments";
import TitleBar from "../components/TitleBar";

class XREF extends Component {
  constructor(props) {
    super(props);
    // this.state.commentsSection = {sequence: "", comment: ""}
    this.state = {
      // singleComment: [
      //   {
      //     id: "1",
      //     sequence: "",
      //     comment: "",
      //     date: "",
      //     name: "Nguyen",
      //     badge: "",
      //     dept: ""
      //   }
      // ],
      commentsSection: null,
      xref: "",
      sequence: "",
      hull: "",
      drawing: "",
      drawingRev: "",
      jointNumber: "",
      nextJob: "",
      leadTrade: "",
      workOrder: "",
      parentPart: "",
      systemType: "",
      quantity: "",
      jointDesignation: "",
      weldSpec: "",
      secondaryId: "",
      secIdPadExt: "",
      nqcnon: "",
      subSafe: "",
      dsssoc: "",
      part1: "",
      part2: "",
      part3: "",
      ic1: "",
      ic2: "",
      er1: "",
      er2: "",
      er3: "",
      er4: "",
      fr1: "",
      fr2: "",
      loc: "",
      sheet: "",
      zone: "",
      fillet1: "",
      fillet2: "",
      grindFlush: "",
      vtroot: "",
      vtfinal: "",
      mtroot: "",
      mtfinal: "",
      mtdelay: "",
      fiveXroot: "",
      fiveXfinal: "",
      ptroot: "",
      ptfinal: "",
      ut: "",
      rt: "",
      jsiRemarks1: "",
      jsiRemarks2: "",
      jsiRemarks3: "",
      additionalReq: "",
      responseCode: "Unknown",
      showXREFSearch: true
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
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
    this.setState({ leadTrade: jsonData200.Info.leadTrade });
    this.setState({ parentPart: jsonData200.Info.parentPart });
    this.setState({ systemType: jsonData200.Info.systemType });
    this.setState({ quantity: jsonData200.Info.quantity });
    this.setState({ jointDesignation: jsonData200.Info.jointDesignation });
    this.setState({ nqcnon: jsonData200.Info.nqcnon });
    this.setState({ subSafe: jsonData200.Info.subSafe });
    this.setState({ workOrder: jsonData200.Info.order });
    this.setState({ part1: jsonData200.Info.part1 });
    this.setState({ part2: jsonData200.Info.part2 });
    this.setState({ part3: jsonData200.Info.part3 });
    this.setState({ dsssoc: jsonData200.Info.dsssoc });
    this.setState({ ic1: jsonData200.Info.ic1 });
    this.setState({ er1: jsonData200.Info.er1 });
    this.setState({ fr1: jsonData200.Info.fr1 });
    this.setState({ fr2: jsonData200.Info.fr2 });
    this.setState({ loc: jsonData200.Info.loc });
    this.setState({ vtroot: jsonData200.Info.vtroot });
    this.setState({ vtfinal: jsonData200.Info.vtfinal });
    this.setState({ mtroot: jsonData200.Info.mtroot });
    this.setState({ mtfinal: jsonData200.Info.mtfinal });
    this.setState({ mtdelay: jsonData200.Info.mtdelay });
    this.setState({ fiveXroot: jsonData200.Info.fiveXroot });
    this.setState({ fiveXfinal: jsonData200.Info.fiveXfinal });
    this.setState({ ptroot: jsonData200.Info.ptroot });
    this.setState({ ptfinal: jsonData200.Info.ptfinal });
    this.setState({ sheet: jsonData200.Info.sheet });
    this.setState({ zone: jsonData200.Info.zone });
    this.setState({ fillet1: jsonData200.Info.fillet });
    this.setState({ fillet2: jsonData200.Info.fillet2 });
    this.setState({ grindFlush: jsonData200.Info.grindFlush });
    this.setState({ rt: jsonData200.Info.rt });
    this.setState({ ut: jsonData200.Info.ut });
    this.setState({ jsiRemarks1: jsonData200.Info.jsiRemarks1 });
    this.setState({ jsiRemarks2: jsonData200.Info.jsiRemarks2 });
    this.setState({ jsiRemarks3: jsonData200.Info.jsiRemarks3 });
    this.setState({ additionalReq: jsonData200.Info.additionalReq });

    if (jsonData200.comments != null) {
      this.setState({ commentsSection: jsonData200.comments });
      console.log("Comments WS " + jsonData200.comments.length)
    }
    console.log("Comments PROPS " + this.state.commentsSection.length)
  };

  fetchMyInfo(getRoutingPath) {
    let self = this;

    axios
      .get(getRoutingPath)
      .then(function(response) {
        self.setXREFData(response.data);
        self.setState({ responseCode: response.status });

        const { showXREFSearch } = self.state;
        self.setState({
          showXREFSearch: !showXREFSearch
        });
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

  handleKeyDown(event) {
    if (event.keyCode === 13) {
      // console.log("enter");
      const getRoutingPath = "/rest/ersso/" + this.state.xref;
      this.fetchMyInfo(getRoutingPath);
      event.preventDefault();
    }
  }

  render() {
    const { showXREFSearch } = this.state;

    if (showXREFSearch) {
      return (
        <React.Fragment>
          <br />
          <br />

          <FormControl variant="outlined">
            <InputLabel htmlFor="outlined-start-adornment">XREF</InputLabel>
            <OutlinedInput
              id="outlined-start-adornment"
              value={this.state.xref}
              onChange={this.handleChange}
              onKeyDown={this.handleKeyDown}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton edge="end" onClick={this.handleSubmit}>
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              }
              labelWidth={70}
            />
          </FormControl>

          <XREFInfoPage propsData={this.state} />
          <br />
          <Comments comments={this.state.commentsSection}  />
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          <XREFInfoPage propsData={this.state} />
          <Comments comments={this.state.commentsSection} />
        </React.Fragment>
      );
    }
  }
}

// XREF.propTypes = {
//   classes: PropTypes.object.isRequired
// };

export default XREF;
