const DESCRIBE =
  "*********** PPLSCPJ Initialize Joint (Add Weld Procedure aka Print CPJ Card) Test(s) **************";
const TEST = "Initialize Joint Test";

const bodyPayLoad = {
  xrefId: "ABCDE",
  currentRouting: "FINAL",
  hull: "789",
  jointNo: "BODY-JOINT",
  lastModified: null,
  lastModifiedUser: "Y",
  processType: "P2",
  status: "O",
  xrefSeq: "01",
};

describe(DESCRIBE, () => {
  test(TEST, () => {
    const axios = require("axios");

    //"/initializeJoint/{xref}/{sequence}/{processType}";

    const url =
      "http://ah886223eb:7001/Mobile_ERS/rest/initializeJoint";
    const user = "weblogic";
    const pwd = "welcome1";

    let returnedResponseCode = "";

    return axios
      .post(url, bodyPayLoad, {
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
