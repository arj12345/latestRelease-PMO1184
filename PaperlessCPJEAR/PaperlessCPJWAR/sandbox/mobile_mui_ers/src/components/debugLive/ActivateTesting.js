import { Grid, CircularProgress } from "@material-ui/core/";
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
import { ENABLE_DEBUG_LIVE_MODE } from "../../Configs";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";
import ERSAlerts from "../alerts/ERSAlerts";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import ExtraQuestions from "./ExtraQuestions";
import Base64DecodeTest from "./Base64DecodeTest";
import PostKafkaEventTest from "./PostKafkaEventTest";
import FinalSignTesting from "./FinalSignTesting";
import NextJobCPJStatusTest from "./NextJobCPJStatusTest";
import PolyConvertERS3to1 from "./PolyConvertERS3to1";
import GetMakeFromeNounName from "./GetMakeFromeNounName";
import GetMakeFromMaterialUsingMIC from "./GetMakeFromMaterialUsingMIC";
import PolyNextJobTest from "./PolyNextJobTest";
import GetWeldProcsBySequence from "./GetWeldProcsBySequence";
import GenerateXREFpdf_2 from "./GenerateXREFpdf_2";
import PrepAndShowTable from "./PrepAndShowTable";
// import ServicesReport from "./ServicesReport";
import stopWatch from "./stopWatch";
import WebServiceList from "./WebServiceList";
// import TestPDFGenerator from "./TestPDFGenerator"
import TestNumberInput from "./TestNumberInput";
import PMI_Services_Test from "./PMI_Services_Test";
import Attachments_Test from "./Attachments_Test";
import StateTransTest from "./StateTransTest";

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

  if (!ENABLE_DEBUG_LIVE_MODE) {
    return null;
  }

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
    history.push("/Mobile_ERS/");
  };

  const loadWebServiceCall = webServiceURL => {
    //Clear out any loaded old records.
    setTableMap([]);

    const wsURL = "/Mobile_ERS/rest/" + webServiceURL;

    let startTime = Date.now();
    axios
      .get(wsURL, CREDS_LOCAL)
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

  const bodyPayLoadUpdateWeldProcs = {
    xref: "9BP6X",  //Dev
    seq: "01",
    action: "W"

  };

  const bodyPayLoadCutChit = {
    xref: "9BP6Y",
    seq: "21",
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
    weldtechsheet: "S34A21",
    weldrev: "H"
    // organization: "EB"
  };

  const testConsumableInsert = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/validci";

    return axios
      .post(url, bodyCI, CREDS_ERS)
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
      .put(url, bodyPayLoadUpdateWeldProcs, CREDS_ERS)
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
      .put(url, bodyPayLoadCutChit, CREDS_ERS)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const bodyPayLoadWelder = {
    weldqualinputlist: [
      {
        welderbadge: "549595",
        weldtechniquesheet: "S42A03",
        weldrevision: "D",
        ship: "071",
        joint: "SG-JHTEST2"
      },
      //Below example verifies that this service can take a really long time to complete
      //example run in Stage seems to take at least 10 seconds to finish, maybe up to 30 seconds?!
      {
        welderbadge: "136911",
        weldtechniquesheet: "S08A18",
        weldrevision: "F",
        ship: "032",
        joint: "SWIS-30295"
      },
      /*{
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
      }*/
    ]
  };

  const testDXCWelderQual = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/weldqual";

    return axios
      .post(url, bodyPayLoadWelder, CREDS_ERS)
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
      .get(url, CREDS_ERS)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  

  const testTemperatureService = () => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/temperatures/ND0A01/0";

    return axios
      .get(url, CREDS_ERS)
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
      .post(url, bodyPayloadKafka, CREDS_LOCAL)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const bodyPayloadOverride = {
    id: {
      xrefId: "TESTX",
      xrefSeq: "1",
      routingType: "FINAL NDT",
      processType: "P2",
      badge: "153226",
      validationType: "CORNERSTONE",
      counter: 0
    },
    active: "Y",
    enabledBadge: "222222",
    enabledUsername: "SUPERV",
    enabledTime: null,
    overrideComment: "OVERRIDE TEST",
    disabledUsername: null,
    disabledBadge: null,
    disabledTime: null
  }

  const testInsertOverrideService = () => {
    const axios = require("axios");

    //const url = EBDT_BASE + "/rest/cpj/md/GN160001-XX";

    const url = "/Mobile_ERS/rest/insertOverride";

    return axios
      .post(url, bodyPayloadOverride, CREDS_LOCAL)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const bodyDisableOverride = {

    xrefId: "TESTX",
    xrefSeq: "1",
    routingType: "FINAL NDT",
    processType: "P2",
    badge: "153226",
    validationType: "CORNERSTONE",
    disabledUsername: "superDisable",
    disabledBadge: "333333",
  }

  const testDisableOverrideService = () => {
    const axios = require("axios");

    //const url = EBDT_BASE + "/rest/cpj/md/GN160001-XX";

    const url = "/Mobile_ERS/rest/disableOverride";

    return axios
      .post(url, bodyDisableOverride, CREDS_LOCAL)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testGetOverridesService = () => {
    const axios = require("axios");

    //const url = EBDT_BASE + "/rest/cpj/md/GN160001-XX";

    const url = "/Mobile_ERS/rest/getOverrides/TESTX/1/P2";

    return axios
      .get(url, CREDS_LOCAL)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  }

  const testKafkaService = () => {
    const axios = require("axios");

    //http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/{eventcode}/{xref}/{badge}/{xrefSeq}

    //const url = "http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/test/test/test/test"

    const url = "https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages/testPPLSMessage"
    //"https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/gradle-examples/simple/hello/messages/mobileERStestMessage"
    //"https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/gradle-examples/simple/hello"
    //"https://ipde-wlkafka-dev1.ipde.gdeb.com:7010/KafkaWebSocket/kafka/cpj/test"

    return axios
      .get(url)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testKafkaServiceWithSpaces = () => {
    const axios = require("axios");

    //http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/{eventcode}/{xref}/{badge}/{xrefSeq}

    //const url = "http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/test/test/test/test"

    const url = "https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages/test%20kafka%20from%Mobile_ERS"
    //"https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/gradle-examples/simple/hello/messages/mobileERStestMessage"
    //"https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/gradle-examples/simple/hello"
    //"https://ipde-wlkafka-dev1.ipde.gdeb.com:7010/KafkaWebSocket/kafka/cpj/test"

    return axios
      .get(url)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  const testPQSValidationService = () => {

    const payloadPQS = {
      badge: "153226",
      leadtrade: "000",
      qualidlist: [
        {
          qualid: "LO14",
          attribute: "D", //P = Process and D = Procedure
          position: "F"
        }
      ]
    };

    const url = EBDT_BASE + "/rest/cpj/validwa";

    return axios
      .post(url, payloadPQS)
      .then(response => {
        console.log("***** Work Activity PQS Service call check (rest/cpj/validwa) ******")
        console.log(response.data);
      })
      .catch(e => {
        console.log(e);
      });
  }

  const testPQSUpdateService = () => {
    const payloadPQS = {
      leadTrade: "000",
      badge: "153226",
      qualId: "LO14",
      position: "F",
      type: "D"
    };

    const url = EBDT_BASE + "/rest/shielding/lead/qual/date";

    return axios
      .post(url, payloadPQS)
      .then(response => {
        console.log("***** PQS Update Service call check ******")
        console.log(response.data);
      })
      .catch(e => {
        console.log(e);
      });
  }

  const showResults = response => {
    console.log("Show results from service call");
    console.log(response.data);
    notify(JSON.stringify(response.data));
  };

  const testCornerstoneTrainingService = () => {
    const badge = "153226" //"107885"// WAS HARDCODED FOR TESTING IN DEV

    const url = `${MOBILE_ERS_BASE}/getCornerstoneExpired/${badge}`

    axios
      .get(url, CREDS_LOCAL)
      .then(response => {
        if (response.data.data) {
          notify("Successfully Hit Web Service, F12 and check response to see details", SUCCESS);
        }
      })
      .catch(e => {
        console.log(e);
        notify(e.toString(), ERROR);
      });
  }

  const testCriticalDataChangeService = () => {
    const axios = require("axios");

    const url = "/Mobile_ERS/rest/criticalDataChange/9ZU8Y";

    return axios
      .get(url, CREDS_LOCAL)
      .then(res => {
        showResults(res);
      })
      .catch(e => {
        console.log(e);
      });
  };

  return (
    <>
      {/* <CustomButtonDebugLive text="" onClick={handleClickOpen} /> */}
      <Button size="small" onClick={handleClickOpen}>.</Button>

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

              <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={'auto'}>
                  <FinalSignTesting />
                </Grid>
                <Grid item xs={'auto'}>
                  <PolyConvertERS3to1 />
                </Grid>
                <Grid item xs={'auto'}>
                  <PolyNextJobTest />
                </Grid>
                <Grid item xs={'auto'}>
                  <PostKafkaEventTest />
                </Grid>
                <Grid item xs={'auto'}>
                  <Base64DecodeTest />
                </Grid>
                <Grid item xs={'auto'}>
                  <ExtraQuestions />
                </Grid>
                {/* <Grid item xs={2}>
                  <GenerateXREFpdf_2 />   //This test no longer works, fix or update needed
                </Grid> */}
                {/* <Grid item xs={'auto'}>
                  <TestNumberInputOld />  //Replaced and updated, original test archived as TestNumberInputOld
                </Grid> */}
                <Grid item xs={'auto'}>
                  <TestNumberInput />
                </Grid>
                <Grid item xs={'auto'}>
                  <PMI_Services_Test />
                </Grid>
                <Grid item xs={'auto'}>
                  <Attachments_Test />
                </Grid>
                <Grid item xs={'auto'}>
                  <StateTransTest />
                </Grid>
              </Grid>

              <Typography color="secondary" variant="h6">
                2. DXC Services Tests
            </Typography>
              <Grid container rowSpacing={.5} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>

                <Grid item xs={'auto'}>
                  <GetMakeFromeNounName />
                </Grid>

                <Grid item xs={'auto'}>
                  <GetMakeFromMaterialUsingMIC />
                </Grid>
                <GetWeldProcsBySequence />

                <NextJobCPJStatusTest />

                <CustomButtonDebugLive
                  text="DXC Welder Quals"
                  onClick={() => testDXCWelderQual()}
                />
                <CustomButtonDebugLive
                  text="DXC Mic Service"
                  onClick={() => testDXCMicService()}
                />
                <CustomButtonDebugLive
                  text="DXC Cut Chit"
                  onClick={() => testDXCCutChitService()}
                />
                <CustomButtonDebugLive
                  text="Update Weld Procedures"
                  onClick={() => testUpdateWeldProcedures()}
                />
                <CustomButtonDebugLive
                  text="ConsumableInsert"
                  onClick={() => testConsumableInsert()}
                />
                <CustomButtonDebugLive
                  text="Kafka Service"
                  onClick={() => testKafkaService()}
                />
                <CustomButtonDebugLive
                  text="Kafka Service w/Spaces"
                  toolTipText="Kafka Service With URL Encoded Spaces"
                  onClick={() => testKafkaServiceWithSpaces()}
                />
                <CustomButtonDebugLive
                  text="Kafka FIT Code"
                  onClick={() => testGetKafkaEventCodeService()}
                />
                <CustomButtonDebugLive
                  text="PQS Validation Service"
                  onClick={() => testPQSValidationService()}
                />
                <CustomButtonDebugLive
                  text="PQS Update Service"
                  onClick={() => testPQSUpdateService()}
                />
                <CustomButtonDebugLive
                  text="Insert Override"
                  onClick={() => testInsertOverrideService()}
                />
                <CustomButtonDebugLive
                  text="Disable Override"
                  onClick={() => testDisableOverrideService()}
                />
                <CustomButtonDebugLive
                  text="Cornerstone Training"
                  onClick={() => testCornerstoneTrainingService()}
                />
                <CustomButtonDebugLive
                  text="Critical Data Change Partial"
                  onClick={() => testCriticalDataChangeService()}
                />
                <CustomButtonDebugLive
                  text="DXC Temperature Service"
                  onClick={() => testTemperatureService()}
                />
                <Grid item xs={2}>

                  <CustomButtonDebugLive
                    text="Get Overrides"
                    onClick={() => testGetOverridesService()}
                  />
                </Grid>
              </Grid>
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
