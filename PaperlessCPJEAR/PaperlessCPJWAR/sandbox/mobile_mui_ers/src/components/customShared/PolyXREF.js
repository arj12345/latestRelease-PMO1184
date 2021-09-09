import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING, CREDS_ERS, CREDS_LOCAL } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import {convertRouting2ERS} from "../helpers/cpjUtils";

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
    .post(`${MOBILE_ERS_BASE}/initializeJoint`, payload, CREDS_LOCAL).catch(e => {throw new Error(e.response.data.message)});  //Important to catch the correct message from 500 error that will get thrown from service side code.
    debugger
    
    console.log("Step 1: Initialize Poly Paperless endpoint completed")
    console.log(initPolyService);

    return initPolyService;
  }


 
}
