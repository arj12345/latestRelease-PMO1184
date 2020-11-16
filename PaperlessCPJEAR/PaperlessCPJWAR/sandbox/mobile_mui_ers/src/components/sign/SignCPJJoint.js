import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE, MOBILE_ERS_BASE } from "../../Constants";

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

const getSignAction = (signatureType) =>{

  // "Sign", "Partial", "Kick"

  if(signatureType === "Sign"){
    return "S";
  }
  else if(signatureType === "Partial"){
    return "Z";
  }
  else if(signatureType === "Kick"){
    return "K";
  }
  else{
    return "?"   //Should never get here, unless signatureTypes are defined incorrectly.
  }

}

export default class SignCPJJoint {
  constructor(
    xrefId,
    xrefSeq,
    signatureType,
    routingType,
    processType,
    condition,
    hull,
    jointNumber,
    subRoute,
    comment,
    userInfo,
    cpjSignOQEData,
    cpjFillerData,
    allAdminUpdatePendingRecords,
    handleSubmit,
  ) {
    console.log(cpjSignOQEData);
    
    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.action = getSignAction(signatureType);
    this.routingType = routingType;
    this.processType = processType;
    this.condition = condition;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.subRoute = subRoute;
    this.comment = comment;
    this.userID = userInfo.userid;
    this.userBadge = userInfo.badge;
    this.cpjSignOQEData = cpjSignOQEData;
    this.cpjFillerData = cpjFillerData;
    this.allAdminUpdatePendingRecords =  allAdminUpdatePendingRecords;
    this.handleSubmit = handleSubmit;
  }
  executeSign() {

    // alert(this.condition)  //Debug to see the condition that is being passed through

    const payload = {
      processType: this.processType,
      action: this.action,
      condition: this.condition,
      jointNumber: this.jointNumber,
      hull: this.hull,
      routingSignatureRecord: {
        xrefId: this.xrefId,
        xrefSeq: this.xrefSeq,
        signType: this.action,
        username: this.userID,
        badge: this.userBadge,
        routingType: this.routingType,
        subRoute: this.subRoute,
        comments: this.comment, //Must not exceed 20 characters.
        dateTime: null,
        id: null
      },
      routingOqeList: this.cpjSignOQEData,
      fillerOqeList: this.cpjFillerData,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords,
    };

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}executeSign`;
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, JSON.stringify(payload), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            this.dxcStatusNextJob(this.xrefId, this.xrefSeq, response.data.data);
            //notify(response.data.message, SUCCESS);
            this.handleSubmit(this.xrefId);
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
        }
      );
  }


  dxcStatusNextJob (xref, sequence, currentRouting){
    const url = EBDT_BASE + "/rest/cpj/routing";

    //Below credentials are strictly used for testing locally.  This shall be removed prior to TO.
    const user = "EQACPJSign"

    const pwd = "LDAP?test1"

    let cpjStatus = currentRouting

    if(this.action==="K"){
      cpjStatus = "KICKED"
    }

    if(currentRouting==="COMPLETE"){
      cpjStatus = "SOLD"
    }

    const payload = {
      xref: xref,
      seq: sequence,
      cpj_status: cpjStatus,
      next_job: currentRouting
    };

    return axios
      .post(url, payload
      , {
        auth: {
          username: user,
          password: pwd
        }})
      .then(res => {
        this.showResults(res);
        notify(res.data.status.description, SUCCESS);
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
    
  }

  showResults(response){
    console.log("Show results from service call");
    console.log(response.data);
  };
}
