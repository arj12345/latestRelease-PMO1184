import { Box, CircularProgress, Container } from "@material-ui/core/";
import axios from "axios";
import React, { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch
} from "react-router-dom";
import {
  EBDT_BASE,
  MOBILE_ERS_BASE,
  INITIAL_CPJ_ROUTING,
  FINAL_CPJ_ROUTING,
  P2,
  P2_FINAL_NDT,
  BUTT_WELD
} from "./Constants";
import HomeOrDashboard from "./pages/HomeOrDashboard";
import injectSheet from "react-jss";
import notify, { ERROR } from "./components/alerts/notifier";
import checkp2JointExceptions from "./components/helpers/CheckP2JointExceptions"

//For Testing progress indicator delay
// const Home = React.lazy(
//   () =>
//     new Promise((resolve, reject) =>
//       setTimeout(() => resolve(import("./pages/Home")), 2000)
//     )
// );

// const Home = lazy(() => import("./pages/Home"));
// const Dashboard = lazy(() => import("./pages/Dashboard"));

const styles = {
  "@global": {
    body: {
      margin: 0
    }
  }
};

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      xref: null,
      Info: null,
      routings: null,
      comments: [],
      weldProcedures: [],
      mechJoint: null,
      oqeData: null,
      extraDetails: null,

      userInfo: null,
      firstName: null,
      lastName: null,
      jobTitle: null,

      xrefLoading: false,
      oqeLoading: false,
      pplsLoading: false,
      xrefLoaded: false,
      errorOnXREFSearch: false,
      responseCode: "Unknown",
      cpjJoint: null,
      cpjSignatures: null,
      ebGatherAllData: null,
      currentRoutingCPJ: null,
      currentWeldLayer: null,

      isJointButtWeld: false, // Check response data for "WB" joint.  Right now we only have Joint Design = "PN-1A" and "PN-1B"
      isCPJSuperUser: false,
      overallCPJSequenceData: null,
      cpjSequences: null,
      //DXC Services
      workActivityQuals: null,
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.setLoadingState = this.setLoadingState.bind(this);
  }

  componentDidMount() {
    // const subdomain = window.location.hostname.split('.')[0]
    // console.log("SubDomains: " + subdomain)
    this.getUserInformation();

    //As soon as the user opens up the homepage determine if they are a super user to allow overrides of warnings/errors
    this.getCPJSuperUser();
  }

  getSignatures = () => {
    const url = `${MOBILE_ERS_BASE}/getSignatures/${this.state.xref}/${this.state.sequence}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    // console.log("Get Signatures CPJ Service: " + url)

    axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;
        this.setState({ cpjSignatures: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  createCPJSequenceArray = (data) => {
    debugger
    const sequences = []
    for (let i = 0; i < data.length; i++) {
      sequences.push(data[i].xrefSeq)
    }
    this.setState({ cpjSequences: sequences })
  }

  getCPJSequences = (xref) => {
    debugger
    const wsURL = MOBILE_ERS_BASE + "/getOverallSeqData/" + xref.toUpperCase();

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        //overallCPJSequenceData
        this.setState({ overallCPJSequenceData: response.data.data })
        this.createCPJSequenceArray(response.data.data)
        //this.setState({ cpjSequences: response.data.data });
        console.log(`cpjSequences Details`)
        console.log(response)
      })
      .catch(function (error) {
        // notify(error.toString(), ERROR);
        console.log(error);
      });
  }

  getCPJSuperUser = () => {

    const wsURL = `${MOBILE_ERS_BASE}/checkForSuperUser`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        this.setState({ isCPJSuperUser: response.data.data === "Y" ? true : false });
        console.log(`CPJ SuperUser? ${response.data.data}`)
        console.log(`checkForSuperUser Details`)
        console.log(response)
      })
      .catch(function (error) {
        // notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  gatherAllDataService = () => {
    const url = "gatherAllData/" + this.state.xref + "/" + this.state.sequence;

    this.loadWebServiceCall(url);
  };

  getCurrentWeldLayer = () => {
    const url =
      "getCurrentWeldLayer/" + this.state.xref + "/" + this.state.sequence;

    this.loadWebServiceCallWeldLayer(url);
  };

  loadWebServiceCall = webServiceURL => {
    this.setState({ pplsLoading: true });

    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        // console.log(`Response Data from CPJ ${wsURL} Service`);
        // console.log(JSON.stringify(response.data));
        this.setState({ ebGatherAllData: response.data.data });

        //Get CPJ Signatures and set it in state
        this.getSignatures();

        //Once response is returned from gatherAllData service, set the current CPJ routing.
        this.setCurrentCPJRouting(response.data.data);

        if (this.state.currentRoutingCPJ === "WELD INT OR FINAL") {
          this.getCurrentWeldLayer();
        } else {
          // console.log(`Clear(null) Current Weld Layer for routing ${this.state.currentRoutingCPJ}`);
          this.setState({ currentWeldLayer: null });
        }

        this.setState({ pplsLoading: false });
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
        this.setState({ pplsLoading: false });
      });
  };

  loadWebServiceCallWeldLayer = webServiceURL => {
    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO. 
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        this.setState({ currentWeldLayer: response.data.data });
        console.log(`Current Weld Layer ${this.state.currentWeldLayer}`);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  getUserInformation = () => {
    const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";

    if (this.state.userInfoResponse == undefined) {
      axios
        .get(userInformation)
        .then(response => {
          console.log(response);
          this.setState({ firstName: response.data.givenname });
          this.setState({ lastName: response.data.surname });
          this.setState({ jobTitle: response.data.title });
          this.setState({ userInfo: response.data });
        })
        .catch(function (error) {
          console.log(error);
        });
    }
  };

  getWorkActivityValidation = () => {
    const payloadPQS = {
      badge: this.state.userInfo.badge,
      // badge: "136911", //In IMS/PQS TEST Database and qualified for below SSP311 and VTP
      // badge: "065194",    //In IMS/PQS TEST Database but not qualified for below SSP311 and VTP
      // badge: "125821",    //In IMS/PQS TEST Database but not qualified for below SSP311 and VTP
      // badge: "153226", //Dev Test Badge ID not in IMS/PQS TEST Database
      leadtrade: "000",
      qualidlist: [
        {
          qualid: "VTP",
          attribute: "D" //P = Process and D = Procedure
        },
        {
          qualid: "SSP",
          attribute: "P" //P = Process and D = Procedure
        }
      ]
    };

    const url = EBDT_BASE + "/rest/cpj/validwa";

    return axios
      .post(url, payloadPQS)
      .then(response => {
        this.setState({ workActivityQuals: response.data });
        console.log(response.data);
      })
      .catch(e => {
        console.log(e);
      });
  };

  setCurrentCPJRouting = gatherAllDataResponse => {
    const overallData = gatherAllDataResponse.overallData
      ? gatherAllDataResponse.overallData
      : null;

    const overallDataFirstElement = overallData ? overallData[0] : null;

    let currentRouting = overallDataFirstElement
      ? overallDataFirstElement.currentRouting
      : INITIAL_CPJ_ROUTING;

    const status = overallDataFirstElement
      ? overallDataFirstElement.status
      : "";

    if (currentRouting === P2_FINAL_NDT && status === "S") {
      currentRouting = FINAL_CPJ_ROUTING;
    } else if (currentRouting === P2_FINAL_NDT && status === "O") {
      //If FINAL NDT for P2 joints then check on user's PQS work activity qualification using DXC service
      this.getWorkActivityValidation();
    }

    this.setState({ currentRoutingCPJ: currentRouting });
  };

  filterComments = (jsonComments) => {
    debugger
    const filteredComments = []
    if (this.state.cpjSequences !== null) {
      if (jsonComments !== null && jsonComments !== undefined) {
        for (let i = 0; i < jsonComments.length; i++) {
          const commentSequence = jsonComments[i].sequence
          if (!this.state.cpjSequences.includes(commentSequence)) {
            filteredComments.push(jsonComments[i])
          }
        }
      }
    }
    this.setState({ comments: filteredComments })
  }

  setXREFData = json => {
    // console.log(json)
    this.setState({ xref: json.xref });
    this.setState({ sequence: json.sequence });
    this.setState({ hull: json.hull });
    this.setState({ drawing: json.drawing });
    this.setState({ rev: json.rev });
    this.setState({ jointNum: json.jointNum });
    this.setState({ nextJob: json.nextJob });

    //Set IC1 Process Type to check on CPJ joints if available
    //json.Info.ic1 ? this.setState({ cpjJoint: json.Info.ic1 }) : null;

    //place p2 validation check here
    //debugger
    json.Info.ic1 ? this.setState({ cpjJoint: checkp2JointExceptions(json) }) : null;

    //Force the XREF to be of processType P2 for testing only.  This will treat any XREF as a P2 CPJ joint and branch accordingly
    //this.setState({ cpjJoint: P2})

    json.Info ? this.setState({ Info: json.Info }) : null;

    //Routings
    json.routings ? this.setState({ routings: json.routings }) : null;

    //Comments
    //json.comments ? this.setState({ comments: json.comments }) : [];
    //console.log(this.state.cpjSequences)
    debugger
    this.filterComments(json.comments)

    //Weld Procures
    json.weldProcs ? this.setState({ weldProcedures: json.weldProcs }) : [];

    //Mech-BCI
    json.mechJoint ? this.setState({ mechJoint: json.mechJoint }) : null;


    //Once Sequence is set, get EB gatherAllData Service
    //If the XREF entered was successful and a valid current XREF sequence was returned from DXC's webservice.  Can proceed to EB service to gatherAllData
    //based XREF_ID and XREF_SEQ.
    this.state.sequence && this.state.cpjJoint === P2
      ? this.gatherAllDataService()
      : this.setState({ pplsLoading: false });
  };

  setOQEData = json => {
    //OQE Fields
    {
      json.oqeField ? this.setState({ oqeData: json.oqeField }) : null;
    }
  };

  clearState = () => {
    //Clears out leftover data from the last xref

    //Loading Stuff (may need to clean up later)
    this.setState({ xrefLoading: true });
    this.setState({ errorOnXREFSearch: false });

    //Info
    this.setState({ Info: null });
    //Comments
    this.setState({ comments: [] });
    //Weld Procedures
    this.setState({ weldProcedures: [] });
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

    this.setState({ cpjJoint: null });

    this.setState({ ebGatherAllData: null });

    //console.log(this.state.xrefLoading);
  };

  getXREFInformation(xref) {
    this.clearState();

    const url = EBDT_BASE + "/rest/ersso/" + xref;

    const SingleSignOnUser = "EQACPJSign";
    const SingleSignOnPWD = "LDAP?test1";

    axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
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

  getXREFExtraDetails(xref) {

    const url = EBDT_BASE + "/rest/ersso/info/" + xref;

    const SingleSignOnUser = "EQACPJSign";
    const SingleSignOnPWD = "LDAP?test1";

    axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(response => {
        //Set flag to mark joint as Butt Weld for Consumable Insert Validation.
        (response.data.jointType === BUTT_WELD) ? this.setState({ isJointButtWeld: true }) : null;
        this.setState({ extraDetails: response.data })


      })
      .catch(error => {
        console.log(error);
      });
  }

  fetchMyInfoOQE(xref) {
    this.setState({ oqeLoading: true });

    const url = EBDT_BASE + "/rest/ersso/signature/" + xref;

    const SingleSignOnUser = "EQACPJSign";
    const SingleSignOnPWD = "LDAP?test1";

    axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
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

  handleSubmit(xref) {
    this.getCPJSequences(xref);
    console.log(this.state.cpjSequences);
    debugger

    this.getXREFInformation(xref);

    this.getXREFExtraDetails(xref);

    this.fetchMyInfoOQE(xref);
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
                <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                  Loading....
                </Box>
              </Container>
            </>
          }
        >
          <Switch>
            <Route
              path="/Mobile_ERS"
              exact
              render={props => (
                <HomeOrDashboard
                  propsData={this.state}
                  handleChange={this.handleChange}
                  handleSubmit={this.handleSubmit}
                  queryStrings={props}
                />
              )}
            />
          </Switch>
        </Suspense>
      </Router>
    );
  }
}

export default injectSheet(styles)(App);
