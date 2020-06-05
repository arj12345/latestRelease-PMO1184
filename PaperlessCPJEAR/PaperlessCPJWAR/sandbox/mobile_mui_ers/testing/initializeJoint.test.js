const DESCRIBE =
  "*********** PPLSCPJ Initialize Joint (Add Weld Procedure aka Print CPJ Card) Test(s) **************";
const TEST = "Initialize Joint Test";

// private String xrefId;
// private String currentRouting;
// private String hull;
// private String jointNo;
// private Timestamp lastModified;
// private String lastModifiedUser;
// private String processType;
// private String status;
// private String xrefSeq;

//Use the body payload below to test a 200 successful insert
// const bodyPayLoad = 
//   {
//     "xrefId": "89222",
//     "currentRouting": "TACK",
//     "hull": "897",
//     "jointNo": "A1-3124",
//     "lastModified": "2020-05-08T11:05:42Z",
//     "lastModifiedUser": null,
//     "processType": "P2",
//     "status": "O",
//     "xrefSeq": "01"
//   };

const bodyPayLoad = {
  xrefId: null,
  currentRouting: "FINAL",
  hull: "789",
  jointNo: "BODY-JOINT",
  lastModified: null,
  lastModifiedUser: "Y",
  processType: null,
  status: "Q",
  xrefSeq: null,
};

describe(DESCRIBE, () => {
  test(TEST, () => {
    const axios = require("axios");

    //"/initializeJoint/{xref}/{sequence}/{processType}";

    const url =
      "http://ah886223eb:7001/PPLSCPJ/rest/initializeJoint/RRRU1/01/P2";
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
