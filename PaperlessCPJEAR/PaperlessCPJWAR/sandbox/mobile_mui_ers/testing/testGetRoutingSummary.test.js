const DESCRIBE = "*********** PPLSCPJ GET Web Service Test(s) **************";
const TEST = "Testing getRoutingSummary";

describe(DESCRIBE, () => {
  xtest(TEST, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/Mobile_ERS/rest/getRoutingsSummary/TXREF/01";
    const user = "weblogic";
    const pwd = "welcome1";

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
  });
});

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
