const DESCRIBE =
  "*********** PPLSCPJ Insert Web Service Test(s) **************";
const TEST = "Testing Insert RoutingSummary";

//Use the body payload below to test a failure with 400 response
// const bodyPayLoad = {
//   id: {
//     xrefId: "123456",
//     xrefSeq: "02",
//     badge: " ",
//     dateTime: null
//   },
//   comments: "Test Comment that will fail with 400",
//   department: "604",
//   username: " "
// };

// private String xrefId;
// private String xrefSeq;
// private BigDecimal displayOrder;
// private String routingType;
// private String routingStatus;
// private Timestamp creationDate;
// private String additionalDetails;
// // private String processType;
// private String currentRouting;

//Use the body payload below to test a 200 successful insert
const bodyPayLoad = {
  id: {
    xrefId: null,
    xrefSeq: null,
    routingType: "WELD ROOT",
    processType: "P2"    
  },
  displayOrder: 3,
  currentRouting: "N",
  status: "S",
  creationDate: null,
  details: "Weld Root Added thru Method 1",
  hullNumber: 123,
  activated: "Y"
};

describe(DESCRIBE, () => {
  test(TEST, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/Mobile_ERS/rest/addOrUpdateRoutingSummary/ADD_1/01";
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
