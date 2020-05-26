const DESCRIBE = "*********** PPLSCPJ INSERT services   **************";
const TEST_TITLE = "Testing PPLSCPJ executeSign service";

// const obj = {
//   "process_type": "P3",
//   "sequence":"12",
//   "routing_type":"Callhan Test",
//   "display_name":"Display Name Test"
// };

const showResults = response => {
  console.log("Show results from service call");
  console.log(response.data);
};

const signoffPayLoad = (xrefId, xrefSeq, signType, username, badge, routingType, comments, dateTime, id) => {
    const payload = {
      xrefId: xrefId,
      xrefSeq: xrefSeq,
      signType: signType,
      username: username,
      badge: badge,
      routingType: routingType,
      comments: comments,
      dateTime: dateTime,
      id: id
    };

    return payload;
  };

describe(DESCRIBE, () => {
  test(TEST_TITLE, () => {
    const axios = require("axios");

    const url = "http://ah886215eb:7001/PPLSCPJ/rest/executeSign";
    const user = "weblogic";
    const pwd = "welcome1";

    return axios
      .post(url, JSON.stringify(
        signoffPayLoad("test", "01", "test", "test", "test", "test", "test")
      ), {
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


  