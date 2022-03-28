import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING, CREDS_ERS, CREDS_LOCAL } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { convertRouting2ERS } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload"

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

export default class XREFSeqViewerServices {
  constructor(
    xrefId
  ) {
    this.xrefId = xrefId;
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }

  // *** Below functions are used specially for PDF Report. *****//
  getAllCPJSignatures(setAllCPJSignatures) {
    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getSignatures/${this.xrefId}`;

    return axios
      .get(url, CREDS_LOCAL)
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
      .get(url, CREDS_LOCAL)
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

  getAllBayDesignData() {

  }

  getWeldProcedureBySequence(xref, xrefSequence, allSeqWeldProcs, setAllSeqWeldProcs) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      xrefSequence < 10
        ? `0${xrefSequence.toString()}`
        : xrefSequence.toString();

    const url = `${EBDT_BASE}/rest/ersso/weldprocedure/${xref}?seq=${updatedSequence}`;

    axios
      .get(url, CREDS_ERS)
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
      .get(url, CREDS_ERS)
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
      .get(url, CREDS_ERS)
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
      .get(url, CREDS_ERS)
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

  //DXC call to get Bay Design Data By Sequence used specific for XREF Sequence Viewer Section 
  getBayDesignDataBySeq_SV_DXCS(sequenceI, setBayDesignData, leadOrPoly) {

    let leadOrPolyForURL = "TBD"

    if(leadOrPoly === "POLY"){
      leadOrPolyForURL = "poly"
    }
    else if(leadOrPoly === "LEAD"){
      leadOrPolyForURL = "lead"
    }

    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    // const url = `${EBDT_BASE}/rest/ersso/weldprocedure/${this.xrefId}?seq=${updatedSequence}`;
    const url = `${EBDT_BASE}/rest/shielding/${leadOrPolyForURL}/${this.xrefId}/requirements?seq=${updatedSequence}`;

    return axios
      .get(url, CREDS_ERS)
      .then(response => {
        const responseStatus = response.statusText; //If this DXC Service returns status "OK" then it means success.

        if (responseStatus === "OK") {
          if(leadOrPoly === "POLY"){
            setBayDesignData(response.data.polyInstallReq ? response.data.polyInstallReq : []);
          }
          else if(leadOrPoly === "LEAD"){
            setBayDesignData(response.data.leadInstallReq ? response.data.leadInstallReq : []);
          }

        } else {
          notify(
            `ERS Bay Design Service Call Failed - ${response.statusText}`,
            ERROR
          );
          setBayDesignData(
            JSON.parse(
              `{"responseCode": "FAIL", "message": "ERS Bay Design Service Call Failed"}`
            )
          );
        }
      })
      .catch(e => {
        notify(`ERS Bay Design Service Call Failed - ${e.toString()}`, ERROR);
        setBayDesignData(
          JSON.parse(
            `{"responseCode": "FAIL", "message": "ERS Bay Design Service Call Failed"}`
          )
        );
      });
  }

  //Get all CPJ Signatures used specific for XREF Sequence Viewer Section
  getAllSignatures_SV(sequenceI, setSignaturesBySeq) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    // const updatedSequence = newSequence.length === 1 ? `0${newSequence}` : newSequence;

    const url = `${EBDT_BASE}/Mobile_ERS/rest/getSignatures/${this.xrefId}/${updatedSequence}`;

    return axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        setSignaturesBySeq
          ? setSignaturesBySeq(response.data.data)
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
      .get(url, CREDS_LOCAL)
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

  //Get Stop Light Status Records by Seq used specific for XREF Sequence Viewer Section
  getStopLightStatusBySequence(sequenceI, setStopLightStatus) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getStopLightStatus/${this.xrefId}/${updatedSequence}`;

    return axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        setStopLightStatus
          ? setStopLightStatus(response.data.data)
          : null;
        displaySuccessfulResults(response);
      })
      .catch(error => {
        console.log(error);
      });
  }


  getThicknessSummaryBySequence(sequenceI, setThicknessSummaryDataBySeq) {
    //Since the xref sequence might be less than 10 we should check and prefix wit 0 if needed.
    const updatedSequence =
      sequenceI < 10 ? `0${sequenceI.toString()}` : sequenceI.toString();

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getThicknessSummary/${this.xrefId}/${updatedSequence}`;
    return axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        setThicknessSummaryDataBySeq
          ? setThicknessSummaryDataBySeq(response.data.data)
          : null;
        displaySuccessfulResults(response);
      })
      .catch(error => {
        console.log(error);
      });
  }
}
