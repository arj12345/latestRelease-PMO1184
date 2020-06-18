import axios from "axios";
import { EBDT_BASE } from "../../Constants";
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

export default class CPJJoint {
  constructor(
    xrefId,
    xrefSeq,
    processType,
    hull,
    jointNumber,
    userInfo,
    handleSubmit
  ) {

    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.processType = processType;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.userID = userInfo.userid;
    // this.userID = userInfo.surname;
    this.handleSubmit = handleSubmit;
  }
  initJoint() {
    console.log("Initialize Joint ->" + this.xrefId);
    // alert("Initialize Joint ->" + this.xrefId);

    const payload = {
      xrefId: this.xrefId,
      currentRouting: null, //Handled on web service end.  Current Routing needs to be queried from the state transition table.
      hull: this.hull,
      jointNo: this.jointNumber,
      lastModified: null, //Timestamp handled on web service end.  Should be timestamped and persisted to DB at the very last moment.
      lastModifiedUser: this.userID,
      processType: this.processType,
      status: "O", //Initial Joint Record inserted should always be Open = "O"
      xrefSeq: this.processType
    };

    const url = `PPLSCPJ/rest/initializeJoint/${this.xrefId}/${this.xrefSeq}/P2`;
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
            this.handleSubmit();
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
        }
      );
  }

  getCurrentRoutingFromRoutingsSummaryTable() {

    const url =`${EBDT_BASE}PPLSCPJ/rest/getCurrentRouting/${this.xrefId}/${this.xrefSeq}`;
    const user = "weblogic";
    const pwd = "welcome1";

    console.log(url);

    return axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        displaySuccessfulResults(response);
      })
      .catch(error => {
        displayErrors(error);
      });
  }

  getOverallDataRecord() {
    const url =`${EBDT_BASE}PPLSCPJ/rest/getOverallData/${this.xrefId}`;

    // const url = EBDT_BASE + "http://ah886223eb:7001/PPLSCPJ/rest/getOverallData/" + this.xrefId;

    const user = "weblogic";
    const pwd = "welcome1";

    console.log(url);

    return axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        displaySuccessfulResults(response);
      })
      .catch(error => {
        displayErrors(error);
      });
  }
}
