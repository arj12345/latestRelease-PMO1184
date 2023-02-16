import { Box, CircularProgress, Container } from "@material-ui/core/";
import axios from "axios";
import React, { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch
} from "react-router-dom";
import { SERVERDOMAIN } from "./Configs";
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
  LEADF1,
  LEADP1,
  LEADL3,
  LEADC4,
  LEADF4,
  P1_INT_LAYER_INSPECTION,
  P1_INT_KICK_CORRECTED
} from "./Constants";
import HomeOrDashboard from "./pages/HomeOrDashboard";
import injectSheet from "react-jss";
import notify, { ERROR } from "./components/alerts/notifier";
import getProcessType from "./components/helpers/CheckForJointType"
import { paperlessProcessType, poly, allLEADTypes } from "./components/helpers/processTypeCheck"
import { JFP1, JFP2, COMPLM } from "./Constants";
import { initializeCPJPropertiesFile } from "./components/helpers/cpjServices";
import { specialConditions } from "./components/helpers/specialStates";
import AssignmentsServices from "./components/services/dxc/AssignmentsServices";
import InformationServices from "./components/services/dxc/InformationServices";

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
      isCPJSuperUser: false,
      isAuthorizedForAttDelete: false,
      isAuthorizedForAttAdd: false,
      firstName: null,
      lastName: null,
      jobTitle: null,

      xref: null,
      sequence: null,
      hull: null,
      drawing: null,
      rev: null,
      jointNum: null,
      nextJob: null,

      Info: null,
      extraDetails: null,
      routings: null,
      comments: [],
      weldProcedures: [],
      mechJoint: null,
      oqeData: null,
      dxcNextJob: null,
      dxcCPJStatus: null,

      userInfo: null,

      xrefLoading: false,
      oqeLoading: false,
      pplsLoading: false,
      errorOnXREFSearch: false,
      responseCode: "Unknown",
      processType: null,
      cpjSignatures: [],
      allSeqSignatures: [],
      stopLightStatus: "",
      thicknessSummaryData: null,
      leadThickness: null,
      ebGatherAllData: null,
      currentRouting: null,
      currentLayer: null,
      attachments: null,
      requiredValidations: [],
      overrides: [],

      isJointButtWeld: false, // Check response data for "WB" joint.  Right now we only have Joint Design = "PN-1A" and "PN-1B"
      // overallCPJSequenceData: null,
      // cpjSequences: null,
      //DXC Services
      workActivityQuals: null,

      //Poly 
      bayDesignReqs: null,
      relatedXREFS: [],

      //P1 NN
      specialConditions: null,
      heatNumbers: [],  //HeatNumber 1 - 4 stored here
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    // this.setLoadingState = this.setLoadingState.bind(this);
  }

  componentDidMount() {
    // const subdomain = window.location.hostname.split('.')[0]
    // console.log("SubDomains: " + subdomain)

    console.log("Server Domain: " + SERVERDOMAIN)

    this.getUserInformation();

    //As soon as the user opens up the homepage determine if they are a super user to allow overrides of warnings/errors
    //this.getCPJSuperUser(); MOVED TO HANDLESUBMIT, NEED TO CALL AFTER WE KNOW WHAT PROCESS TYPE IS

    //Call the CPJ Service to get properties configuration file and data.
    initializeCPJPropertiesFile();
  }

  getSignatures = () => {
    const url = `${MOBILE_ERS_BASE}/getSignatures/${this.state.xref}` //${this.state.sequence}`;

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        const currentSequenceSigs = res.filter(s => (s.signature.xrefSeq === this.state.sequence))

        this.setState({ cpjSignatures: currentSequenceSigs });
        this.setState({ allSeqSignatures: res })
      })
      .catch(function (error) {
        console.error(error);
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
        console.error(error);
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
        console.error(error);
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
        console.error(error);
      });
  };

  // createCPJSequenceArray = (data) => {
  //   const sequences = []
  //   for (let i = 0; i < data.length; i++) {
  //     sequences.push(data[i].xrefSeq)
  //   }
  //   this.setState({ cpjSequences: sequences })
  // }

  // getCPJSequences = (xref) => {
  //   const wsURL = MOBILE_ERS_BASE + "/getOverallSeqData/" + xref.toUpperCase();

  //   axios
  //     .get(wsURL, CREDS_LOCAL)
  //     .then(response => {
  //       this.setState({ overallCPJSequenceData: response.data.data })
  //       this.createCPJSequenceArray(response.data.data)
  //       response.data && console.table(response.data.data)
  //     })
  //     .catch(function (error) {
  //       // notify(error.toString(), ERROR);
  //       console.error(error);
  //     });
  // }

  //2/16/23 Replaces getCPJSequences and createCPJSequenceArray functions and need for cpjSequences and overallCPJSequenceData states
  async getOverallSeqTableSequences(jsonXREF) {
    const sequences = []
    await axios.get(`${MOBILE_ERS_BASE}/getOverallSeqData/${jsonXREF && jsonXREF.toUpperCase()}`, CREDS_LOCAL).then(res => {
      const overallSeqDataRecords = res.data.data;
      overallSeqDataRecords && overallSeqDataRecords.map(r => {
        sequences.push(r.xrefSeq);
      })
    })

    return await sequences;
  }

  getCPJSuperUser = (processType) => {

    const wsURL = `${MOBILE_ERS_BASE}/checkForPermissions/${processType}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {

        this.setState({ isCPJSuperUser: response.data.data.isSuperUser === "Y" ? true : false });
        this.setState({ isAuthorizedForAttDelete: response.data.data.isAuthorizedForAttDelete === "Y" ? true : false });
        this.setState({ isAuthorizedForAttAdd: response.data.data.isAuthorizedForAttAdd === "Y" ? true : false });
      })
      .catch(function (error) {
        // notify(error.toString(), ERROR);
        console.error(error);
      });
  };

  //CGOLDM-1998  The assignments service call provides more than just heatNumbers.  For this JIRA req we only care about getting all distinct heatNumbers 
  //available for FILLER MIC OQE dropdown list.
  getAssignments = (xref, sequence) => {
    const assignmentsService = new AssignmentsServices(xref, sequence);

    assignmentsService.getDistinctHeatNumbers().then((response) => {

      response && this.setState({ heatNumbers: response });
    }).catch(error => {
      console.error(error)
    })
  }

  gatherAllDataService = () => {
    const url = "gatherAllData/" + this.state.xref + "/" + this.state.sequence + "/" + this.state.processType;

    this.loadWebServiceCall(url);
  };

  getCurrentLayer = () => {
    const url =
      "getCurrentLayer/" + this.state.xref + "/" + this.state.sequence + "/" + this.state.processType + "/" + this.state.currentRouting;

    this.loadWebServiceCallLayer(url);
  };

  updateOverrides = (updatedList) => {
    this.setState({ overrides: updatedList })
  }

  getOverrides = (xref, xrefSeq, processType) => {
    const wsURL = `${MOBILE_ERS_BASE}/getOverrides/${xref}/${xrefSeq}/${processType}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
        this.setState({ overrides: res })
      },
        error => {
          if (error.response.data.message) {
            notify(error.response.data.message, ERROR);
          }
          else {
            notify(error.toString(), ERROR);
          }
        });
  };


  getAttachments = (xref, processType) => {

    const url = `${MOBILE_ERS_BASE}/getAttachments/${xref}/${processType}`

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        //console.log(response.data.data[0])
        //console.log(response.data.data[0].attachment)
        if (response.data.data) {
          this.setState({ attachments: response.data.data })
        }


      })
      .catch(e => {
        console.log(e);
      });
  }

  getRequiredValidations = (processType, routingType) => {
    const url = `${MOBILE_ERS_BASE}/getRequiredValidations/${processType}/${routingType}`

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        if (response.data.data) {
          console.log("REQUIRED VALIDATIONS TEST")
          console.log(response.data.data)
          this.setState({ requiredValidations: response.data.data })
        }

      })
      .catch(e => {
        console.log(e);
      });
  }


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

        if (this.state.processType && poly(this.state.processType)) {  //Poly only service calls
          this.getStopLightStatus();
          this.getRelatedXREFS(this.state.xref)
          this.getThicknessSummaryData()
          this.getPolyBayDesignRequirements(this.state.xref)
        }
        if (this.state.processType && (allLEADTypes(this.state.processType))) {  //Lead only service calls
          this.getRelatedXREFS(this.state.xref)
          this.getLeadBayDesignRequirements(this.state.xref)
          this.getLeadThickness()
        }

        //Once response is returned from gatherAllData service, set the current CPJ routing.
        this.setCurrentCPJRouting(response.data.data);

        //Get the attachments for an xref
        this.getAttachments(this.state.xref, this.state.processType)

        //Get required validations for the process type and current routing
        this.getRequiredValidations(this.state.processType, this.state.currentRouting)

        //Get all overrides for the xref, sequence, and processType
        this.getOverrides(this.state.xref, this.state.sequence, this.state.processType)

        if (this.state.currentRouting === P2_WELDINT_OR_FINAL || this.state.currentRouting === P1_INT_LAYER_INSPECTION || this.state.currentRouting === P1_INT_KICK_CORRECTED
          || this.state.currentRouting === "PLY LAYER" || this.state.currentRouting === "PLY CHECK") {
          this.getCurrentLayer();
        } else {
          this.setState({ currentLayer: null });
        }

        this.setState({ pplsLoading: false });
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.error(error);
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
        console.error(error);
      });
  };

  getUserInformation = () => {

    const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";

    if (this.state.userInfoResponse == undefined) {
      axios
        .get(userInformation, CREDS_ERS)
        .then(response => {
          response.data && console.table(response.data);
          this.setState({ firstName: response.data.givenname });
          this.setState({ lastName: response.data.surname });
          this.setState({ jobTitle: response.data.title });
          this.setState({ userInfo: response.data });
        })
        .catch(function (error) {
          console.error(error);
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
        // console.log("***** Work Activity PQS Service call check (rest/cpj/validwa) ******")
        // console.log(response.data);
      })
      .catch(e => {
        console.error(e);
      });
  };

  setCurrentCPJRouting = gatherAllDataResponse => {

    //In the case a Critical Data Change is done the overallData xref record could be behind Desktop.  Check on xref Sequence to determin if NOT ISSUED is needed.
    const latestXREFSeq = this.state.sequence;
    const xrefNextJob = this.state.nextJob;

    const overallData = gatherAllDataResponse && gatherAllDataResponse.overallData;
    const overallDataFirstElement = overallData && overallData.filter(r => (r.currentXrefSeq === latestXREFSeq))

    let currentRouting = overallDataFirstElement[0] ? overallDataFirstElement[0].currentRouting : INITIAL_CPJ_ROUTING

    if (xrefNextJob.startsWith(COMPLM)) {
      currentRouting = FINAL_CPJ_ROUTING
    }
    else if (xrefNextJob.startsWith(JFP2)) {
      currentRouting = JFP2
    }
    else if (xrefNextJob.startsWith(JFP1)) {
      currentRouting = JFP1
    }

    this.setState({ currentRouting: currentRouting });
  };

  filterComments = (jsonComments, jsonXREF) => {
    const filteredComments = []

    this.getOverallSeqTableSequences(jsonXREF).then(allXREFMobileSeqs => {
      if (allXREFMobileSeqs) {
        if (jsonComments !== null && jsonComments !== undefined) {
          for (let i = 0; i < jsonComments.length; i++) {
            const commentSequence = jsonComments[i].sequence
            if (!allXREFMobileSeqs.includes(commentSequence)) {
              filteredComments.push(jsonComments[i])
            }
          }
        }
      }
      this.setState({ comments: filteredComments })
    }
    )
  }

  hsubmitCleanup = () => {

    this.state.sequence && (this.state.processType !== POLY) ? this.setState({ bayDesignReqs: [] }) : null;
    // this.setState({ pplsLoading: false })
    this.setState({ xrefLoading: false });
  }

  setExtraInfoData = json => {
    (json.jointType === BUTT_WELD) && this.setState({ isJointButtWeld: true })
    this.setState({ extraDetails: json })
    this.setState({ dxcNextJob: json.nextJob })
    this.setState({ dxcCPJStatus: json.cpjStatus })
    this.setState({ specialConditions: specialConditions(json) })
  }

  setXREFData = json => {
    this.setState({ xref: json.xref });
    this.setState({ sequence: json.sequence });
    this.setState({ hull: json.hull });
    this.setState({ drawing: json.drawing });
    this.setState({ rev: json.rev });
    this.setState({ jointNum: json.jointNum });
    this.setState({ nextJob: json.nextJob });

    const jointType = getProcessType(json.Info, json.jointNum)

    json.Info ? this.setState({ processType: jointType }) : null;

    //As soon as the user opens up the homepage determine if they are a super user to allow overrides of warnings/errors
    this.getCPJSuperUser(jointType);

    this.getAssignments(json.xref, json.sequence);

    json.Info ? this.setState({ Info: json.Info }) : null;

    //Routings
    json.routings ? this.setState({ routings: json.routings }) : null;

    //Comments
    //CGOLDM-1990 - If Other type of xref currently meaning Structural then do not try to filter out duplicates and just set comments given from DXC Service.
    (jointType !== "Other") ? this.filterComments(json.comments, json.xref) : this.setState({ comments: json.comments });

    //Weld Procures
    json.weldProcs ? this.setState({ weldProcedures: json.weldProcs }) : [];

    //Mech-BCI
    json.mechJoint ? this.setState({ mechJoint: json.mechJoint }) : null;

    // //Once Sequence is set, get EB gatherAllData Service
    // //If the XREF entered was successful and a valid current XREF sequence was returned from DXC's webservice.  Can proceed to EB service to gatherAllData
    // //based XREF_ID and XREF_SEQ.
    // this.state.sequence && (paperlessProcessType(this.state.processType))
    //   ? this.gatherAllDataService()
    //   : this.setState({ pplsLoading: false });

    // this.state.sequence && (this.state.processType !== POLY) ? this.setState({ bayDesignReqs: [] }) : null;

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

    this.setState({ extraDetails: null });
    this.setState({ isJointButtWeld: false });
    this.setState({ dxcNextJob: null });
    this.setState({ dxcCPJStatus: null });
  };

  getPolyBayDesignRequirements(xref) {

    this.setState({ bayDesignReqs: null });

    axios
      .get(`${EBDT_BASE}/rest/shielding/poly/${xref}/requirements`, CREDS_ERS)
      .then(response => {
        if ((!response.data.polyInstallReq && response.request.status !== 200) || response.data.polyInstallReq === null) {
          this.setState({ bayDesignReqs: "ERROR: Bay design data does not exist or access failed." })
        }
        else {
          this.setState({ bayDesignReqs: response.data })
        }
      })
      .catch(error => {
        console.error(error);
      });
  }

  getLeadBayDesignRequirements(xref) {

    this.setState({ bayDesignReqs: null });

    axios
      .get(`${EBDT_BASE}/rest/shielding/lead/${xref}/requirements`, CREDS_ERS)
      .then(response => {
        if ((!response.data.leadInstallReq && response.request.status !== 200) || response.data.leadInstallReq === null) {
          this.setState({ bayDesignReqs: "ERROR: Bay design data does not exist or access failed." })
        }
        else {
          this.setState({ bayDesignReqs: response.data })
        }
      })
      .catch(error => {
        console.error(error);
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
        console.error(error);
      });
  }

  fetchMyInfoOQE(xref) {
    this.setState({ oqeLoading: true });

    const url = EBDT_BASE + "/rest/ersso/signature/" + xref;

    axios
      .get(url, CREDS_ERS)
      .then(response => {
        this.setOQEData(response.data);
        this.setState({ oqeLoading: false });
      })
      .catch(error => {
        console.error(error);
        notify(error.toString(), ERROR);
      });

  }

  handleChange(event) {
    this.setState({ xref: event.target.value });
    // console.log(event.target.value);
  }

  async handleSubmit(xref) {
    this.clearState()

    try {
      const erssoMainResponse = await axios.get(`${EBDT_BASE}/rest/ersso/${xref}`, CREDS_ERS);
      console.log("Step 1 DXC Main Service Called");

      const erssoInfoResponse = await axios.get(`${EBDT_BASE}/rest/ersso/info/${xref}`, CREDS_ERS);
      console.log("Step 2 DXC Extra Info Service Called");

      erssoInfoResponse.data && this.setExtraInfoData(erssoInfoResponse.data);
      erssoMainResponse.data && this.setXREFData(erssoMainResponse.data);

      //Once Sequence is set, get EB gatherAllData Service
      //If the XREF entered was successful and a valid current XREF sequence was returned from DXC's webservice.  Can proceed to EB service to gatherAllData
      this.state.sequence && (paperlessProcessType(this.state.processType)) ? this.gatherAllDataService() : this.setState({ pplsLoading: false });

      //TODO Deprecated or should be moved somewhere else.  Purpose: Gets and creates an array of all XREF sequences base on xref/seq table.  
      // Uses this sequence array to filter out comments? 
      // cpjSequences state is only used in filterComments and overallCPJSequenceData state is not used anywhere
      // this.getCPJSequences(xref);

      this.hsubmitCleanup();
    } catch (e) {
      // this.setState({ responseCode: error });
      this.setState({ errorOnXREFSearch: true });
      this.setState({ xrefLoading: false });
      console.error(e)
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
                  updateOverrides={this.updateOverrides}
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
