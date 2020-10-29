import axios from "axios";

const DESCRIBE = "*********** PPLSCPJ GET Web Service Test(s) **************";
const TEST = "Test getCurrentRouting Record from Routing Summary Table";
const TEST2 = "Test get current routing Record from the overall data table";

const getUserInformation = () => {

  const user = "";
  const pwd = "";
  const userInformation = "https://ebdtw-dev.ebnet.gdeb.com/rest_ejb/was.1/user/personInfo";

  // .post(url, JSON.stringify(payload), {
  //   auth: {
  //     username: user,
  //     password: pwd
  //   }
  // })

    axios
      .get(userInformation, {auth: {
        username: user,
        password: pwd
      }})
      .then(response => {
        console.log(response);
      })
      .catch(function(error) {
        console.log(error);
      });
  }

describe(DESCRIBE, () => {

  test(TEST, () => {
     getUserInformation();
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
