const DESCRIBE =
  "*********** PPLSCPJ Insert Web Service Test(s) **************";
const TEST = "Testing Insert Comment";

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

//Use the body payload below to test a 200 successful insert
const bodyPayLoad = {
  id: {
    xrefId: null,
    xrefSeq: "99",
    badge: "136911",
    dateTime: null    //Web Service Side will take care of current timestamp.
  },
  comments: "Successful 200 comment insert.",
  department: "604",
  username: "nla"
};

describe(DESCRIBE, () => {
  test.skip(TEST, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/Mobile_ERS/rest/addComment/INPUT";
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
