import { Box, CircularProgress, Container} from "@material-ui/core/";
import axios from "axios";
import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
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
      Info: null,
      routings: null,
      comments: null,
      weldProcedures: null,
      //mech-bci
      mechJoint: null,
      oqeData: null,

      firstName: null,
      lastName: null,
      jobTitle: null,

      xrefLoading: false,
      oqeLoading: false,
      xrefLoaded: false,
      errorOnXREFSearch: false,
      responseCode: "Unknown"
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.setLoadingState = this.setLoadingState.bind(this);
    // this.fetchMyInfo = this.fetchMyInfo.bind(this);
  }

  componentDidMount() {
    const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";
    // const userInformation = "https://ebdtw-dev.ebnet.gdeb.com/rest_ejb/was.1/user/personInfo";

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

  setXREFData = json => {
    // console.log(json)
    this.setState({ xref: json.xref });
    this.setState({ sequence: json.sequence });
    this.setState({ hull: json.hull });
    this.setState({ drawing: json.drawing });
    this.setState({ rev: json.rev });
    this.setState({ jointNum: json.jointNum });
    this.setState({ nextJob: json.nextJob });

    //xref Info section
    {
      json.Info ? this.setState({ Info: json.Info }) : null;
    }

    //xref routings section
    {
      json.routings ? this.setState({ routings: json.routings }) : null;
    }

    //xref comments section
    {
      json.comments ? this.setState({ comments: json.comments }) : null;
    }

    //Weld Procures
    {
      json.weldProcs ? this.setState({ weldProcedures: json.weldProcs }) : null;
    }

    //Mech-BCI
    {
      json.mechJoint ? this.setState({ mechJoint: json.mechJoint }) : null;
    }
  };

  setOQEData = json =>{
    
    //OQE Fields
    {
      json.oqeField ? this.setState({ oqeData: json.oqeField }) : null;
    }

  }

  clearState = () => {
    //Clears out leftover data from the last xref

    //Loading Stuff (may need to clean up later)
    this.setState({ xrefLoading: true });
    this.setState({ errorOnXREFSearch: false });

    //Info
    this.setState({ Info: null });
    //Comments
    this.setState({ comments: null });
    //Weld Procedures
    this.setState({ weldProcedures: null });
    //Routings
    this.setState({ routings: null });
    //Mech-BCI
    this.setState({ mechJoint: null });

    this.setState({ oqeData: null });

    //SideNav info
    // this.setState({ xref: null });
    this.setState({ sequence: null });
    this.setState({ hull: null });
    this.setState({ drawing: null });
    this.setState({ rev: null });
    this.setState({ jointNum: null });
    this.setState({ nextJob: null });

    //console.log(this.state.xrefLoading);
  };

  fetchMyInfo(getRoutingPath) {
    this.clearState();

    axios
      .get(getRoutingPath)
      .then(response => {
        this.setXREFData(response.data);
        this.setState({ responseCode: response.status });
        this.setState({ errorOnXREFSearch: false });
        this.setState({ xrefLoading: false });
        this.setState({ xrefLoaded: true });
      })
      .catch(error => {
        // console.log(error);
        this.setState({ responseCode: error });
        this.setState({ errorOnXREFSearch: true });
        this.setState({ xrefLoaded: false });
        this.setState({ xrefLoading: false });
      });

      //console.log(this.state.xrefLoading);
  }

  fetchMyInfoOQE(getRoutingPathOQE) {
    this.setState({ oqeLoading: true});

    axios
      .get(getRoutingPathOQE)
      .then(response => {
        this.setOQEData(response.data);
        this.setState({ responseCode: response.status });
        this.setState({ errorOnXREFSearch: false });
        this.setState({ oqeLoading: false });
      })
      .catch(error => {
        console.log(error);
        this.setState({ responseCode: error });
        this.setState({ errorOnXREFSearch: true });
        this.setState({ oqeLoading: false });
      });

      //console.log(this.state.xrefLoading);
  }

  setLoadingState(loading) {
    this.setState({ xrefLoading: loading });
  }

  handleChange(event) {
    this.setState({ xref: event.target.value });
    // console.log(event.target.value);
  }

  handleSubmit() {
    // const xrefSearch = document.getElementById("xrefSearch").value;

    // console.log("XREF to Search on " + xrefSearch)

    console.log("Handle Submission Called For XREF: " + this.state.xref);

    const getRoutingPath = EBDT_BASE + "/rest/ersso/" + this.state.xref;

    const getRoutingPathOQE = EBDT_BASE + "/rest/ersso/signature/" + this.state.xref;

    this.fetchMyInfo(getRoutingPath);

    this.fetchMyInfoOQE(getRoutingPathOQE);

    // console.log('INFO: ' + this.state.Info);

    // console.log('OQE: ' + this.state.oqeData);
    // event.preventDefault();
  }

  handleKeyDown(event) {
    if (event.keyCode === 13) {
      console.log("Enter Keyed In!!");
      const getRoutingPath = EBDT_BASE + "/rest/ersso/" + this.state.xref;
      this.fetchMyInfo(getRoutingPath);
      event.preventDefault();
    }
  }

  render() {
    return (
      <Router>
        <Suspense
          fallback={
            <>
              <Container fixed maxWidth="xl">
                <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
                  <CircularProgress color="secondary" />
                </Box>
                <Box style={{ marginTop: "5px", marginLeft: "50%" }}>/
                  Loading....
                </Box>
              </Container>
            </>
          }
        >
          <Switch>
            <Route path="/PPLSCPJ/">
              <Home
                propsData={this.state}
                handleChange={this.handleChange}
                handleKeyDown={this.handleKeyDown}
                handleSubmit={this.handleSubmit}
              />
            </Route>
            <Route path="/Dashboard">
              <Dashboard
                propsData={this.state}
                handleSubmit={this.handleSubmit}
                setLoadingState={this.setLoadingState}
              />
            </Route>
          </Switch>
        </Suspense>
      </Router>
    );
  }
}

export default App;
