const DESCRIBE = "DESCRIBE: PPLSCPJ getRoutings service";
const TEST_TITLE = "Testing PPLSCPJ getRoutings service";

const showResults = response => {
  console.log("Show results from service call");
  console.log(response.data);
};

describe(DESCRIBE, () => {
  test(TEST_TITLE, () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/PPLSCPJ/rest/getRoutings";
    const user = "weblogic";
    const pwd = "welcome1";

    return axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(res => {
        showResults(res);
        // console.log(res.data);
      })
      .catch(e => {
        console.log(e);
      });
  });
  test("Test TWWWOOO", () => {
    const axios = require("axios");

    const url = "http://ah886223eb:7001/PPLSCPJ/rest/getRoutingsSummary/TXREF/01";
    const user = "weblogic";
    const pwd = "welcome1";

    return axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(res => {
        showResults(res);
        // console.log(res.data);
      })
      .catch(e => {
        console.log(e);
      });
  });
});


  