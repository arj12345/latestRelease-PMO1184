const DESCRIBE =
  "*********** PPLSCPJ Insert or Update Web Service Test(s) **************";
const TEST_INSERT = "Testing Insert RoutingSummary";
const TEST_UPDATE = "Testing Update, Existing Record must be created first";


//Use the body payload below to test a 200 successful insert
const bodyPayLoad = {
  id: {
    xrefId: null,
    xrefSeq: null,
    routingType: "FIT",
    processType: "P2"    
  },
  displayOrder: 3,
  currentRouting: "Y",
  status: "O",
  creationDate: null,
  details: "FIT Routing added Method 2",
  hullNumber: 123,
  activated: "Y"
};

//Use the body payload below to test a 200 successful update
const updateBodyPayLoad = {
  id: {
    xrefId: null,
    xrefSeq: null,
    routingType: "QA_INSPECTION",
    processType: "P2"    
  },
  displayOrder: 1,
  currentRouting: "O",
  status: "S",
  creationDate: null,
  details: "QA Added and Signed!",
  hullNumber: 123,
  activated: "Y"
};

describe(DESCRIBE, () => {
  test(TEST_INSERT, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/Mobile_ERS/rest/routingSummary/ADD/ADD_2/01";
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
  test(TEST_UPDATE, () => {
    const axios = require("axios");

    //Add service must be done first before it can be updated.  Run add service first.
    // const url = "http://ah886223eb:7001/Mobile_ERS/rest/routingSummary/add/UPDTE/01";

    //Update service can be tested after existing record was added.  Change body payload to test update.
    const url = "http://ah886223eb:7001/Mobile_ERS/rest/routingSummary/update/UPDTE/01";

    const user = "weblogic";
    const pwd = "welcome1";

    let returnedResponseCode = "";

    return axios
      .post(url, updateBodyPayLoad, {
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
