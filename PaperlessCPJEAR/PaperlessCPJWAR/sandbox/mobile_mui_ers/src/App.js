import { CircularProgress } from "@material-ui/core/";
import axios from "axios";
import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import "./App.css";
import { EBDT_BASE } from "./Constants";

//For Testing progress indicator delay
// const Home = React.lazy(
//   () =>
//     new Promise((resolve, reject) =>
//       setTimeout(() => resolve(import("./pages/Home")), 2000)
//     )
// );

const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const UserInfo = lazy(() => import("./components/UserInfo"));

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      // ssUserInfo: [{firstName: null, lastName: null, jobTitle: null}],
      firstName: null,
      lastName: null,
      jobTitle: null,
      routings: null,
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
    // this.fetchMyInfo = this.fetchMyInfo.bind(this);
  }

  componentDidMount() {
    const userInformation = "/rest_ejb/was.1/user/personInfo";

    let self = this;

    if (this.state.userInfoResponse == undefined) {
      axios
        .get(userInformation)
        .then(function(response) {
          // console.log(response);
          self.setUserInformation(response.data);
        })
        .catch(function(error) {
          console.log(error);
        });
    }
  }

  setUserInformation = jsonData => {
    this.setState({ firstName: jsonData.givenname });
    this.setState({ lastName: jsonData.surname });
    this.setState({ jobTitle: jsonData.title });
  };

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
    }

    {
      jsonData200.routings
        ? this.setState({ routings: jsonData200.routings })
        : null;
    }
  };

  fetchMyInfo(getRoutingPath) {
    let self = this;
    console.log("XREF web service call Started!!");

    axios
      .get(getRoutingPath)
      .then(function(response) {
        self.setXREFData(response.data);
        self.setState({ responseCode: response.status });

        const { showXREFSearch } = self.state;
        self.setState({
          showXREFSearch: !showXREFSearch
        });
        console.log("XREF web service call finished!!");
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
    const getRoutingPath = EBDT_BASE + "/rest/ersso/" + this.state.xref;
    this.fetchMyInfo(getRoutingPath);
    event.preventDefault();
  }

  handleKeyDown(event) {
    if (event.keyCode === 13) {
      // console.log("enter");
      const getRoutingPath = EBDT_BASE + "/rest/ersso/" + this.state.xref;
      this.fetchMyInfo(getRoutingPath);
      event.preventDefault();
    }
  }

  nla;

  render() {
    return (
      <Router>
        <Suspense
          fallback={
            <>
              <CircularProgress color="secondary" />
            </>
          }
        >
          <Switch>
            <Route path="/Mobile_MUI_ERS/">
              <Home
                propsData={this.state}
                handleChange={this.handleChange}
                handleKeyDown={this.handleKeyDown}
                handleSubmit={this.handleSubmit}
              />
            </Route>
            <Route path="/Dashboard">
              <Dashboard propsData={this.state} />
            </Route>
          </Switch>
        </Suspense>
      </Router>
    );
  }
}

export default App;
