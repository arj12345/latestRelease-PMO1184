import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING, CREDS_ERS, CREDS_LOCAL } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import {convertP2Routing2ERS} from "../helpers/cpjUtils";

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};

export default class CPJJoint {
  constructor(
    xrefId,
    currentXrefSeq,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit,
    info
  ) {
    this.xrefId = xrefId;
    this.currentXrefSeq = currentXrefSeq;
    this.processType = processType;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.userID = userInfo ? userInfo.surname.toUpperCase() : null;
    this.handleSubmit = handleSubmit;
    this.info = info;
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }

  getCurrentRoutingFromRoutingsSummaryTable() {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getCurrentRouting/${this.xrefId}/${this.currentXrefSeq}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        displaySuccessfulResults(response);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  getPendingSignatures(setPendingSignatures, setValidate, setLoading, setOpen) {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getPendingSignatures/${this.xrefId}/${this.currentXrefSeq}`;

    // console.log(`Calling ${url}`);

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        displaySuccessfulResults(response);

        const pendingKickSigns = response.data.data;

        setPendingSignatures(pendingKickSigns);

        console.log("Pending Kick Signatures  " + pendingKickSigns.length);
        pendingKickSigns.length > 0
          ? (setValidate(false), setOpen(false))
          : (setValidate(true), setOpen(true));
        // response.data.data.length > 0 ? setOpen(false) : setOpen(true);
        pendingKickSigns.length > 0
          ? notify(
            `There are Pending Kick Signatures. Cut Chit cannot be used until these are all cleared. Pendings Left: ${pendingKickSigns.length}`,
            ERROR
          )
          : null;
        setLoading(false);
      })
      .catch(error => {
        displayErrors(error);
        setLoading(false);
      });
  }

  getOverallDataRecord() {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getOverallData/${this.xrefId}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        displaySuccessfulResults(response);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  async initialize() {

    console.log("***** BEGIN Initializing Joint  *******")
    console.log(`Next Job ${this.info.nextJob}`)

    //If the nextJob is JFP2, usually from a brand new P2 Joint after download.  Use the cpjStatus/nextJob DXC Service and force it to be NOT ISSUED/FIT to be compatible with paperlessCPJ
    if (this.info.nextJob === JFP2) {

      const forceCompatiblePayload = {
        xref: this.xrefId,
        seq: this.currentXrefSeq,
        cpj_status: INITIAL_CPJ_ROUTING,
        next_job: "FIT"
      };

      const forceJFP2toFITResponse = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, forceCompatiblePayload,CREDS_ERS)

      //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
      if (forceJFP2toFITResponse.data.status.status !== "Success") {
        throw new Error(forceJFP2toFITResponse.data.description);
      }
    }

    const initializeJointPayload = {
      xrefId: this.xrefId,
      currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
      hull: this.hull,
      jointNo: this.jointNumber,
      lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
      lastModifiedUser: this.userID,
      processType: this.processType,
      status: "O", //Initial Joint Record inserted should always be Open = "O"
      currentXrefSeq: this.currentXrefSeq
    };

    const initJointCPJService = await axios
      .post(`${MOBILE_ERS_BASE}/initializeJoint`, initializeJointPayload,CREDS_LOCAL).catch(e => {throw new Error(e.response.data.message)});  //Important to catch the correct message from 500 error that will get thrown from service side code.
      
    console.log("Step 1: Initialize Joint CPJ Side")
    console.log(initJointCPJService);

    const cpjStatusAndNextJob = await initJointCPJService.data.data.currentRouting;

    const printCPJCardPayload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      action: "A"
      //action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
      // action: "W"  //W action will ONLY update weld procedures
      // action: "R"  //R action input does NOT update weld procedures.  It will return a report?
    };

    const printCPJCardResponse = await axios.put(`${EBDT_BASE}/rest/cpj/weldproc`, printCPJCardPayload)
    console.log("Step 2: PrintCPJCard DXC Service Completed")
    console.log(printCPJCardResponse);

    //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
    if (printCPJCardResponse.data.status.status !== "Success") {
      throw new Error(printCPJCardResponse.data.status.description);
    }

    const statusNextJobPayload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      cpj_status: convertP2Routing2ERS(cpjStatusAndNextJob),
      next_job: convertP2Routing2ERS(cpjStatusAndNextJob)
    };

    const cpjStatusNextJob = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, statusNextJobPayload,CREDS_ERS)

    console.log(`Step 3:  CPJ Status and Next Job set to ${cpjStatusAndNextJob}`)
    console.log(cpjStatusNextJob);

    //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
    if (cpjStatusNextJob.data.status.status !== "Success") {
      throw new Error(cpjStatusNextJob.data.status.description);
    }

    return printCPJCardResponse;
  }

  async initialize() {

    console.log("***** BEGIN Initializing Joint  *******")
    console.log(`Next Job ${this.info.nextJob}`)

    //If the nextJob is JFP2, usually from a brand new P2 Joint after download.  Use the cpjStatus/nextJob DXC Service and force it to be NOT ISSUED/FIT to be compatible with paperlessCPJ
    if (this.info.nextJob === JFP2) {

      const forceCompatiblePayload = {
        xref: this.xrefId,
        seq: this.currentXrefSeq,
        cpj_status: INITIAL_CPJ_ROUTING,
        next_job: "FIT"
      };

      const forceJFP2toFITResponse = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, forceCompatiblePayload,CREDS_ERS)

      //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
      if (forceJFP2toFITResponse.data.status.status !== "Success") {
        throw new Error(forceJFP2toFITResponse.data.description);
      }
    }

    const initializeJointPayload = {
      xrefId: this.xrefId,
      currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
      hull: this.hull,
      jointNo: this.jointNumber,
      lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
      lastModifiedUser: this.userID,
      processType: this.processType,
      status: "O", //Initial Joint Record inserted should always be Open = "O"
      currentXrefSeq: this.currentXrefSeq
    };

    const initJointCPJService = await axios
      .post(`${MOBILE_ERS_BASE}/initializeJoint`, initializeJointPayload,CREDS_LOCAL).catch(e => {throw new Error(e.response.data.message)});  //Important to catch the correct message from 500 error that will get thrown from service side code.
      
    console.log("Step 1: Initialize Joint CPJ Side")
    console.log(initJointCPJService);

    const cpjStatusAndNextJob = await initJointCPJService.data.data.currentRouting;

    const printCPJCardPayload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      action: "A"
      //action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
      // action: "W"  //W action will ONLY update weld procedures
      // action: "R"  //R action input does NOT update weld procedures.  It will return a report?
    };

    const printCPJCardResponse = await axios.put(`${EBDT_BASE}/rest/cpj/weldproc`, printCPJCardPayload)
    console.log("Step 2: PrintCPJCard DXC Service Completed")
    console.log(printCPJCardResponse);

    //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
    if (printCPJCardResponse.data.status.status !== "Success") {
      throw new Error(printCPJCardResponse.data.status.description);
    }

    const statusNextJobPayload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      cpj_status: convertP2Routing2ERS(cpjStatusAndNextJob),
      next_job: convertP2Routing2ERS(cpjStatusAndNextJob)
    };

    const cpjStatusNextJob = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, statusNextJobPayload,CREDS_ERS)

    console.log(`Step 3:  CPJ Status and Next Job set to ${cpjStatusAndNextJob}`)
    console.log(cpjStatusNextJob);

    //Have to be careful since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if Service really did "Succes" or Failed.
    if (cpjStatusNextJob.data.status.status !== "Success") {
      throw new Error(cpjStatusNextJob.data.status.description);
    }

    return printCPJCardResponse;
  }

  
  async initializePoly() {
    
    console.log("***** BEGIN Initializing Joint  *******")
    console.log(`Next Job ${this.info.nextJob}`)
    
    const initializeJointPayload = {
      xrefId: this.xrefId,
      currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
      hull: this.hull,
      jointNo: this.jointNumber,
      lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
      lastModifiedUser: this.userID,
      processType: this.processType,
      status: "O", //Initial Joint Record inserted should always be Open = "O"
      currentXrefSeq: this.currentXrefSeq
    };
    
    const initJointCPJService = await axios
    .post(`${MOBILE_ERS_BASE}/initializeJoint`, initializeJointPayload,CREDS_LOCAL).catch(e => {throw new Error(e.response.data.message)});  //Important to catch the correct message from 500 error that will get thrown from service side code.
    debugger
    
    console.log("Step 1: Initialize Joint CPJ Side")
    console.log(initJointCPJService);
    debugger

    // const cpjStatusAndNextJob = await initJointCPJService.data.data.currentRouting;


    return initJointCPJService;
  }

  updateWeldProcedures_DXCS(actionString) {
    // console.log(`XREF ${this.xrefId}  Sequence: ${this.currentXrefSeq}`);

    const url = EBDT_BASE + "/rest/cpj/weldproc";

    const payload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      action: actionString
      //action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
      // action: "W"  //W action will ONLY update weld procedures
      // action: "R"  //R action input does NOT update weld procedures.  It will return a report?
    };

    return axios
      .put(url, payload,CREDS_ERS)
      .then(res => {
        this.showResults(res);
        const responseStatus = res.data.status.status;

        if (responseStatus === "Failed") {
          notify(res.data.status.description, ERROR);
        } else {
          notify(res.data.status.description, SUCCESS);
          this.handleSubmit(this.xrefId);
        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  // *** Below functions are used specially for PDF Report. *****//
  getAllCPJSignatures(setAllCPJSignatures) {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getSignatures/${this.xrefId}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        displaySuccessfulResults(response);
        setAllCPJSignatures(response.data.data);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  getAllCPJRoutingsSummary(setAllCPJRoutingsSummary) {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getRoutingsSummary/${this.xrefId}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        displaySuccessfulResults(response);
        setAllCPJRoutingsSummary(response.data.data);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  getAllERSInformation(allXREFSequences, allSeqERSInfo, setAllSeqERSInfo) {
    const allSeqERSInfoCalls = allXREFSequences.map(xrefSequence =>
      this.getXREFExtraDetails(
        this.xrefId,
        xrefSequence,
        allSeqERSInfo,
        setAllSeqERSInfo
      )
    );

    //Promise.all takes an array of promises as input, and then returns a single Promise as output.
    //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
    return Promise.all(allSeqERSInfoCalls)
      .then(() => {
        return Promise.resolve("Success");
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
      });
  }

  getAllWeldProcedures(allXREFSequences, allSeqWeldProcs, setAllSeqWeldProcs) {
    const allSeqWeldProcCalls = allXREFSequences.map(xrefSequence =>
      this.getWeldProcedureBySequence(
        this.xrefId,
        xrefSequence,
        allSeqWeldProcs,
        setAllSeqWeldProcs
      )
    );

    //Promise.all takes an array of promises as input, and then returns a single Promise as output.
    //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
    return Promise.all(allSeqWeldProcCalls)
      .then(() => {
        return Promise.resolve("Success");
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
      });
  }

  getWeldProcedureBySequence(xref, xrefSequence, allSeqWeldProcs, setAllSeqWeldProcs) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      xrefSequence < 10
        ? `0${xrefSequence.toString()}`
        : xrefSequence.toString();

    const url = `${EBDT_BASE}/rest/ersso/weldprocedure/${xref}?seq=${updatedSequence}`;

    axios
      .get(url,CREDS_ERS)
      .then(response => {
        // console.log(`ERS Information for sequence ${updatedSequence}`);
        // console.log(response.data);

        const resJSONString = JSON.stringify(response.data);

        const packagedWeldProcData = JSON.parse(
          `{"xrefSequence": "${updatedSequence}", "weldProcedures": ${resJSONString}}`
        );

        setAllSeqWeldProcs(allSeqWeldProcs => [
          ...allSeqWeldProcs,
          packagedWeldProcData
        ]);
      })
      .catch(error => {
        console.log(error);
      });
  }

  getXREFExtraDetails(xref, xrefSequence, allSeqERSInfo, setAllSeqERSInfo) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      xrefSequence < 10
        ? `0${xrefSequence.toString()}`
        : xrefSequence.toString();

    const url = `${EBDT_BASE}/rest/ersso/info/${xref}?seq=${updatedSequence}`;

    axios
      .get(url,CREDS_ERS)
      .then(response => {
        // console.log(`ERS Information for sequence ${updatedSequence}`);
        // console.log(response.data);

        const resJSONString = JSON.stringify(response.data);

        const packagedERSInfoData = JSON.parse(
          `{"xrefSequence": "${updatedSequence}", "info": ${resJSONString}}`
        );

        setAllSeqERSInfo(allSeqERSInfo => [
          ...allSeqERSInfo,
          packagedERSInfoData
        ]);
      })
      .catch(error => {
        console.log(error);
      });
  }

  getAllWeldProcInsertTypes(weldProcedures, validConsumableInserts) {
    //Array of promises is an array, where each element is of type Promise. It is not itself a promise.

    const arrayOfPromises = weldProcedures.map(weldProcedure =>
      this.addConsumableInsertValidValues(
        weldProcedure.wp_tech_sht.trim(),
        weldProcedure.wp_revision.trim(),
        validConsumableInserts
      )
    );

    //Promise.all takes an array of promises as input, and then returns a single Promise as output.
    //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
    return Promise.all(arrayOfPromises)
      .then(() => {
        return Promise.resolve();
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
      });
  }

  // *** Below functions are used specially for XREF Sequence Viewer. *****//

  //DXC call used specific for XREF Sequence Viewer Section
  getExtraDetailsInfo_SV_DXCS(sequenceI, setExtraDetailsInformation) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    const url = `${EBDT_BASE}/rest/ersso/info/${this.xrefId}?seq=${updatedSequence}`;
    // const url = `${EBDT_BASE}/rest/ersso/info/${this.xrefId}?seq=999`;  //Use this to test a failure

    return axios
      .get(url,CREDS_ERS)
      .then(response => {
        // this.showResults(response);

        const responseStatus = response.statusText; //If this DXC Service returns status "OK" then it means success.

        if (responseStatus === "OK") {
          setExtraDetailsInformation(response.data);
          // notify(response.statusText, SUCCESS);
        } else {
          notify(
            `ERS Information Service Call Failed - ${response.statusText}`,
            ERROR
          );
          setExtraDetailsInformation(
            JSON.parse(
              `{"responseCode": "FAIL", "message": "ERS Information Service Call Failed"}`
            )
          );
        }
      })
      .catch(e => {
        notify(`ERS Information Service Call Failed - ${e.toString()}`, ERROR);
        setExtraDetailsInformation(
          JSON.parse(
            `{"responseCode": "FAIL", "message": "ERS Information Service Call Failed"}`
          )
        );
        // console.log(e);
      });
  }

  //DXC call to get Weld Procedures By Sequence used specific for XREF Sequence Viewer Section 
  getWeldProceduresBySeq_SV_DXCS(sequenceI, setWeldProcedures) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    const url = `${EBDT_BASE}/rest/ersso/weldprocedure/${this.xrefId}?seq=${updatedSequence}`;

    return axios
      .get(url,CREDS_ERS)
      .then(response => {
        const responseStatus = response.statusText; //If this DXC Service returns status "OK" then it means success.

        if (responseStatus === "OK") {
          setWeldProcedures(response.data.weldProcedure ? response.data.weldProcedure : []);
        } else {
          notify(
            `ERS Weld Procedures Service Call Failed - ${response.statusText}`,
            ERROR
          );
          setWeldProcedures(
            JSON.parse(
              `{"responseCode": "FAIL", "message": "ERS Weld Procedures Service Call Failed"}`
            )
          );
        }
      })
      .catch(e => {
        notify(`ERS Weld Procedures Service Call Failed - ${e.toString()}`, ERROR);
        setWeldProcedures(
          JSON.parse(
            `{"responseCode": "FAIL", "message": "ERS Weld Procedures Service Call Failed"}`
          )
        );
      });
  }

  //Get all CPJ Signatures used specific for XREF Sequence Viewer Section
  getAllSignatures_SV(sequenceI, setCPJSignaturesBySeq) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    // const updatedSequence = newSequence.length === 1 ? `0${newSequence}` : newSequence;

    const url = `${EBDT_BASE}/Mobile_ERS/rest/getSignatures/${this.xrefId}/${updatedSequence}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        setCPJSignaturesBySeq
          ? setCPJSignaturesBySeq(response.data.data)
          : null;
        displaySuccessfulResults(response);
        // return response.data.data;
      })
      .catch(error => {
        console.log(error);
      });
  }

  //Get CPJ Routing Summary Records by Seq used specific for XREF Sequence Viewer Section
  getRoutingsSummaryBySeq_SV(sequenceI, setRoutingSummaryRecords) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    const url = `${EBDT_BASE}/Mobile_ERS/rest/getRoutingsSummary/${this.xrefId}/${updatedSequence}`;

    return axios
      .get(url,CREDS_LOCAL)
      .then(response => {
        setRoutingSummaryRecords
          ? setRoutingSummaryRecords(response.data.data)
          : null;
        displaySuccessfulResults(response);
      })
      .catch(error => {
        console.log(error);
      });
  }
}
