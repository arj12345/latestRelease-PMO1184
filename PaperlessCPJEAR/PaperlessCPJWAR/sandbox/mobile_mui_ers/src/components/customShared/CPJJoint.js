import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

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

const localServerUser = "weblogic";
const localServerPass = "welcome1";

const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

export default class CPJJoint {
  constructor(
    xrefId,
    currentXrefSeq,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit
  ) {
    // console.log(userInfo);
    this.xrefId = xrefId;
    this.currentXrefSeq = currentXrefSeq;
    this.processType = processType;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.userID = userInfo ? userInfo.userid : null;
    // this.userID = userInfo.surname;
    this.handleSubmit = handleSubmit;
  }
  initJoint() {
    console.log("Initialize Joint ->" + this.xrefId);

    const payload = {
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

    const url = `${MOBILE_ERS_BASE}/initializeJoint`;

    axios
      .post(url, JSON.stringify(payload), {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            //notify(response.data.message, SUCCESS);
            this.initJointGetWeldProcsAndSetCPJStatus(response.data.data.currentRouting);

            // this.statusNextJob_DXCS(
            //   this.xrefId,
            //   this.currentXrefSeq,
            //   response.data.data.currentRouting
            // );
            // this.handleSubmit(this.xrefId);
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
        }
      );
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }

  getCurrentRoutingFromRoutingsSummaryTable() {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getCurrentRouting/${this.xrefId}/${this.currentXrefSeq}`;

    return axios
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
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
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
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
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
      .then(response => {
        displaySuccessfulResults(response);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  statusNextJob_DXCS(xref, sequence, currentRouting) {
    const url = EBDT_BASE + "/rest/cpj/routing";

    const payload = {
      xref: xref,
      seq: sequence,
      cpj_status: currentRouting, 
      next_job: currentRouting
    };

    return axios
      .post(url, payload, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        this.showResults(res);
        this.handleSubmit(xref);
        notify(res.data.status.description, SUCCESS);
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  initJointGetWeldProcsAndSetCPJStatus(currentRouting) {

    const url = EBDT_BASE + "/rest/cpj/weldproc";

    const payload = {
      xref: this.xrefId,
      seq: this.currentXrefSeq,
      action: "A"
      //action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
      // action: "W"  //W action will ONLY update weld procedures
      // action: "R"  //R action input does NOT update weld procedures.  It will return a report?
    };

    return axios
      .put(url, payload, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        this.showResults(res);
        debugger;
        const responseStatus = res.data.status.status;

        if (responseStatus === "Failed") {
          notify(res.data.status.description, ERROR);
        } else {
          debugger;
          notify(res.data.status.description, SUCCESS);
          this.statusNextJob_DXCS(this.xrefId, this.currentXrefSeq, currentRouting)

        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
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
      .put(url, payload, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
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
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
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
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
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
        return Promise.resolve();
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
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
      .get(url)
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
    //  const fetchAndCheckMic = ((micNumber) => axios.get(EBDT_BASE + "/rest/cpj/md/" + micNumber,{auth: {username: user,password: pwd}}).then(response => checkForError(response, micNumber, micNumberMaterialMap)));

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
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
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

  //Get all CPJ Signatures used specific for XREF Sequence Viewer Section
  getAllSignatures_SV(sequenceI, setCPJSignaturesBySeq) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    // const updatedSequence = newSequence.length === 1 ? `0${newSequence}` : newSequence;
    // debugger

    const url = `${EBDT_BASE}/Mobile_ERS/rest/getSignatures/${this.xrefId}/${updatedSequence}`;

    return axios
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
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
      .get(url, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })
      .then(response => {
        // debugger;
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
