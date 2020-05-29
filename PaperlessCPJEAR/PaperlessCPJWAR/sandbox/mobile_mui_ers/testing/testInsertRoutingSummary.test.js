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
    xrefId: "ABCDE",
    xrefSeq: "01",
    routingType: "WELD ROOT",
    processType: "P2"    
  },
  displayOrder: 3,
  routingStatus: "K",
  creationDate: null,
  additionalDetails: "Extra Details For this Routing Summary",
  currentRouting: "Y"
};

describe(DESCRIBE, () => {
  test(TEST, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/PPLSCPJ/rest/addRoutingSummary/XREFINPUT";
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
