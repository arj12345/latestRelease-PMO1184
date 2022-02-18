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
  POLY,
  LEAD,
  INITIAL_CPJ_ROUTING,
  FINAL_CPJ_ROUTING,
  P2,
  P2_WELDINT_OR_FINAL,
  P2_FINAL_NDT,
  NQCE,
  BUTT_WELD,
  CREDS_ERS,
  CREDS_LOCAL,
  SERVERDOMAIN,
  LEADF1,
  LEADP1,
  LEADL3,
  LEADC4,
  LEADF4
} from "./Constants";
import HomeOrDashboard from "./pages/HomeOrDashboard";
import injectSheet from "react-jss";
import notify, { ERROR } from "./components/alerts/notifier";
import checkForJointType from "./components/helpers/CheckForJointType"
import { paperlessProcessType, poly, allLEADTypes } from "./components/helpers/processTypeCheck"
import { JFP2 } from "./Constants";
import { initializeCPJPropertiesFile } from "./components/helpers/cpjServices";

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
      dxcNextJob: null,
      dxcCPJStatus: null,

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
      processType: null,
      cpjSignatures: [],
      stopLightStatus: "",
      thicknessSummaryData: null,
      leadThickness: null,
      ebGatherAllData: null,
      currentRouting: null,
      currentLayer: null,

      isJointButtWeld: false, // Check response data for "WB" joint.  Right now we only have Joint Design = "PN-1A" and "PN-1B"
      isCPJSuperUser: false,
      overallCPJSequenceData: null,
      cpjSequences: null,
      //DXC Services
      workActivityQuals: null,

      //Poly 
      bayDesignReqs: null,
      relatedXREFS: [],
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
    //this.getCPJSuperUser(); MOVED TO HANDLESUBMIT, NEED TO CALL AFTER WE KNOW WHAT PROCESS TYPE IS

    //Call the CPJ Service to get properties configuration file and data.
    initializeCPJPropertiesFile();
  }

  getSignatures = () => {
    const url = `${MOBILE_ERS_BASE}/getSignatures/${this.state.xref}/${this.state.sequence}`;

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
        this.setState({ cpjSignatures: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  getStopLightStatus = () => {
    const url = `${MOBILE_ERS_BASE}/getStopLightStatus/${this.state.xref}/${this.state.sequence}`;

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
        this.setState({ stopLightStatus: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  getThicknessSummaryData = () => {
    const url = `${MOBILE_ERS_BASE}/getThicknessSummary/${this.state.xref}/${this.state.sequence}`;

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
        this.setState({ thicknessSummaryData: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  getLeadThickness = () => {
    const url = `${MOBILE_ERS_BASE}/getLeadThickness/${this.state.xref}/${this.state.sequence}/${this.state.processType}`;

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
        console.log("Lead Thickness: " + res)
        this.setState({ leadThickness: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  createCPJSequenceArray = (data) => {
    const sequences = []
    for (let i = 0; i < data.length; i++) {
      sequences.push(data[i].xrefSeq)
    }
    this.setState({ cpjSequences: sequences })
  }

  getCPJSequences = (xref) => {
    const wsURL = MOBILE_ERS_BASE + "/getOverallSeqData/" + xref.toUpperCase();

    axios
      .get(wsURL, CREDS_LOCAL)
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

  getCPJSuperUser = (processType) => {

    const wsURL = `${MOBILE_ERS_BASE}/checkForSuperUser/${processType}`;

    axios
      .get(wsURL, CREDS_LOCAL)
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
    const url = "gatherAllData/" + this.state.xref + "/" + this.state.sequence + "/" + this.state.processType;

    this.loadWebServiceCall(url);
  };

  getCurrentLayer = () => {
    const url =
      "getCurrentLayer/" + this.state.xref + "/" + this.state.sequence + "/" + this.state.processType + "/" + this.state.currentRouting;

    this.loadWebServiceCallLayer(url);
  };

  loadWebServiceCall = webServiceURL => {
    this.setState({ pplsLoading: true });

    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        // console.log(`Response Data from CPJ ${wsURL} Service`);
        // console.log(JSON.stringify(response.data));
        this.setState({ ebGatherAllData: response.data.data });

        //Get CPJ Signatures and set it in state
        this.getSignatures();

        //Get POLY Stop light status if available.
        if (this.state.processType && poly(this.state.processType)) {
          this.getStopLightStatus();
          this.getThicknessSummaryData()
          this.getPolyBayDesignRequirements(this.state.xref)
        }
        if (this.state.processType && (allLEADTypes(this.state.processType) || poly(this.state.processType))) {
          this.getRelatedXREFS(this.state.xref)
          this.getLeadBayDesignRequirements(this.state.xref)
        }
        if (this.state.processType && (this.state.processType === LEADF1 || this.state.processType === LEADP1 || this.state.processType === LEADL3 || this.state.processType === LEADC4 || this.state.processType === LEADF4)) {
          this.getLeadThickness()
        }

        //Once response is returned from gatherAllData service, set the current CPJ routing.
        this.setCurrentCPJRouting(response.data.data);

        if (this.state.currentRouting === P2_WELDINT_OR_FINAL || this.state.currentRouting === "PLY LAYER" || this.state.currentRouting === "PLY CHECK") {
          this.getCurrentLayer();
        } else {
          // console.log(`Clear(null) Current Weld Layer for routing ${this.state.currentRouting}`);
          this.setState({ currentLayer: null });
        }

        this.setState({ pplsLoading: false });
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
        this.setState({ pplsLoading: false });
      });
  };

  loadWebServiceCallLayer = webServiceURL => {
    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        this.setState({ currentLayer: response.data.data });
        console.log(`Current Layer ${this.state.currentLayer}`);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  getUserInformation = () => {

    console.log("Server Domain: " + SERVERDOMAIN)

    const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";

    if (this.state.userInfoResponse == undefined) {
      axios
        .get(userInformation, CREDS_ERS)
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
      leadtrade: "000",
      qualidlist: [
        {
          qualid: "VTP",
          attribute: "D" //P = Process and D = Procedure
        },
        {
          qualid: "SSP311",
          attribute: "P" //P = Process and D = Procedure
        }
      ]
    };

    const url = EBDT_BASE + "/rest/cpj/validwa";

    return axios
      .post(url, payloadPQS)
      .then(response => {
        this.setState({ workActivityQuals: response.data });
        console.log("***** Work Activity PQS Service call check (rest/cpj/validwa) ******")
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

    if ((currentRouting === P2_FINAL_NDT || currentRouting === NQCE) && status === "S") {
      currentRouting = FINAL_CPJ_ROUTING;
    } else if (currentRouting === P2_FINAL_NDT && status === "O") {
      //If FINAL NDT for P2 joints then check on user's PQS work activity qualification using DXC service
      this.getWorkActivityValidation();
    }
    if (this.state.nextJob.startsWith(JFP2)) {
      this.setState({ currentRouting: JFP2 });
    }
    else {
      this.setState({ currentRouting: currentRouting });
    }
  };

  filterComments = (jsonComments) => {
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
    //json.Info.ic1 ? this.setState({ processType: json.Info.ic1 }) : null;

    // // We ONLY want to call the signature service if we are not on a P2 joint. If it is P2, this service has no value to us
    const jointType = checkForJointType(json)
    // //console.log(jointType)
    // if(jointType==="Other"){
    //   this.fetchMyInfoOQE(json.xref)
    // }
    //place p2 validation check here
    json.Info ? this.setState({ processType: jointType }) : null;

    //As soon as the user opens up the homepage determine if they are a super user to allow overrides of warnings/errors
    this.getCPJSuperUser(jointType);

    //Force the XREF to be of processType P2 for testing only.  This will treat any XREF as a P2 CPJ joint and branch accordingly
    //this.setState({ processType: P2})

    json.Info ? this.setState({ Info: json.Info }) : null;

    //Routings
    json.routings ? this.setState({ routings: json.routings }) : null;

    //Comments
    //json.comments ? this.setState({ comments: json.comments }) : [];
    //console.log(this.state.cpjSequences)
    this.filterComments(json.comments)

    //Weld Procures
    json.weldProcs ? this.setState({ weldProcedures: json.weldProcs }) : [];

    //Mech-BCI
    json.mechJoint ? this.setState({ mechJoint: json.mechJoint }) : null;


    //Once Sequence is set, get EB gatherAllData Service
    //If the XREF entered was successful and a valid current XREF sequence was returned from DXC's webservice.  Can proceed to EB service to gatherAllData
    //based XREF_ID and XREF_SEQ.
    this.state.sequence && (paperlessProcessType(this.state.processType))
      ? this.gatherAllDataService()
      : this.setState({ pplsLoading: false });

    this.state.sequence && (this.state.processType !== POLY) ? this.setState({ bayDesignReqs: [] }) : null;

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

    this.setState({ processType: null });

    this.setState({ ebGatherAllData: null });

    //console.log(this.state.xrefLoading);
  };

  getXREFInformation(xref) {
    this.clearState();

    const url = EBDT_BASE + "/rest/ersso/" + xref;

    axios
      .get(url, CREDS_ERS)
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

    this.setState({ extraDetails: null });
    this.setState({ isJointButtWeld: false });
    this.setState({ dxcNextJob: null });
    this.setState({ dxcCPJStatus: null });

    const url = EBDT_BASE + "/rest/ersso/info/" + xref;

    axios
      .get(url, CREDS_ERS)
      .then(response => {
        //Set flag to mark joint as Butt Weld for Consumable Insert Validation.
        (response.data.jointType === BUTT_WELD) ? this.setState({ isJointButtWeld: true }) : null;
        this.setState({ extraDetails: response.data })
        this.setState({ dxcNextJob: response.data.nextJob })
        this.setState({ dxcCPJStatus: response.data.cpjStatus })


      })
      .catch(error => {
        console.log(error);
      });
  }

  getPolyBayDesignRequirements(xref) {

    this.setState({ bayDesignReqs: null });

    axios
      .get(`${EBDT_BASE}/rest/shielding/poly/${xref}/requirements`, CREDS_ERS)
      .then(response => {
        if (response.data.status.status === "Failed") {  //In case service returns 200 but no data due to any failures
          this.setState({ bayDesignReqs: "ERROR: Bay design data does not exist or access failed." })
        }
        else {
          this.setState({ bayDesignReqs: response.data })
        }
      })
      .catch(error => {
        console.log(error);
      });
  }

  getLeadBayDesignRequirements(xref) {

    this.setState({ bayDesignReqs: null });

    axios
      .get(`${EBDT_BASE}/rest/shielding/lead/${xref}/requirements`, CREDS_ERS)
      .then(response => {
        if (response.data.status.status === "Failed") {  //In case service returns 200 but no data due to any failures
          this.setState({ bayDesignReqs: "ERROR: Bay design data does not exist or access failed." })
        }
        else {
          this.setState({ bayDesignReqs: response.data })
        }
      })
      .catch(error => {
        console.log(error);
      });
  }

  getRelatedXREFS(xref) {
    this.setState({ relatedXREFS: null });

    axios
      .get(`${EBDT_BASE}/rest/shielding/${xref}/related`, CREDS_ERS)
      .then(response => {
        if (response.data.status.status === "Failed") {  //In case service returns 200 but no data due to any failures
          this.setState({ relatedXREFS: "ERROR: Related XREFs data does not exist or access failed." })
        }
        else {
          this.setState({ relatedXREFS: response.data.relatedXref })
        }
      })
      .catch(error => {
        console.log(error);
      });
  }

  fetchMyInfoOQE(xref) {
    this.setState({ oqeLoading: true });

    const url = EBDT_BASE + "/rest/ersso/signature/" + xref;

    axios
      .get(url, CREDS_ERS)
      .then(response => {
        this.setOQEData(response.data);
        // this.setState({ responseCode: response.status });
        //this.setState({ errorOnXREFSearch: false });
        this.setState({ oqeLoading: false });
      })
      .catch(error => {
        console.log(error);
        notify(error.toString(), ERROR);
        // this.setState({ responseCode: error });
        //this.setState({ errorOnXREFSearch: true });
        //this.setState({ oqeLoading: false });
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

    this.getXREFInformation(xref);

    this.getXREFExtraDetails(xref);

    //this.fetchMyInfoOQE(xref);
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
              path="/Mobile_ERS/"
              exact
              render={props => (
                <HomeOrDashboard
                  propsData={this.state}
                  handleChange={this.handleChange}
                  handleSubmit={this.handleSubmit}
                  queryStrings={props}
                  fetchMyInfoOQE={this.fetchMyInfoOQE.bind(this)}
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
