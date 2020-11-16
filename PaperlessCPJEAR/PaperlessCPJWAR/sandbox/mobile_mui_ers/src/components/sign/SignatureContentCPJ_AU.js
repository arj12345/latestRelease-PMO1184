<<<<<<< HEAD
import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import Divider from "@material-ui/core/Divider";
import IconButton from "@material-ui/core/IconButton";
import { createMuiTheme, fade, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import SignatureRadioButtons from "./SignatureRadioButtons";
import SignBooleanSingleEntry from "./SignBooleanSingleEntry";
import SignBooleanSingleEntryHideShow from "./SignBooleanSingleEntryHideShow";
import SignCPJJoint from "./SignCPJJoint";
import SignDropDownInput from "./SignDropDownInput";
import DetailedOQEInformation from "./DetailedOQEInformation";
import SignFillers from "./SignFillers";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import notify, { ERROR } from "../alerts/notifier";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import CustomButton from "../customShared/CustomButton";
import {MOBILE_ERS_BASE } from "../../Constants";

const theme = createMuiTheme({});
theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db !important"
      }
    }
  },
  MuiInputLabel: {
    root: {
      "&$focused": {
        color: "#3498db !important"
      }
    }
  }
};

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    color: "black"
  },
  signHeader: {
    flexGrow: 1,
    color: "black",
    fontStyle: "italic"
  },
  correctiveSignHeader: {
    flexGrow: 1,
    color: "red",
    // fontStyle: "italic",
    size: "15px"
  },
  appBar: {
    position: "static",
    backgroundColor: "white"
  },
  signButton: {
    flexGrow: 1,
    color: "white",
    marginTop: "10px",
    marginBottom: "10px",
    marginLeft: "25%",
    marginRight: "25%",
    paddingTop: "10px",
    paddingBottom: "10px",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
  textFields: {
    width: "20%"
  },
  commentField: {
    // width: "40%"
    flexWrap: "wrap"
  },
  icon: {
    backgroundColor: "#103859",
    "&:hover": {
      backgroundColor: fade("#103859", 0.8)
    }
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 300
  },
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
  cssOutlinedInputRadio: {
    "&$cssCheckedRadio": {
      color: "#3498db !important"
    }
  },
  cssCheckedRadio: {}
}));

export default function SignatureContentCPJ_AU({
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  currentWeldLayer,
  pendingSign,
  cpjSignatures
}) {
  const classes = useStyles();
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState("?");
  const [dynamicObjectsArray, setdynamicObjectsArray] = React.useState([]);
  const [booleanSingleEntry, setBooleanSingleEntry] = React.useState([]);

  const signRadioChoices = ["Sign", "Partial", "Kick"];
  const [signatureType, setSignatureType] = React.useState("Sign");

  const [fillersArray, setFillersArray] = React.useState([
    { FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: 1 }
  ]);

  const [open, setOpen] = React.useState(true);
  const [value, setValue] = React.useState("Sign");
  const nextJobTrimmed = nextJob ? nextJob.trim() : null;
  const [openFinalLayer, setOpenFinalLayer] = React.useState(false);

  const getAllPendingPrevs = () => {
    const allPendingPrevsJSONFormatted = [];

    const pendingSignChangeNumber = pendingSign ? pendingSign[0].signature.changeNumber : null;

    console.log("Pending Sign Change Number: " + pendingSignChangeNumber)


    //Filter out based on the current routing and if it is a Pending.
    const allPendingPrevs = cpjSignatures.filter(
      signature =>((signature.signature.signType === "P" || signature.signature.signType === "K") && signature.signature.pending === "P") || (signature.signature.signType === "S" && signature.signature.kicked !== "K") && signature.signature.changeNumber > pendingSignChangeNumber
    );

    allPendingPrevs
      ? allPendingPrevs.map(auRecord => {
          allPendingPrevsJSONFormatted.push({
            id: auRecord.signature.id,
            signType: auRecord.signature.signType,
            routingType: auRecord.signature.routingType,
            condition: "NONE"
          });
        })
      : null;

    console.log("ALL PENDING PREVS " + allPendingPrevs);

    return allPendingPrevsJSONFormatted;
  };

  const handleDynamicRadioSelections = (name, value) => {
    const dynamicObjectsArrayCopy = { ...dynamicObjectsArray };
    dynamicObjectsArrayCopy[name] = value;
    setdynamicObjectsArray(dynamicObjectsArrayCopy);
    // console.log(dynamicObjectsArrayCopy);
  };

  const handleBSEObjects = event => {
    console.log("Name: " + event.target.name);
    console.log("Id: " + event.target.id);
    console.log("Value: " + event.target.value);
    const booleanSingleEntryCopy = { ...booleanSingleEntry };
    booleanSingleEntryCopy[event.target.name] = event.target.value;
    setBooleanSingleEntry(booleanSingleEntryCopy);
    // console.log(booleanSingleEntryCopy);
  };

  const handleSignRadioChoice = event => {
    const { name, value } = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setSignatureType(value);
  };

  const clearTextField = componentID => {
    booleanSingleEntry[componentID] = null;
  };

  const setAnswerYes = () => {
    setOpenFinalLayer(false);
    executeRegularSign("FINAL_LAYER_YES");
  };

  const setAnswerNo = () => {
    setOpenFinalLayer(false);
    executeRegularSign();
  };

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
    getAllPendingPrevs();
  }, []);

  const getRequiredOQEs = () => {
    const url = `getOverallData/${xref}`;

    loadWebServiceCall(url);
  };

  const loadWebServiceCall = webServiceURL => {
    const wsURL = MOBILE_ERS_BASE + webServiceURL;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        //Record was found in overall data table.  We know that only one unique record will exist in this table therefore index 0.
        // Use the returned Process Type and Current Routing to get Required OQEs
        getOQEs(res[0].processType, res[0].currentRouting);

        setCurrentRouting(res[0].currentRouting);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const getOQEs = (processType, currentRouting) => {
    const wsURL = `${MOBILE_ERS_BASE}getOqe/${processType}/${currentRouting}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        console.log(response.data.data);
        setCPJRequiredOQEs(response.data.data);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const verifyWelderCountWebService = welderCount => {
    const wsURL = `${MOBILE_ERS_BASE}verifyWelderCountAndCheckForFinalSign/${xref}/${xrefSequence}/${welderCount}/${currentWeldLayer}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        // If response is N then the welder counts do not match up
        if (res === "N") {
          notify(
            "The welder count you entered does not match up with previous entries for this layer.",
            ERROR
          );
        }
        // If response is Y then the welder counts do match up, but this IS NOT the final sign for this layer
        else if (res === "Y") {
          executeRegularSign();
        }
        // If response is F then the welder counts do match up, and this IS the final sign for this layer
        else if (res === "F") {
          setOpenFinalLayer(true);
        }
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const verifyLayerAndWelderCountWebService = welderCount => {
    const wsURL = `${MOBILE_ERS_BASE}getCurrentWeldLayer/${xref}/${xrefSequence}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        if (currentWeldLayer === res) {
          verifyWelderCountWebService(welderCount);
        } else {
          notify(
            "The weld layer you are signing for does not match up with current layer in the database.",
            ERROR
          );
        }
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const getSignRadioOptions = () => {
    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            <RadioGroup
              // aria-label={id}
              name={"signRadio"}
              id={"signRadio"}
              label={"Test Title"}
              row={true}
              // defaultValue="No"
              value={signatureType}
              onChange={handleSignRadioChoice}
            >
              {signRadioChoices.map((radioButton, index) => (
                <FormControlLabel
                  key={index}
                  id={"signRadio"}
                  control={<Radio color="primary" />}
                  value={radioButton}
                  label={radioButton}
                />
              ))}
            </RadioGroup>
          </Grid>
        </Grid>
      </>
    );
    // }
  };

  const getOQESignForm = () => {
    //If Kick is selected by user show only the kick OQEs
    if (signatureType === "Kick") {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {cpjRequiredOQEs.map((oqe, index) =>
                oqe.oqe.startsWith("KICKREASON") ? (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index)}
                  </Grid>
                ) : null
              )}
            </Grid>
          </Grid>
        </>
      );
    } //Regular Sign, do not show any Kick OQEs
    else
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {cpjRequiredOQEs.map((oqe, index) =>
                !oqe.oqe.startsWith("KICKREASON") ? (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index)}
                  </Grid>
                ) : null
              )}
            </Grid>
          </Grid>
        </>
      );
  };

  const getOQEPendingPreviousValues = find_OQE_ID => {
    const previousOQEs = pendingSign ? pendingSign[0].oqes : null;

    const matchingOQE = previousOQEs
      ? previousOQEs.filter(oqe => oqe.id.name === find_OQE_ID)
      : null;

    const matchingOQEValue = matchingOQE[0] ? matchingOQE[0].value : null;

    console.log("FIND OQE ID: " + find_OQE_ID + " Value=" + matchingOQEValue);
    return matchingOQEValue;
  };

  const oqeFieldMap = (oqeRecord, index) => {
    // console.log(oqeRecord);

    const previousOQEValue = getOQEPendingPreviousValues(oqeRecord.oqe);

    // console.log("Previous Value: " + previousOQEValue);

    //Check the oqe displayType and display accordingly. 5 types currently defined in CPJ
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped

    let displayOQE = null;

    if (oqeRecord.displayType === "TEXTFIELD") {
      displayOQE = (
        <TextField
          required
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
          key={index}
          inputProps={{ maxLength: oqeRecord.length }}
          margin="dense"
          id={oqeRecord.oqe}
          label={oqeRecord.oqeDisplayname}
          defaultValue={previousOQEValue}
          fullWidth
          variant="outlined"
          disabled={oqeRecord.oqe === 'WELDER_COUNT'? true : false}  //For AUE Corrective Signs only disable the welder count OQE.  Defined in CPJ OQE table as "WELDER_COUNT"
        />
        // <DetailedOQEInformation oqeDetails={oqeRecord.oqeDetails} oqeRequired={oqeRecord.oqeRequired} oqeMaxSize={oqeRecord.oqeMaxSize} />
      );
    } else if (oqeRecord.displayType === "BOOLEAN") {
      displayOQE = (
        <SignatureRadioButtons
          radioButtons={["Yes", "No"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          required={true}
          dynamicObjectsArray={dynamicObjectsArray}
          handleDynamicRadioSelections={handleDynamicRadioSelections}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN") {
      displayOQE = (
        <SignDropDownInput
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN_ENTRY") {
      displayOQE = (
        <SignDropDownInput
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "BOOLEAN_SINGLE_ENTRY") {
      displayOQE = (
        <SignBooleanSingleEntryHideShow
          radioButtons={["Yes", "No"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          handleBSEObjects={handleBSEObjects}
          clearTextField={clearTextField}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.oqe === "FILLERS_COLLECTION") {
      displayOQE = (
        <SignFillers
          fillersArray={fillersArray}
          setFillersArray={setFillersArray}
        />
      );
    }

    return displayOQE;
  };

  const getWelderCount = () => {
    let welderCount = "";
    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name === "WELDER_COUNT") {
        welderCount = document.getElementById(name).value;
      }
    });

    return welderCount;
  };

  const executeWeldSign = () => {
    const welderCount = getWelderCount();

    //verify that current layer in UI is same layer being signed for (in case someone at another computer signs without the other knowing)
    //verify the welder count and check if it is final layer
    verifyLayerAndWelderCountWebService(welderCount);
  };

  const executeSign = () => {
    if (signatureType === "Sign") {
      if (currentRouting === "WELD INT OR FINAL") {
        executeWeldSign();
      } else {
        executeRegularSign();
      }
    } else if (signatureType === "Kick") {
      executeKickSign();
    }
  };

  const executeRegularSign = finalLayer => {
    const cpjSignOQEData = [];
    const cpjSignFillerData = [];

    let specialCondition = "NONE";

    //Show textfield values entered?
    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (!name.startsWith("KICKREASON")) {
        let value = "";
        let fillersCollection = [];

        //This is a boolean radio button option.  It should yes or no.  If we get here check for empty and set value to No if so.
        if (oqe.displayType === "BOOLEAN") {
          value = dynamicObjectsArray[name];

          console.log("***** Signing RadioButton " + name + " Value =" +value)

          if(value){
            console.log("Radio Button (BOOLEAN) value was set to " + value)
          }
          else {
            console.log("A valid yes/no was not set properly, default No")
            value = "No";
          }
        } else if (
          booleanSingleEntry[name] &&
          oqe.displayType === "BOOLEAN_SINGLE_ENTRY"
        ) {
          // alert(booleanSingleEntry[name]);
          value = booleanSingleEntry[name];
        } else if (name === "FILLERS_COLLECTION") {
          fillersCollection = fillersArray;
        } else {
          value = document.getElementById(oqe.oqe).value;
        }

        //If Special Condition (from OQE DB table) field is not empty and not equal to "NONE" we need to assign this to stateTransitionCondition if needed.
        // For this case we check that the user selected YES in radio option, if so then set condition.
        if (oqe.condition !== null && oqe.condition !== "NONE") {
          console.log(
            `Special Condition Found for this routing. Special Condition=${oqe.condition}`
          );
          console.log(value);
          if (value === "Yes") {
            specialCondition = oqe.condition;
          }
        }

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        if (fillersCollection.length != 0) {
          let filler;
          for (filler of fillersCollection) {
            const fillerOqeRecord = {
              id: {
                counter: filler.Counter,
                signatureId: 0
              },
              fillerMatSize: filler.FillerMatSize,
              fillerMatType: filler.FillerMatType,
              fillerMic: filler.FillerMic
            };

            cpjSignFillerData.push(fillerOqeRecord);
          }
        } else {
          const oqeRecord = {
            id: {
              name: name,
              signatureId: 0
            },
            counter: index,
            value: value
          };

          cpjSignOQEData.push(oqeRecord);
        }
      }
    });

    // If we are on WELD INT OR FINAL, we need to add the weld layer to the oqes
    if (currentRouting === "WELD INT OR FINAL") {
      const weldLayerOqeRecord = {
        id: {
          name: "WELD_LAYER",
          signatureId: 0
        },
        counter: cpjSignOQEData.length + 1,
        value: currentWeldLayer
      };
      cpjSignOQEData.push(weldLayerOqeRecord);

      if (!finalLayer) {
        specialCondition = "FINAL_LAYER_NO";
      } else {
        specialCondition = finalLayer;
      }
    }

    const allAdminUpdatePendingRecords = getAllPendingPrevs();

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      "",
      userInfo,
      cpjSignOQEData,
      cpjSignFillerData,
      allAdminUpdatePendingRecords,
      handleSubmit
    );

    joint.executeSign();

    openCloseSignDrawer();
  };

  const executeKickSign = () => {
    const cpjSignOQEData = [];
    const cpjSignFillerData = [];
    const specialCondition = "NONE";

    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name.startsWith("KICKREASON")) {
        let value = "";
        let fillersCollection = [];

        value = document.getElementById(oqe.oqe).value;

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        const oqeRecord = {
          id: {
            name: name,
            signatureId: 0
          },
          counter: index,
          value: value
        };

        cpjSignOQEData.push(oqeRecord);
      }
    });

    console.log(
      `About to Kick Sign: ${cpjSignOQEData.length}  ${cpjSignOQEData}`
    );

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      "",
      userInfo,
      cpjSignOQEData,
      cpjSignFillerData,
      handleSubmit
    );

    joint.executeSign();

    openCloseSignDrawer();
  };

  const checkForWeldIntOrFinal = () => {
    if (currentRouting === "WELD INT OR FINAL") {
      return (
        <Typography variant="body1" className={classes.signHeader}>
          {"CURRENT WELD LAYER: " + currentWeldLayer}
        </Typography>
      );
    }
  };

  //Gets the proper Textfield based on sign or partial radio selection.
  //Comments are required for Partial Signs but not for Full Signs.
  const getProperComments = value => {
    let requiredProp = null;

    value === "Partial" ? (requiredProp = true) : null;

    return (
      <div>
        <TextField
          multiline={true}
          rows={2}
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
          //className={classes.commentField}
          required={requiredProp}
          inputProps={{ maxLength: 50 }}
          margin="dense"
          id="comment"
          label="Comment"
          fullWidth
          variant="outlined"
        />
        <Divider style={{ marginTop: "10px", marginBottom: "10px" }} />
      </div>
    );
  };

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        <Toolbar>
          <Button className={classes.signButton} onClick={executeSign}>
            <EditOutlinedIcon /> EXECUTE SIGN
          </Button>
          <Tooltip title="Hide">
            <IconButton edge="end" onClick={openCloseSignDrawer}>
              <ChevronRightIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container>
        {getSignRadioOptions()}

        <Typography className={classes.correctiveSignHeader}>
          {currentRouting} - Corrective Sign Editorial
          {/* {pendingSign[0].signature.correctiveSignerId} */}
        </Typography>

        {checkForWeldIntOrFinal()}

        {getOQESignForm()}
        {/* <SignFillers fillersArray = {fillersArray} setFillersArray = {setFillersArray}/> */}
      </Container>
      {/* <FinalLayerDialog yesFunction={() => setAnswerYes()} noFunction={() => setAnswerNo()}/> */}
      {openFinalLayer === true ? (
        <Dialog
          open={openFinalLayer}
          //onClose={handleClose}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Is this the final weld layer?
          </DialogTitle>
          {/* <DialogContent className={classes.root}>
            <CustomButton text="Yes" onClick={() => setAnswerYes()} />

            <CustomButton text="No" onClick={() => setAnswerNo()} />
          </DialogContent> */}
          <DialogActions>
            <CustomButton text="Yes" onClick={() => setAnswerYes()} />

            <CustomButton text="No" onClick={() => setAnswerNo()} />
          </DialogActions>
        </Dialog>
      ) : null}
    </div>
  );
}
=======
import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import Divider from "@material-ui/core/Divider";
import IconButton from "@material-ui/core/IconButton";
import { createMuiTheme, fade, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import SignatureRadioButtons from "./SignatureRadioButtons";
import SignBooleanSingleEntry from "./SignBooleanSingleEntry";
import SignBooleanSingleEntryHideShow from "./SignBooleanSingleEntryHideShow";
import SignCPJJoint from "./SignCPJJoint";
import SignDropDownInput from "./SignDropDownInput";
import DetailedOQEInformation from "./DetailedOQEInformation";
import SignFillers from "./SignFillers";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import notify, { ERROR } from "../alerts/notifier";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import CustomButton from "../customShared/CustomButton";

const theme = createMuiTheme({});
theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db !important"
      }
    }
  },
  MuiInputLabel: {
    root: {
      "&$focused": {
        color: "#3498db !important"
      }
    }
  }
};

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    color: "black"
  },
  signHeader: {
    flexGrow: 1,
    color: "black",
    fontStyle: "italic"
  },
  correctiveSignHeader: {
    flexGrow: 1,
    color: "red",
    // fontStyle: "italic",
    size: "15px"
  },
  appBar: {
    position: "static",
    backgroundColor: "white"
  },
  signButton: {
    flexGrow: 1,
    color: "white",
    marginTop: "10px",
    marginBottom: "10px",
    marginLeft: "25%",
    marginRight: "25%",
    paddingTop: "10px",
    paddingBottom: "10px",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
  textFields: {
    width: "20%"
  },
  commentField: {
    // width: "40%"
    flexWrap: "wrap"
  },
  icon: {
    backgroundColor: "#103859",
    "&:hover": {
      backgroundColor: fade("#103859", 0.8)
    }
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 300
  },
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
  cssOutlinedInputRadio: {
    "&$cssCheckedRadio": {
      color: "#3498db !important"
    }
  },
  cssCheckedRadio: {}
}));

export default function SignatureContentCPJ_AU({
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  currentWeldLayer,
  pendingSign,
  cpjSignatures
}) {
  const classes = useStyles();
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState("?");
  const [dynamicObjectsArray, setdynamicObjectsArray] = React.useState([]);
  const [booleanSingleEntry, setBooleanSingleEntry] = React.useState([]);

  const signRadioChoices = ["Sign", "Partial", "Kick"];
  const [signatureType, setSignatureType] = React.useState("Sign");

  const [fillersArray, setFillersArray] = React.useState([
    { FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: 1 }
  ]);

  const [open, setOpen] = React.useState(true);
  const [value, setValue] = React.useState("Sign");
  const nextJobTrimmed = nextJob ? nextJob.trim() : null;
  const [openFinalLayer, setOpenFinalLayer] = React.useState(false);

  const getAllPendingPrevs = () => {
    const allPendingPrevsJSONFormatted = [];

    const pendingSignChangeNumber = pendingSign ? pendingSign[0].signature.changeNumber : null;

    console.log("Pending Sign Change Number: " + pendingSignChangeNumber)


    //Filter out based on the current routing and if it is a Pending.
    const allPendingPrevs = cpjSignatures.filter(
      signature =>((signature.signature.signType === "P" || signature.signature.signType === "K") && signature.signature.pending === "P") || (signature.signature.signType === "S" && signature.signature.kicked !== "K") && signature.signature.changeNumber > pendingSignChangeNumber
    );

    allPendingPrevs
      ? allPendingPrevs.map(auRecord => {
          allPendingPrevsJSONFormatted.push({
            id: auRecord.signature.id,
            signType: auRecord.signature.signType,
            routingType: auRecord.signature.routingType,
            condition: "NONE"
          });
        })
      : null;

    console.log("ALL PENDING PREVS " + allPendingPrevs);

    return allPendingPrevsJSONFormatted;
  };

  const handleDynamicRadioSelections = (name, value) => {
    const dynamicObjectsArrayCopy = { ...dynamicObjectsArray };
    dynamicObjectsArrayCopy[name] = value;
    setdynamicObjectsArray(dynamicObjectsArrayCopy);
    // console.log(dynamicObjectsArrayCopy);
  };

  const handleBSEObjects = event => {
    console.log("Name: " + event.target.name);
    console.log("Id: " + event.target.id);
    console.log("Value: " + event.target.value);
    const booleanSingleEntryCopy = { ...booleanSingleEntry };
    booleanSingleEntryCopy[event.target.name] = event.target.value;
    setBooleanSingleEntry(booleanSingleEntryCopy);
    // console.log(booleanSingleEntryCopy);
  };

  const handleSignRadioChoice = event => {
    const { name, value } = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setSignatureType(value);
  };

  const clearTextField = componentID => {
    booleanSingleEntry[componentID] = null;
  };

  const setAnswerYes = () => {
    setOpenFinalLayer(false);
    executeRegularSign("FINAL_LAYER_YES");
  };

  const setAnswerNo = () => {
    setOpenFinalLayer(false);
    executeRegularSign();
  };

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
    getAllPendingPrevs();
  }, []);

  const getRequiredOQEs = () => {
    const url = `getOverallData/${xref}`;

    loadWebServiceCall(url);
  };

  const loadWebServiceCall = webServiceURL => {
    const wsURL = "/PPLSCPJ/rest/" + webServiceURL;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        //Record was found in overall data table.  We know that only one unique record will exist in this table therefore index 0.
        // Use the returned Process Type and Current Routing to get Required OQEs
        getOQEs(res[0].processType, res[0].currentRouting);

        setCurrentRouting(res[0].currentRouting);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const getOQEs = (processType, currentRouting) => {
    const wsURL = `/PPLSCPJ/rest/getOqe/${processType}/${currentRouting}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        console.log(response.data.data);
        setCPJRequiredOQEs(response.data.data);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const verifyWelderCountWebService = welderCount => {
    const wsURL = `/PPLSCPJ/rest/verifyWelderCountAndCheckForFinalSign/${xref}/${xrefSequence}/${welderCount}/${currentWeldLayer}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        // If response is N then the welder counts do not match up
        if (res === "N") {
          notify(
            "The welder count you entered does not match up with previous entries for this layer.",
            ERROR
          );
        }
        // If response is Y then the welder counts do match up, but this IS NOT the final sign for this layer
        else if (res === "Y") {
          executeRegularSign();
        }
        // If response is F then the welder counts do match up, and this IS the final sign for this layer
        else if (res === "F") {
          // This is an admin update corrective sign so we need to get the previous answer for whether or not it is the final layer
          // In a regular sign this would cause the "Is this the final layer" dialogue to pop up, in admin update, we want to use the old value
          checkForFinalLayerOQE();
        }
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const checkForFinalLayerOQE = () =>{
    const wsURL = `/PPLSCPJ/rest/getOQEForFinalLayer/${xref}/${xrefSequence}/${currentWeldLayer}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        // If response is Y then the previous answer for final layer was "NO" which is the default value of the final layer boolean, so we can just call execute sign
        if (res === "N") {
          executeRegularSign();
        }
        // If response is Y then the previous answer for final layer was "YES"
        else if (res === "Y") {
          executeRegularSign("FINAL_LAYER_YES");
        }
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  }

  const verifyLayerAndWelderCountWebService = welderCount => {
    const wsURL = `/PPLSCPJ/rest/getCurrentWeldLayer/${xref}/${xrefSequence}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;

        if (currentWeldLayer === res) {
          verifyWelderCountWebService(welderCount);
        } else {
          notify(
            "The weld layer you are signing for does not match up with current layer in the database.",
            ERROR
          );
        }
      })
      .catch(function(error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const getSignRadioOptions = () => {
    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            <RadioGroup
              // aria-label={id}
              name={"signRadio"}
              id={"signRadio"}
              label={"Test Title"}
              row={true}
              // defaultValue="No"
              value={signatureType}
              onChange={handleSignRadioChoice}
            >
              {signRadioChoices.map((radioButton, index) => (
                <FormControlLabel
                  key={index}
                  id={"signRadio"}
                  control={<Radio color="primary" />}
                  value={radioButton}
                  label={radioButton}
                />
              ))}
            </RadioGroup>
          </Grid>
        </Grid>
      </>
    );
    // }
  };

  const getOQESignForm = () => {
    //If Kick is selected by user show only the kick OQEs
    if (signatureType === "Kick") {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {cpjRequiredOQEs.map((oqe, index) =>
                oqe.oqe.startsWith("KICKREASON") ? (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index)}
                  </Grid>
                ) : null
              )}
            </Grid>
          </Grid>
        </>
      );
    } //Regular Sign, do not show any Kick OQEs
    else
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {cpjRequiredOQEs.map((oqe, index) =>
                !oqe.oqe.startsWith("KICKREASON") ? (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index)}
                  </Grid>
                ) : null
              )}
            </Grid>
          </Grid>
        </>
      );
  };

  const getOQEPendingPreviousValues = find_OQE_ID => {
    const previousOQEs = pendingSign ? pendingSign[0].oqes : null;

    const matchingOQE = previousOQEs
      ? previousOQEs.filter(oqe => oqe.id.name === find_OQE_ID)
      : null;

    const matchingOQEValue = matchingOQE[0] ? matchingOQE[0].value : null;

    console.log("FIND OQE ID: " + find_OQE_ID + " Value=" + matchingOQEValue);
    return matchingOQEValue;
  };

  const oqeFieldMap = (oqeRecord, index) => {
    // console.log(oqeRecord);

    const previousOQEValue = getOQEPendingPreviousValues(oqeRecord.oqe);

    // console.log("Previous Value: " + previousOQEValue);

    //Check the oqe displayType and display accordingly. 5 types currently defined in CPJ
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped

    let displayOQE = null;

    if (oqeRecord.displayType === "TEXTFIELD") {
      displayOQE = (
        <TextField
          required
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
          key={index}
          inputProps={{ maxLength: oqeRecord.length }}
          margin="dense"
          id={oqeRecord.oqe}
          label={oqeRecord.oqeDisplayname}
          defaultValue={previousOQEValue}
          fullWidth
          variant="outlined"
          disabled={oqeRecord.oqe === 'WELDER_COUNT'? true : false}  //For AUE Corrective Signs only disable the welder count OQE.  Defined in CPJ OQE table as "WELDER_COUNT"
        />
        // <DetailedOQEInformation oqeDetails={oqeRecord.oqeDetails} oqeRequired={oqeRecord.oqeRequired} oqeMaxSize={oqeRecord.oqeMaxSize} />
      );
    } else if (oqeRecord.displayType === "BOOLEAN") {
      displayOQE = (
        <SignatureRadioButtons
          radioButtons={["Yes", "No"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          required={true}
          dynamicObjectsArray={dynamicObjectsArray}
          handleDynamicRadioSelections={handleDynamicRadioSelections}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN") {
      displayOQE = (
        <SignDropDownInput
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN_ENTRY") {
      displayOQE = (
        <SignDropDownInput
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.displayType === "BOOLEAN_SINGLE_ENTRY") {
      displayOQE = (
        <SignBooleanSingleEntryHideShow
          radioButtons={["Yes", "No"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          handleBSEObjects={handleBSEObjects}
          clearTextField={clearTextField}
          previousOQEValue={previousOQEValue}
        />
      );
    } else if (oqeRecord.oqe === "FILLERS_COLLECTION") {
      displayOQE = (
        <SignFillers
          fillersArray={fillersArray}
          setFillersArray={setFillersArray}
        />
      );
    }

    return displayOQE;
  };

  const getWelderCount = () => {
    let welderCount = "";
    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name === "WELDER_COUNT") {
        welderCount = document.getElementById(name).value;
      }
    });

    return welderCount;
  };

  const executeWeldSign = () => {
    const welderCount = getWelderCount();

    //verify that current layer in UI is same layer being signed for (in case someone at another computer signs without the other knowing)
    //verify the welder count and check if it is final layer
    verifyLayerAndWelderCountWebService(welderCount);
  };

  const executeSign = () => {
    if (signatureType === "Sign") {
      if (currentRouting === "WELD INT OR FINAL") {
        executeWeldSign();
      } else {
        executeRegularSign();
      }
    } else if (signatureType === "Kick") {
      executeKickSign();
    }
  };

  const executeRegularSign = finalLayer => {
    const cpjSignOQEData = [];
    const cpjSignFillerData = [];

    let specialCondition = "NONE";

    //Show textfield values entered?
    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (!name.startsWith("KICKREASON")) {
        let value = "";
        let fillersCollection = [];

        //This is a boolean radio button option.  It should yes or no.  If we get here check for empty and set value to No if so.
        if (oqe.displayType === "BOOLEAN") {
          value = dynamicObjectsArray[name];

          console.log("***** Signing RadioButton " + name + " Value =" +value)

          if(value){
            console.log("Radio Button (BOOLEAN) value was set to " + value)
          }
          else {
            console.log("A valid yes/no was not set properly, default No")
            value = "No";
          }
        } else if (
          booleanSingleEntry[name] &&
          oqe.displayType === "BOOLEAN_SINGLE_ENTRY"
        ) {
          // alert(booleanSingleEntry[name]);
          value = booleanSingleEntry[name];
        } else if (name === "FILLERS_COLLECTION") {
          fillersCollection = fillersArray;
        } else {
          value = document.getElementById(oqe.oqe).value;
        }

        //If Special Condition (from OQE DB table) field is not empty and not equal to "NONE" we need to assign this to stateTransitionCondition if needed.
        // For this case we check that the user selected YES in radio option, if so then set condition.
        if (oqe.condition !== null && oqe.condition !== "NONE") {
          console.log(
            `Special Condition Found for this routing. Special Condition=${oqe.condition}`
          );
          console.log(value);
          if (value === "Yes") {
            specialCondition = oqe.condition;
          }
        }

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        if (fillersCollection.length != 0) {
          let filler;
          for (filler of fillersCollection) {
            const fillerOqeRecord = {
              id: {
                counter: filler.Counter,
                signatureId: 0
              },
              fillerMatSize: filler.FillerMatSize,
              fillerMatType: filler.FillerMatType,
              fillerMic: filler.FillerMic
            };

            cpjSignFillerData.push(fillerOqeRecord);
          }
        } else {
          const oqeRecord = {
            id: {
              name: name,
              signatureId: 0
            },
            counter: index,
            value: value
          };

          cpjSignOQEData.push(oqeRecord);
        }
      }
    });

    // If we are on WELD INT OR FINAL, we need to add the weld layer to the oqes
    if (currentRouting === "WELD INT OR FINAL") {
      const weldLayerOqeRecord = {
        id: {
          name: "WELD_LAYER",
          signatureId: 0
        },
        counter: cpjSignOQEData.length + 1,
        value: currentWeldLayer
      };
      cpjSignOQEData.push(weldLayerOqeRecord);

      if (!finalLayer) {
        specialCondition = "FINAL_LAYER_NO";
      } else {
        specialCondition = finalLayer;
      }
    }

    const allAdminUpdatePendingRecords = getAllPendingPrevs();

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      currentWeldLayer,
      "",
      userInfo,
      cpjSignOQEData,
      cpjSignFillerData,
      allAdminUpdatePendingRecords,
      handleSubmit
    );

    joint.executeSign();

    openCloseSignDrawer();
  };

  const executeKickSign = () => {
    const cpjSignOQEData = [];
    const cpjSignFillerData = [];
    const specialCondition = "NONE";

    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name.startsWith("KICKREASON")) {
        let value = "";
        let fillersCollection = [];

        value = document.getElementById(oqe.oqe).value;

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        const oqeRecord = {
          id: {
            name: name,
            signatureId: 0
          },
          counter: index,
          value: value
        };

        cpjSignOQEData.push(oqeRecord);
      }
    });

    console.log(
      `About to Kick Sign: ${cpjSignOQEData.length}  ${cpjSignOQEData}`
    );

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      currentWeldLayer,
      "",
      userInfo,
      cpjSignOQEData,
      cpjSignFillerData,
      handleSubmit
    );

    joint.executeSign();

    openCloseSignDrawer();
  };

  const checkForWeldIntOrFinal = () => {
    if (currentRouting === "WELD INT OR FINAL") {
      return (
        <Typography variant="body1" className={classes.signHeader}>
          {"CURRENT WELD LAYER: " + currentWeldLayer}
        </Typography>
      );
    }
  };

  //Gets the proper Textfield based on sign or partial radio selection.
  //Comments are required for Partial Signs but not for Full Signs.
  const getProperComments = value => {
    let requiredProp = null;

    value === "Partial" ? (requiredProp = true) : null;

    return (
      <div>
        <TextField
          multiline={true}
          rows={2}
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
          //className={classes.commentField}
          required={requiredProp}
          inputProps={{ maxLength: 50 }}
          margin="dense"
          id="comment"
          label="Comment"
          fullWidth
          variant="outlined"
        />
        <Divider style={{ marginTop: "10px", marginBottom: "10px" }} />
      </div>
    );
  };

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        <Toolbar>
          <Button className={classes.signButton} onClick={executeSign}>
            <EditOutlinedIcon /> EXECUTE SIGN
          </Button>
          <Tooltip title="Hide">
            <IconButton edge="end" onClick={openCloseSignDrawer}>
              <ChevronRightIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container>
        {getSignRadioOptions()}

        <Typography className={classes.correctiveSignHeader}>
          {currentRouting} - Corrective Sign Editorial
          {/* {pendingSign[0].signature.correctiveSignerId} */}
        </Typography>

        {checkForWeldIntOrFinal()}

        {getOQESignForm()}
        {/* <SignFillers fillersArray = {fillersArray} setFillersArray = {setFillersArray}/> */}
      </Container>
      {/* <FinalLayerDialog yesFunction={() => setAnswerYes()} noFunction={() => setAnswerNo()}/> */}
      {openFinalLayer === true ? (
        <Dialog
          open={openFinalLayer}
          //onClose={handleClose}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Is this the final weld layer?
          </DialogTitle>
          {/* <DialogContent className={classes.root}>
            <CustomButton text="Yes" onClick={() => setAnswerYes()} />

            <CustomButton text="No" onClick={() => setAnswerNo()} />
          </DialogContent> */}
          <DialogActions>
            <CustomButton text="Yes" onClick={() => setAnswerYes()} />

            <CustomButton text="No" onClick={() => setAnswerNo()} />
          </DialogActions>
        </Dialog>
      ) : null}
    </div>
  );
}
>>>>>>> refs/remotes/origin/develop
