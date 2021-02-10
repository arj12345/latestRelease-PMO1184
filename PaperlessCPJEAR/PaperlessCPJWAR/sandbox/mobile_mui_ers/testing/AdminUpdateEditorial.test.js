const DESCRIBE = "*********** PPLSCPJ INSERT services   **************";
const TEST_TITLE = "Testing PPLSCPJ adminUpdateEditorial service";

const showResults = response => {
  console.log("Show results from service call");
  console.log(response.data);
};

//Use the body payload below to test a 200 successful insert
const signoffPayLoad = 
{signaturesWithOqesAndFillers:[
{
    processType:"P2",
    originalSignatureId:287,
    condition:"",
    jointNumber:"",
    hull:"",
    routingSignatureRecord: {
        xrefId: "5ZYKW",
        xrefSeq: "01",
        signType: "P",
        username: "cluzzi",
        badge: "153226",
        routingType: "WELD INT OR FINAL",
        comments: "Test Comment",
        dateTime: null,
        id: null
    },
    routingOqeList:[
        {
            id:{
                name: "WELDER_COUNT",
                signatureId: 0
            },
            counter: 0,
            value: "1",
        },
        {
            id:{
                name: "WELD_LAYER",
                signatureId: 0
            },
            counter:1,
            value: "1",
        },
    ],
    fillerOqeList:[
      
  ]
  },
  {
    processType:"P2",
    originalSignatureId:286,
    condition:"",
    jointNumber:"",
    hull:"",
    routingSignatureRecord: {
        xrefId: "5ZYKW",
        xrefSeq: "01",
        signType: "K",
        username: "cluzzi",
        badge: "153226",
        routingType: "ROOT 5X VT",
        comments: "Test Comment",
        dateTime: null,
        id: null
    },
    routingOqeList:[
        
    ],
    fillerOqeList:[
      
  ]
  }
  
]}
  ;

describe(DESCRIBE, () => {
  test(TEST_TITLE, () => {
    const axios = require("axios");

    const url = "http://ah886215eb:7001/MOBILE_ERS/rest/adminUpdateEditorial";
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


  