import axios from "axios";
import { CREDS_ERS, CREDS_LOCAL, EBDT_BASE, MOBILE_ERS_BASE } from "../../Constants";
import { INIT_ALLOWED_BAY_STATUS } from "../../constants/PolyConstants";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import { allLEADTypes, poly } from "../helpers/processTypeCheck";
import Bay from "./Bay";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";


const convertERSRouting = (xrefID, revertFlag) => {

  const payload = {
    xref: xrefID,
    revert: revertFlag
  };

  return axios.post(`${EBDT_BASE}/rest/shielding/poly/convert`, payload, CREDS_ERS).catch(e => { throw new Error(e.response.data.message) });  //Important to catch the correct message from 500 error that will get thrown from service side code.
}

const setNextJob = (url, payload) => {
  return axios.post(url, payload, CREDS_ERS).catch(e => { throw new Error(e.response.data.message) });  //Important to catch the correct message from 500 error that will get thrown from service side code.
}

const runPaperlessInitialize = (xref, hull, jointNumber, userID, processType, currentXrefSeq) => {

  const payload = {
    xrefId: xref,
    currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
    hull: hull,
    jointNo: jointNumber,
    lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
    lastModifiedUser: userID,
    processType: processType,
    status: "O", //Initial Joint Record inserted should always be Open = "O"
    currentXrefSeq: currentXrefSeq
  };

  return axios.post(`${MOBILE_ERS_BASE}/initializeJoint`, payload, CREDS_LOCAL).catch(e => {
    if (!e.response.data.success) { //500 error e.g. User Permission error thrown on mobile service side.
      console.log("Cleanup the 500 error.  " + e.response.data.message);
      convertERSRouting(xref, true);  //Clean and go back to 3 ERS routings since we are chaining DXC and Mobile services. 
    }
    throw new Error(e.response.data.message)
  });  //Important to catch the correct message from 500 error that will get thrown from service side code.
}

export default class PolyLeadXREF {
  constructor(
    xrefId,
    currentXrefSeq,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit,
    info,
    bayDesignReqs
  ) {
    this.xrefId = xrefId;
    this.currentXrefSeq = currentXrefSeq;
    this.processType = processType;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.userID = userInfo ? userInfo.surname.toUpperCase() : null;
    this.handleSubmit = handleSubmit;
    this.info = info;
    this.bayDesignReqs = bayDesignReqs
    this.bay = new Bay(info);
  }


  async initialize() {
    console.log(`***** BEGIN Initializing ${this.processType} ${this.xrefId}  *******`)
    let responseMessage = "Successfully Initialized";

    let skipERSConversion = this.currentXrefSeq > 1 ? true : false;  //The ERS convert to one routing is not allowed on sequences greater than one.

    console.log(this.bayDesignReqs)

    //TODO:  Should be bayStatus = AP allow through.  For testing we need to allow through on blanks and use comment field for now
    // const bayStatus = this.bayDesignReqs&&this.bayDesignReqs.bayStatus;
    // const bayStatus = this.bayDesignReqs && this.bayDesignReqs.polyInstallReq && this.bayDesignReqs.polyInstallReq.comment;
    const bayStatus = this.bayDesignReqs && this.bayDesignReqs.polyInstallReq && this.bayDesignReqs.polyInstallReq.bayStatus;

    // if(bayStatus === "AP"){  
    // if(bayStatus !== "FR"){  
    if (poly(this.processType) && bayStatus !== INIT_ALLOWED_BAY_STATUS) {  //TODO: Swap once we have good test data, Error message to user if not correct bay status
      responseMessage = "ERROR: Bay Status not at AP.  Current Status: " + bayStatus;
    }
    else {
      let convertServiceStatus;

      if (poly(this.processType)) {

        if (!skipERSConversion) {

          const convertService = await convertERSRouting(this.xrefId, false);
          convertServiceStatus = await convertService.data.status.status;

          console.log(`Step 1: ERS 3 to 1 Conversion - ${convertServiceStatus}`)
          console.log(convertService)
        }

        if (convertServiceStatus === "Success" || skipERSConversion) { //If the ERS convert to one routing service call passed or was skipped then run the rest

          const initPolyService = await runPaperlessInitialize(this.xrefId, this.hull, this.jointNumber, this.userID, this.processType, this.currentXrefSeq);
          const mobileRouting = await initPolyService.data.data.currentRouting;

          console.log(`Step 2: Initialize Poly Paperless endpoint.  Initial Mobile Routing set to: ${mobileRouting}`)
          console.log(initPolyService);

          const dataPack = getURLAndPayload(this.processType, this.xrefId, this.currentXrefSeq, convertRoutingNameToDesktop(mobileRouting, this.processType), convertRoutingNameToDesktop(mobileRouting, this.processType))
          const setNextJobService = await setNextJob(dataPack.url, dataPack.payload);

          const nextJobStatus = await setNextJobService.data.status.status;

          console.log(`Step 3: Set NextJob Service - ${nextJobStatus}`)
          console.log(setNextJobService)

        } else { //If ERS conversion service failed return error message with ERROR: tag
          responseMessage = "ERROR: " + convertService.data.status.description;
        }
      }
      else if (allLEADTypes(this.processType)) { //LEAD type initialization will be similar to POLY but without the convert 3 - 1 service call.  Also nextJob service does not work on LEAD types. These could be added later if a service becomes available.

        const initPolyService = await runPaperlessInitialize(this.xrefId, this.hull, this.jointNumber, this.userID, this.processType, this.currentXrefSeq);
        const mobileRouting = await initPolyService.data.data.currentRouting;

        console.log(`Step 1: Initialize LEAD Paperless endpoint. Initial Mobile Routing set to:${mobileRouting}`)
        console.log(initPolyService);

        const dataPack = getURLAndPayload(this.processType, this.xrefId, this.currentXrefSeq, convertRoutingNameToDesktop(mobileRouting, this.processType), convertRoutingNameToDesktop(mobileRouting, this.processType))
        const setNextJobService = await setNextJob(dataPack.url, dataPack.payload);

        const nextJobStatus = await setNextJobService.data.status.status;

        console.log(`Step 3: Set NextJob Service - ${nextJobStatus}`)
        console.log(setNextJobService)

      }
    }



    return responseMessage;
  }



}
