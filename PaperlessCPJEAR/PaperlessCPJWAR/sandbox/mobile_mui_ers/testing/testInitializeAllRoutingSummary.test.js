const DESCRIBE =
  "*********** PPLSCPJ Initialize All Routing Summary Test(s) **************";
const TEST = "Initialize All RoutingSummary";


describe(DESCRIBE, () => {
  xtest(TEST, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/Mobile_ERS/rest/initRoutingsSummary/ABCDE/01/P2";
    const user = "weblogic";
    const pwd = "welcome1";

    let returnedResponseCode = "";

    //Post Call still seems to need a body parameter so give it null.  Everything will be initialized through the header parameters 
    // And data records from the Routing Types table.  Nothing in JSON boday payload is needed for this call.
    return axios
      .post(url, null, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        returnedResponseCode = response.status;
        displaySuccessfulResults(response);

        //Assert or test to make sure that service returned code passed.  Should always be 200 if successful
        expect(returnedResponseCode).toBe(200);
      })
      .catch(error => {
        returnedResponseCode = error.response.status;
        displayErrors(error);

        //Assert or test to make sure that service returned a failed code of 400
        expect(returnedResponseCode).toBe(400);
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
