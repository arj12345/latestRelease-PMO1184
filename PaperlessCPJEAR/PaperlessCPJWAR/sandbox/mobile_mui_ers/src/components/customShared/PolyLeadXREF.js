import axios from "axios";
import { CREDS_ERS, CREDS_LOCAL, EBDT_BASE, MOBILE_ERS_BASE } from "../../Constants";
import { convertRouting2ERS } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import { allLEADTypes, poly } from "../helpers/processTypeCheck";
import Bay from "./Bay";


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

  return axios.post(`${MOBILE_ERS_BASE}/initializeJoint`, payload, CREDS_LOCAL).catch(e => { throw new Error(e.response.data.message) });  //Important to catch the correct message from 500 error that will get thrown from service side code.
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
    this.bay = new Bay(info);
  }

  async initialize() {

    console.log(`***** BEGIN Initializing ${this.processType} ${this.xrefId}  *******`)
    let responseMessage = "Successfully Initialized";

    if (poly(this.processType)) {

      const convertService = await convertERSRouting(this.xrefId, false);
      const convertServiceStatus = await convertService.data.status.status;

      console.log(`Step 1: ERS 3 to 1 Conversion - ${convertServiceStatus}`)
      console.log(convertService)

      if (convertServiceStatus === "Success") { //If the ERS convert to one routing service passed then run the rest

        const initPolyService = await runPaperlessInitialize(this.xrefId, this.hull, this.jointNumber, this.userID, this.processType, this.currentXrefSeq);
        const mobileRouting = await initPolyService.data.data.currentRouting;

        console.log(`Step 2: Initialize Poly Paperless endpoint.  Initial Mobile Routing set to: ${mobileRouting}`)
        console.log(initPolyService);

        const dataPack = getURLAndPayload(this.processType, this.xrefId, this.currentXrefSeq, convertRouting2ERS(mobileRouting), convertRouting2ERS(mobileRouting))
        const setNextJobService = await setNextJob(dataPack.url, dataPack.payload);

        const nextJobStatus = await setNextJobService.data.status.status;

        console.log(`Step 3: Set NextJob Service - ${nextJobStatus}`)
        console.log(setNextJobService)

      } else { //If ERS conversion service failed return error message with ERROR: tag
        responseMessage = "ERROR: " + convertService.data.status.description;
      }
    }
    else if (allLEADTypes(this.processType)) { //LEAD type initialization will be similar to POLY but without the convert 3 - 1 service call. This could be added later if a service becomes available.

      const initPolyService = await runPaperlessInitialize(this.xrefId, this.hull, this.jointNumber, this.userID, this.processType, this.currentXrefSeq);
      const mobileRouting = await initPolyService.data.data.currentRouting;

      console.log(`Step 2: Initialize LEAD Paperless endpoint. Initial Mobile Routing set to:${mobileRouting}`)
      console.log(initPolyService);

      const urlAndPayload = getURLAndPayload(this.processType, this.xrefId, this.currentXrefSeq, convertRouting2ERS(mobileRouting), convertRouting2ERS(mobileRouting))
      const setNextJobService = await setNextJob(urlAndPayload.url, urlAndPayload.payload);

      const nextJobStatus = await setNextJobService.data.status.status;

      console.log(`Step 3: Set NextJob Service - ${nextJobStatus}`)
      console.log(setNextJobService)

    }


    return responseMessage;
  }



}
