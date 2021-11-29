import axios from "axios";
import { CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";
import { convertRouting2ERS } from "../helpers/cpjUtils";
import {poly } from "../helpers/processTypeCheck";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import Bay from "./Bay";

export default class PolyXREF {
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

    // console.log(this.bay.getJointNum());
    // console.log(this.bay.getSecondaryID());
    // console.log(this.bay.getSecondaryIDExtension());
    // console.log(this.bay.getBay1());
    // console.log(this.bay.getBay2());
    // console.log("CODE: " + this.bay.getCode());
    // console.log("LEVEL: " + this.bay.getLevel());
    // console.log("CODE & LEVEL: " + this.bay.getCodeWithLevel());

  }


  async initialize() {

    console.log("***** BEGIN Initializing Poly XREF Record  *******")
    console.log(`Next Job ${this.info.nextJob}`)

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

    const initPolyService = await axios
      .post(`${MOBILE_ERS_BASE}/initializeJoint`, payload, CREDS_LOCAL).catch(e => { throw new Error(e.response.data.message) });  //Important to catch the correct message from 500 error that will get thrown from service side code.

    const mobileRouting = await initPolyService.data.data.currentRouting;

    console.log("Step 1: Initialize Poly Paperless endpoint completed")
    console.log(initPolyService);

    //This currently only works on POLY xrefs and not LEAD so skip step for LEAD for now.
    if (mobileRouting  && poly(this.processType)) {
      const urlAndPayload = getURLAndPayload(this.processType, this.xrefId, this.currentXrefSeq, convertRouting2ERS(mobileRouting), convertRouting2ERS(mobileRouting))
      const url = urlAndPayload.url
      const statusNextJobPayload = urlAndPayload.payload;

      const setNextJob = await axios.post(url, statusNextJobPayload, CREDS_ERS)

      console.log(`Step 2:  Next Job set to ${setNextJob}`)
      console.log(setNextJob);
    }

    return initPolyService;
  }



}
