import { CircularProgress } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import ButtonGroup from "@material-ui/core/ButtonGroup";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import axios from "axios";
import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { EBDT_BASE } from "../../Constants";
import ERSAlerts from "../alerts/ERSAlerts";
import notify, { ERROR } from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import ExtraQuestions from "./ExtraQuestions";
import FinalSignTesting from "./FinalSignTesting";
import GenerateXREFpdf from "./GenerateXREFpdf";
import GenerateXREFpdf_2 from "./GenerateXREFpdf_2";
import PrepAndShowTable from "./PrepAndShowTable";
// import ServicesReport from "./ServicesReport";
import stopWatch from "./stopWatch";
import WebServiceList from "./WebServiceList";
import TestPDFGenerator from "./TestPDFGenerator"

const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important"
    }
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" }
  },
  buttonColor: {
    color: "#3498db !important"
  }
}));

const ActivateTesting = () => {
  const classes = useStyles();
  const [allRecords, setTableMap] = useState([]);
  const [customWebService, setCustomWebService] = useState("");

  const [open, setOpen] = useState(false);

  const [titleOfTable, setTableTitle] = useState("");

  const [loadingAction, setLoadingAction] = useState(false);

  const history = useHistory();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    history.push("/Mobile_ERS");
  };

  const loadWebServiceCall = webServiceURL => {
    //Clear out any loaded old records.
    setTableMap([]);

    const wsURL = "/Mobile_ERS/rest/" + webServiceURL;

    const user = "weblogic";
    const pwd = "welcome1";

    let startTime = Date.now();
    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        // console.log("Response Data Length:=" +response.data.data.length);
        // console.log("Response Data Length:=" +response.data.data.comments.length);
        // console.log(response.data.data.comments);
        // const listOfTables = getListOfTables(response.data.data);

        setTableMap(response.data.data);

        const alertMessage =
          response.data.message +
          "   " +
          response.data.data.length +
          " Record(s)." +
          " Response Time: " +
          stopWatch(startTime);

        notify(alertMessage);
      })
      .catch(function (error) {
        setTableMap([]);
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const handleCustomServiceCall = event => {
    //Event keyCode 13 is for Keyboard ENTER key
    if (event.keyCode === 13) {
      const userEntryWebService = document.getElementById("userEntryWebService")
        .value;
      loadWebServiceCall(userEntryWebService);

      setTableTitle(userEntryWebService);

      setCustomWebService(userEntryWebService);
    }
  };

  //   Cause_code = “O”
  // Reason_code = “9”
  // Reason_and_cause = “90 OTHER OTHER”

  // xref: "9BPWJ",
  // seq: "65",
  // event_code: "CC",
  // cause_code: "O",
  // reason_code: "9",
  // // event_code: "CC",
  // // cause_code: "A",
  // // reason_code: "1",
  // reason_and_cause: "90 OTHER OTHER",
  // change_reason: "user entered up to 44",
  // routing: [{ operation: "Value test", status: "OPEN" }]
  // // routing: [
  // //   { operation:"Value test", status:"PREV" } ,
  // //   { operation:"CSV test", status: "KICK"  } ,
  // //     ]
  // };

  // {"xref":"9BP6S","seq":"01","event_code":"CC","cause_code":"O","reason_code":"9","reason_and_cause":"9 - OTHER  O - OTHER","change_reason":"OTHER","routing":[{"operation":"Joint Finish - P2","status":"PREV"}]}

  const bodyPayLoadUpdateWeldProcs = {
    // xref: "9BP39",  //Dev
    // xref: "9A5Z5",  //Stage
    // xref: "9BP6S",  //Dev
    xref: "9BP6X",  //Dev
    seq: "01",
    action: "W"

  };

  const bodyPayLoadCutChit = {
    xref: "9BP6Y",
    seq: "21",
    // xref: "9BPWJ",
    // seq: "68",
    event_code: "CC",
    cause_code: "A",
    reason_code: "1",
    reason_and_cause: "1A DESIGN ACCESS",
    change_reason: "OPEN a open routing P1 to Sequence 02",
    routing: [
      { operation: "Joint Finish - P2", status: "OPEN" }
      // { operation: "LEAD TRADE FIT-UP", status: "PREV" }
      // { operation: "QA/NQC NDT INSPECTION", status: "OPEN" }
    ]

    // routing: [{ operation: "Value test", status: "OPEN" }]
    // routing: [
    //   { operation:"Value test", status:"PREV" } ,
    //   { operation:"CSV test", status: "KICK"  } ,
    //     ]
  };

  const bodyCI = {
    // weldtechsheet: "S34A23",
    // weldtechsheet: "S01J01",
    // weldrev: "I"
    weldtechsheet: "NE1A01",
    weldrev: "F"
    // organization: "EB"
  };

  const testConsumableInsert = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/validci";

    return axios
      .post(url, bodyCI, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testUpdateWeldProcedures = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/weldproc";

    return axios
      .put(url, bodyPayLoadUpdateWeldProcs, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testDXCCutChitService = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/routing";
    return axios
      .put(url, bodyPayLoadCutChit, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const bodyPayLoad = {
    xref: "9BP7N",
    seq: "02",
    cpj_status: "FINAL NDT",
    next_job: "FINAL NDT"
  };

  const testDXC = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/routing";

    return axios
      .post(url, bodyPayLoad, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };
  //070337
  //070508
  //093501
  const bodyPayLoadWelder = {
    weldqualinputlist: [
      {
        welderbadge: "070508",
        weldtechniquesheet: "S42E05",
        weldrevision: "F",
        ship: "071",
        joint: "VNP2-2BMR9"
      },
      {
        welderbadge: "070337",
        weldtechniquesheet: "S42E05",
        weldrevision: "F",
        ship: "071",
        joint: "VNP2-2BMR9"
      },
      {
        welderbadge: "061204",
        weldtechniquesheet: "S42E05",
        weldrevision: "F",
        ship: "071",
        joint: "VNP2-2BMR9"
      },
      {
        welderbadge: "061208",
        weldtechniquesheet: "S42E05",
        weldrevision: "F",
        ship: "071",
        joint: "VNP2-2BMR9"
      }
    ]
  };

  const testDXCWelderQual = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/weldqual";

    return axios
      .post(url, bodyPayLoadWelder, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testDXCMicService = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/md/GN160001-XX";

    return axios
      .get(url, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const bodyPayloadKafka = {
    action: "FIT",
    signType: "S",
    signDetails: "Regular",
    processType: "P2",
  }

  const testGetKafkaEventCodeService = () => {
    const axios = require("axios");

    //const url = EBDT_BASE + "/rest/cpj/md/GN160001-XX";

    const url = "/Mobile_ERS/rest/getKafkaCodeForEvent";

    return axios
      .post(url, bodyPayloadKafka, {
        auth: {
          username: "weblogic",
          password: "welcome1"
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testKafkaService = () => {
    const axios = require("axios");

    //http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/{eventcode}/{xref}/{badge}/{xrefSeq}

    const url = "http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/test/test/test/test"

    return axios
      .post(url, {}, {
        auth: {
          username: "weblogic",
          password: "welcome1"
        }
      })
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const showResults = response => {
    console.log("Show results from service call");
    console.log(response.data);
    notify(JSON.stringify(response.data));
  };

  return (
    <>
      <CustomButton text="Testing" onClick={handleClickOpen} />

      {loadingAction ? (
        <Dialog
          fullScreen
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">... Testing</DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      ) : (
          <Dialog
            fullScreen
            open={open}
            onClose={handleClose}
            aria-labelledby="form-dialog-title"
          >
            <DialogContent>
              <Typography color="secondary" variant="h6">
                1. Miscellaneous Tests
            </Typography>
              <FinalSignTesting />
              <ExtraQuestions />
              <GenerateXREFpdf />
              <GenerateXREFpdf_2 />
              <TestPDFGenerator />
              <Typography color="secondary" variant="h6">
                2. DXC Services Tests
            </Typography>
              <ButtonGroup
                size="large"
                color="primary"
                aria-label="large outlined primary button group"
              >
                <CustomButton
                  text="Test DXC Status, NextJob"
                  onClick={() => testDXC()}
                />
                <CustomButton
                  text="Test DXC Welder Quals"
                  onClick={() => testDXCWelderQual()}
                />
                <CustomButton
                  text="Test DXC Mic Service"
                  onClick={() => testDXCMicService()}
                />
                <CustomButton
                  text="Test DXC Cut Chit"
                  onClick={() => testDXCCutChitService()}
                />
                <CustomButton
                  text="DXC Update Weld Procedures"
                  onClick={() => testUpdateWeldProcedures()}
                />
                <CustomButton
                  text="DXC ConsumableInsert"
                  onClick={() => testConsumableInsert()}
                />
                <CustomButton
                  text="Test Kafka Service"
                  onClick={() => testKafkaService()}
                />
                <CustomButton
                  text="Test Get Kafka Code From Tables"
                  onClick={() => testGetKafkaEventCodeService()}
                />
              </ButtonGroup>
              <Typography color="error" variant="h6">
                3. Paperless CPJ Services Tests
            </Typography>
              <TextField
                InputLabelProps={{
                  classes: {
                    root: classes.cssLabel,
                    focused: classes.cssFocused
                  }
                }}
                InputProps={{
                  classes: {
                    root: classes.cssOutlinedInput,
                    focused: classes.cssFocused,
                    notchedOutline: classes.notchedOutline
                  }
                }}
                // required
                autoFocus
                variant="outlined"
                margin="dense"
                id="userEntryWebService"
                label="Type in Web Service Call Then Hit Enter!"
                fullWidth
                inputProps={{ maxLength: 200 }}
                onKeyDown={handleCustomServiceCall}
              />
              <WebServiceList
                setTableTitle={setTableTitle}
                setTableMap={setTableMap}
                customWebService={customWebService}
                loadWebServiceCall={loadWebServiceCall}
              />
              {/* <ServicesReport records={allRecords} title={titleOfTable} /> */}
              <PrepAndShowTable records={allRecords} tableTitle={titleOfTable} />
            </DialogContent>
            <DialogActions>
              <Button
                onClick={handleClose}
                classes={{ root: classes.buttonColor }}
              >
                Exit Testing
            </Button>
            </DialogActions>
          </Dialog>
        )}

      <ERSAlerts />
    </>
  );
};

export default ActivateTesting;
