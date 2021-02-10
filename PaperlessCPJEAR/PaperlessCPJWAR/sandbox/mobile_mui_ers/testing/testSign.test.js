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

// const signoffPayLoad = (xrefId, xrefSeq, signType, username, badge, routingType, comments, dateTime, id) => {
//     const payload = {
//       xrefId: xrefId,
//       xrefSeq: xrefSeq,
//       signType: signType,
//       username: username,
//       badge: badge,
//       routingType: routingType,
//       comments: comments,
//       dateTime: dateTime,
//       id: id
//     };

//     return payload;
//   };

//Use the body payload below to test a 200 successful insert
const signoffPayLoad = {
    processType:"P2",
    action:"S",
    condition:"GRADE==A",
    jointNumber:"testJ",
    hull:"800",
    routingSignatureRecord: {
        xrefId: "ABCDE",
        xrefSeq: "01",
        signType: "S",
        username: "cluzzi",
        badge: "111111",
        routingType: "FIT",
        comments: "testcomments",
        dateTime: null,
        id: null
    },
    routingOqeList:[
        {
            id:{
                name: "oqe1",
                signatureId: 0
            },
            counter: 1,
            value: "test oqe value",
        },
        {
            id:{
                name: "oqe2",
                signatureId: 0
            },
            counter: 2,
            value: "test oqe value 2",
        },
    ],
    fillerOqeList:[
      {
          id:{
              counter: 1,
              signatureId: 0
          },
          fillerMatSize: "testSize",
          fillerMatType: "testType",
          fillerMic: "testMIC"
      },
      {
        id:{
            counter: 2,
            signatureId: 0
        },
        fillerMatSize: "testSize",
        fillerMatType: "testType",
        fillerMic: "testMIC"
      },
  ]
  };

describe(DESCRIBE, () => {
  test(TEST_TITLE, () => {
    const axios = require("axios");

    const url = "http://ah886215eb:7001/Mobile_ERS/rest/executeSign";
    const user = "weblogic";
    const pwd = "welcome1";

    return axios
      .post(url, signoffPayLoad
      , {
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


  