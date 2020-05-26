const DESCRIBE = "*********** PPLSCPJ INSERT services   **************";
const TEST_TITLE = "Testing PPLSCPJ getRoutings service";

const obj = {
  "process_type": "P3",
  "sequence":"12",
  "routing_type":"Callhan Test",
  "display_name":"Display Name Test"
};

const showResults = response => {
  console.log("Show results from service call");
  console.log(response.data);
};

describe(DESCRIBE, () => {
  test(TEST_TITLE, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/PPLSCPJ/rest/addRouting";
    const user = "weblogic";
    const pwd = "welcome1";

    return axios
      .post(url, obj, {
        auth: {
          username: user,
          password: pwd
        }
      }
      )
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  });
});


  