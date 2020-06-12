import axios from "axios";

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
  constructor(xrefId, xrefSeq) {
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
  }
  getCurrentRoutingFromRoutingsSummaryTable() {
    const url =
      "http://ah886223eb:7001/PPLSCPJ/rest/getCurrentRouting/" + this.xrefId + "/" + this.xrefSeq;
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
    const url =
      "http://ah886223eb:7001/PPLSCPJ/rest/getOverallData/" + this.xrefId 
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
