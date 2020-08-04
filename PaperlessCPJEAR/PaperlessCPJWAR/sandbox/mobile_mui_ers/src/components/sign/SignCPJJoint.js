import axios from "axios";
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

const getSignAction = (signatureType) =>{

  // "Sign", "Partial", "Kick"

  if(signatureType === "Sign"){
    return "S";
  }
  else if(signatureType === "Partial"){
    return "P";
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
    comment,
    userInfo,
    cpjSignOQEData,
    cpjFillerData,
    handleSubmit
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
    this.comment = comment;
    this.userID = userInfo.userid;
    this.userBadge = userInfo.badge;
    this.cpjSignOQEData = cpjSignOQEData;
    this.cpjFillerData = cpjFillerData;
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
        comments: this.comment, //Must not exceed 20 characters.
        dateTime: null,
        id: null
      },
      routingOqeList: this.cpjSignOQEData,
      fillerOqeList: this.cpjFillerData
    };

    const url = "PPLSCPJ/rest/executeSign";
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
            notify(response.data.message, SUCCESS);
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
}
