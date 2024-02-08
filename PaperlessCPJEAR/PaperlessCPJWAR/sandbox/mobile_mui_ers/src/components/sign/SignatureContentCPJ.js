import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Divider from "@material-ui/core/Divider";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { alpha, createTheme, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import {
  CREDS_ERS,
  CREDS_LOCAL,
  DO_NOT_CLEAR,
  EBDT_BASE,
  KICK_TO_GRADE_A,
  KICK_TO_WELD_ROOT,
  MOBILE_ERS_BASE,
  P2_BUDDYCHECK,
  P2_FINAL_NDT,
  P2_FIT,
  P2_GRADE_A,
  P2_ROOT_NDT,
  P2_TACK,
  P2_WELDINT_OR_FINAL,
  NORMAL_OQE,
  P1_RECORDS_REVIEW
} from "../../Constants";
import notify, { ERROR } from "../alerts/notifier";
import SignProgressIndicator from "../alerts/SignProgressIndicator";
import WarningOverride from "../alerts/WarningOverride";
import AttachmentsSignDrawer from "../attachments/AttachmentsSignDrawer";
import CustomButton from "../customShared/CustomButton";
import { checkForUnderWeldedKickReasons, hideOQEs } from "../helpers/cpjOQEValidator";
import { postKafkaEvent } from "../helpers/cpjServices";
import SignatureRadioButtons from "./SignatureRadioButtons";
import SignBooleanSingleEntryHideShow from "./SignBooleanSingleEntryHideShow";
import SignCPJJoint from "./SignCPJJoint";
import SignDropDownInput from "./SignDropDownInput";
import SignTextField from "./SignTextField";
import SignFillers from "./SignFillers";
import {
  welderQualValidationRequired,
  weldQualsForAllSelectedTechniqueSheets,
  weldQualsForAllSelectableTechniqueSheets,
  selectableTechSheetQualifiedRootCorrected,
  selectedTechSheetQualifiedRefit,
} from "../validation/WeldProcedureChecks";
import { emptyCommentOnOtherKickReason, checkKickReason } from "./specialConditions/KickChecks";
import { getOQEsWithAdditionalReqs, disableBasedOnAdditionalReqs, checkForCorrectiveSignAdditionalReqs, checkForDefault } from "./additionalRequirements/oqeAdditionalRequirements";
import { hideFinalLayer, doesWelderCountMatch } from "../helpers/WeldLayerLogic";
import { isOQEDisabled } from "./sharedUtils/CheckOQEDisabled";
import ValidatingIndicator from "../alerts/ValidatingIndicator";

const theme = createTheme({});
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
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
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
      backgroundColor: alpha("#103859", 0.8)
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
  cssCheckedRadio: {},
  cssRequiredLabel: {
    "&$cssFocused": { color: "#ff0000 !important" }
  },
  correctiveSignHeader: {  //Red title for AUE corrective Sign
    flexGrow: 1,
    color: "red",
    size: "15px"
  },
}));

export default function SignatureContentCPJ({
  userInfo,
  ebGatherAllData,
  cpjSignatures,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  drawingRev,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  currentLayer,
  Info,
  infoCPJDetails,
  weldProcedures,
  isJointButtWeld,
  isCPJSuperUser,
  dxcNextJob,
  dxcCPJStatus,
  foremanCode,
  leadTrade,
  workOrder,
  pendingSign,
  isTrainingOutOfDate,
  setOpenValidationReport,
  requiredValidations,
  overrides
}) {
  const classes = useStyles();

  const correctiveSign = pendingSign.length > 0 ? true : false;
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState("?");
  const [booleanSingleEntry, setBooleanSingleEntry] = React.useState([]);

  const signRadioChoices = ["SAT", "Partial", "Kick"];
  const [signatureType, setSignatureType] = React.useState("SAT");

  const [fillersArray, setFillersArray] = React.useState([
    { FillerMic: "", FillerMatType: "", FillerMatSize: "", Counter: 1 }
  ]);

  const [superuserStop, setSuperuserStop] = React.useState(false)
  const [openFinalLayer, setOpenFinalLayer] = React.useState(false);
  const errorMessages = React.useRef([])
  const warningMessages = React.useRef([])
  const [openOverride, setOpenOverride] = React.useState(false)
  const [openSignProgressIndicator, setOpenSignProgressIndicator] = React.useState(false)
  const [continueWithErrors, setContinueWithErrors] = React.useState(false)
  const [disableButton, setDisableButton] = React.useState((isTrainingOutOfDate && signatureType === "SAT") ? true : false)
  const [joint, setJoint] = React.useState()
  const [attachmentOQEs, setAttachmentOQEs] = React.useState([])


  const [hideOQEsList, setHideOQEsList] = React.useState(
    isJointButtWeld
      ? []
      : ["INSERT_MIC", "INSERT_MATERIAL_TYPE", "INSERT_SIZE"]
  ); //If this is not a butt weld then we need to hide or filter out these oqes for P2, if it is WB we need to show them

  //State used just for regular CPJ kick scenarios where the user chooses code 06 - Other.  A comment is then required.
  const [checkForKickReasonOther, setCheckForKickReasonOther] = React.useState();
  const [oqesRequiringComment, setOqesRequiringComment] = React.useState([]);

  const parentOQEsWithJSON = React.useRef(new Map());
  const [parentOQEsValues, setParentOQEsValues] = React.useState(new Map());
  const [defaultValues, setDefaultValues] = React.useState(new Map());
  const [parentOQEsDefaults, setParentOQEsDefaults] = React.useState(new Map());
  const [currentWeldCountValue, setCurrentWeldCountValue] = React.useState("")
  const disabledFields = React.useRef([]);

  const [openValidatingIndicator, setOpenValidatingIndicator] = React.useState(false)

  //AUE
  const getAllPendingPrevs = () => {

    const allPendingPrevsJSONFormatted = [];

    if (pendingSign.length > 0) {

      const pendingSignChangeNumber = pendingSign ? pendingSign[0].signature.changeNumber : null;

      console.log("Pending Sign Change Number: " + pendingSignChangeNumber)

      //Filter out based on the current routing and if it is a Pending.
      const allPendingPrevs = cpjSignatures.filter(
        signature => (((signature.signature.signType === "P" || signature.signature.signType === "K") && signature.signature.pending === "P") || ((signature.signature.signType === "S" || signature.signature.signType === "P") && signature.signature.kicked !== "K")) && signature.signature.changeNumber > pendingSignChangeNumber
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

      // console.log("ALL PENDING PREVS " + allPendingPrevs);
    }

    return allPendingPrevsJSONFormatted;
  };


  const handleBSEObjects = event => {
    console.log("Name: " + event.target.name);
    console.log("Id: " + event.target.id);
    console.log("Value: " + event.target.value);

    //If the event target value is the initial YES selection and id is empty then value needs to be set to empty string.
    //Needed for required oqe check on this oqe datatype.
    const valueToSet = (event.target.value === "YES" && event.target.id === "") ? "  " : event.target.value;

    const booleanSingleEntryCopy = { ...booleanSingleEntry };
    booleanSingleEntryCopy[event.target.name] = valueToSet.toUpperCase();
    setBooleanSingleEntry(booleanSingleEntryCopy);
    // console.log(booleanSingleEntryCopy);
  };

  //Function to handle setting any previous oqe value for BOOLEAN_SINGLE_ENTRY.  Only needed for AUE and not regular signs.
  const handleBSE_AUE_PreviousValue = (id, previousOQEValue) => {
    const booleanSingleEntryCopy = { ...booleanSingleEntry };
    if(previousOQEValue && previousOQEValue.trim()){ //if there is no value or the value is just a space, dont add it to the array list, caused a bug on FINAL_ID_ACCESSIBILE for P1 corectives
      booleanSingleEntryCopy[id] = previousOQEValue;
    }
    setBooleanSingleEntry(booleanSingleEntryCopy);
  };

  const handleSignRadioChoice = event => {

    const { name, value } = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setSignatureType(value);

    if (isTrainingOutOfDate && value === "SAT") {
      setDisableButton(true)
    }
    else {
      setDisableButton(false)
    }
  };

  const clearTextField = componentID => {
    booleanSingleEntry[componentID] = null;
  };

  React.useEffect(() => {
    let i
    if (cpjRequiredOQEs) {
      for (i of cpjRequiredOQEs) {
        if (disabledFields.current.includes(i.oqe)) {
          //console.log("WE HAVE A DISABLED FIELD" + i.oqe)
          checkForDefault(i, true,  defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues)
        }
        else {
          checkForDefault(i, false,  defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues)
        }
      }
    }
  }, [parentOQEsValues]);

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
    getAllPendingPrevs();
  }, []);

  React.useEffect(() => {
    //CGOLDM-2063 - Moved to here and has to be called here vs in execute Kick Sign function in order to check on each time the user makes a kick reason selection.  Or changes their minds.
    checkForKickReasonOther && checkKickReason(checkForKickReasonOther, currentRouting, signatureType)
  }, [checkForKickReasonOther]); //Only rerun check if Kick Reason changes

  const getRequiredOQEs = () => {
    const url = `getOverallData/${xref}`;

    loadWebServiceCall(url);
  };

  const loadWebServiceCall = webServiceURL => {
    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        //Record was found in overall data table.  We know that only one unique record will exist in this table therefore index 0.
        // Use the returned Process Type and Current Routing to get Required OQEs
        getOQEs(res[0].processType, res[0].currentRouting);

        setCurrentRouting(res[0].currentRouting);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const getOQEs = (processType, currentRouting) => {
    const wsURL = `${MOBILE_ERS_BASE}/getOqe/${processType}/${currentRouting}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        response.data.data && console.table(response.data.data);

        getOQEsWithAdditionalReqs(response.data.data, parentOQEsWithJSON, parentOQEsValues, setParentOQEsValues, defaultValues, setDefaultValues).then(() => setCPJRequiredOQEs(response.data.data));

        // setCPJRequiredOQEs(response.data.data);
      })
      .catch(function (error) {
        console.error(error);
      });
  };

  const verifyWelderCountWebService = welderCount => {
    const wsURL = `${MOBILE_ERS_BASE}/verifyWelderCountAndCheckForFinalSign/${xref}/${xrefSequence}/${welderCount}/${currentLayer}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        // If response is N then the welder counts do not match up
        if (res === "N") {
          notify(
            "The welder count you entered does not match up with previous entries for this layer.",
            ERROR
          );
          setDisableButton(false)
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
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  const verifyLayerAndWelderCountWebService = welderCount => {
    const wsURL = `${MOBILE_ERS_BASE}/getCurrentLayer/${xref}/${xrefSequence}/${processType}/${currentRouting}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        if (currentLayer === res) {
          verifyWelderCountWebService(welderCount);
        } else {
          notify(
            "The weld layer you are signing for does not match up with current layer in the database.",
            ERROR
          );
          setDisableButton(false)
        }
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  // Disable button for AUE Kick
  const disableRadioButton = (radioButton) =>{

    let disableRB = false;

    if((radioButton === "Kick" || radioButton === "Partial") && correctiveSign){
      disableRB = true;
    }

    return disableRB;
  }

  const getSignRadioOptions = () => {
    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            <RadioGroup
              // aria-label={id}
              name={"signRadio"}
              id={"signRadio"}
              label={"signOptions"}
              row={true}
              // defaultValue="NO"
              value={signatureType}
              onChange={handleSignRadioChoice}
            >
              {signRadioChoices.map((radioButton, index) => (
                <FormControlLabel
                    disabled={disableRadioButton(radioButton)}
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

  const showOutOfDateMessage = () => {


    return (
      <>
        <Typography variant="h6" className={classes.correctiveSignHeader}>
          You cannot sign off on this routing with out of date training
        </Typography>
        <CustomButton noMargin={true} text="Open Cornerstone Report" onClick={() => setOpenValidationReport(true)} />
      </>
    );
  }

  //Show Routing title in Sign Drawer.  switch between regular and AUE corrective sign styles.
  const getSignDrawerTitle = () => {

    const title = pendingSign.length > 0 ? `${currentRouting} - Corrective Sign Editorial` : currentRouting;
    const style = pendingSign.length > 0 ? classes.correctiveSignHeader : classes.signHeader;

    return (
      <>
        <Typography variant="h6" className={style}>
          {title}
        </Typography>
      </>
    );
  };

  const getOQESignForm = (infoCPJDetails) => {
    //If Kick is selected by user show only the kick OQEs
    if (signatureType === "Kick") {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {getCommentField(signatureType)}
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
              {getCommentField(signatureType)}
              {cpjRequiredOQEs.map((oqe, index) =>
                !hideFinalLayer(oqe, currentRouting, cpjSignatures, currentLayer, currentWeldCountValue, "") && !oqe.oqe.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) &&
                  ((!isJointButtWeld && !hideOQEsList.includes(oqe.oqe)) ||
                    isJointButtWeld) ? (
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

  //AUE Corrective Sign
  const getOQEPendingPreviousValues = find_OQE_ID => {
    const previousOQEs = pendingSign ? pendingSign[0].oqesCollection : null;

    const matchingOQE = previousOQEs
      ? previousOQEs.filter(oqe => oqe.name === find_OQE_ID)
      : null;

    const matchingOQEValue = matchingOQE[0] ? matchingOQE[0].value : null;

    console.log("FIND OQE ID: " + find_OQE_ID + " Value=" + matchingOQEValue);

    return matchingOQEValue;
  };

  const getCommentField = (signatureType) => {
    let label

    if (signatureType === "Partial") {
      label = "Comment *"
    }
    else {
      label = "Comment"
    }

    if (!oqesRequiringComment.length > 0) {
      return (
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
          key={"Comment"}
          inputProps={{ style: { textTransform: "uppercase" }, maxLength: 255 }}
          margin="dense"
          id={"Comment"}
          label={label}
          defaultValue={""}
          fullWidth
          variant="outlined"
        // disabled={data.readOnly==='Y' ? true : false}
        />
        // <DetailedOQEInformation oqeDetails={oqeRecord.oqeDetails} oqeRequired={oqeRecord.oqeRequired} oqeMaxSize={oqeRecord.oqeMaxSize} />
      );
    }
    else {
      return (
        <TextField
          error
          key={"Comment"}
          multiline
          rows={2}
          inputProps={{ style: { textTransform: "uppercase" }, maxLength: 255 }}
          margin="dense"
          id={"Comment"}
          label={"NDT Procedure OTHER requires a comment."}
          defaultValue={""}
          fullWidth
          variant="outlined"
        />
      )
    }
  }

  //Check if any of the other already selected Kick Reasons included Other.  Return true only if none of them include "Other".
  //This will allow getKickReasonOtherComment check to leave comments field alone when needed.
  const otherKickReasonsNotOther = (oqe, reason) => {
    let pass = true;

    //Previously selected Kick Reasons before current selection is set.
    let kr1 = document.getElementById("KICKREASON1") ? document.getElementById("KICKREASON1").value : "";
    let kr2 = document.getElementById("KICKREASON2") ? document.getElementById("KICKREASON2").value : "";
    let kr3 = document.getElementById("KICKREASON3") ? document.getElementById("KICKREASON3").value : "";

    //Check the current selection and set matching Kick Reason to make sure all kick reason checks are up to date.
    oqe === "KICKREASON1" && (kr1 = reason)
    oqe === "KICKREASON2" && (kr2 = reason)
    oqe === "KICKREASON3" && (kr3 = reason)

    if (kr1.includes("Other") || kr2.includes("Other") || kr3.includes("Other")) {
      pass = false;
    }

    return pass;
  }

  const getKickReasonOtherComment = () => {

    // console.log("Kick Reason: " + checkForKickReasonOther)

    const kickJSON = JSON.parse(checkForKickReasonOther)
    const kickReason = kickJSON.reason;
    const kickOQE = kickJSON.oqe;

    //06 - Other are hard coded predefined dropdown options for CPJ regular kicks.  Only show comments if this is true.
    if (!kickReason.includes("06") && !kickReason.includes("Other") && otherKickReasonsNotOther(kickOQE, kickReason)) {

      if (kickReason.includes("20") || kickReason.includes("21")) {
        if (currentRouting === P2_ROOT_NDT) {
          notify(`Under Welded Kick Reason selected.  Next Routing will be WELD ROOT`)
        }
      }

      return null;
    }

    return (
      <TextField
        error
        key={"KICK_OTHER_COMMENT"}
        multiline
        rows={2}
        inputProps={{ style: { textTransform: "uppercase" }, maxLength: 255 }}
        margin="dense"
        id={"KICK_OTHER_COMMENT"}
        label={"Kick Reason (06-Other) requires a comment."}
        defaultValue={""}
        fullWidth
        variant="outlined"
      />
    );
  }

  //Corrective Sign AUE.  Helper function for getFillersCollection to get unique list of collections.
  const getFillerCollectionCounts = (allPreviousFillers) => {

    const uniqueCollectionCount = [];

    allPreviousFillers && allPreviousFillers.map((prevFiller) => {
      uniqueCollectionCount.push(prevFiller.id.counter1)
    })
    return [...new Set(uniqueCollectionCount)]
  }

  //Method is used for SignFillers to get a correctly formatted list of any previous fillers from original signature.
  const getFillersCollection = () => {

    let previousFillersArray = []

    const allPreviousFillers = pendingSign && pendingSign[0].oqesCollection.filter(oqe => oqe.collectionName === "FILLERS_COLLECTION");

    const collectionsCounter = getFillerCollectionCounts(allPreviousFillers);

    collectionsCounter && collectionsCounter.map((collection) => {

      const singleFillerCollection = allPreviousFillers.filter(oqe => oqe.id.counter1 === collection);

      const prevMIC = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MIC");
      const prevMaterialType = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MAT_TYPE");
      const prevMatSize = singleFillerCollection.filter(oqe => oqe.name === "FILLER_MAT_SIZE");

      previousFillersArray.push({ FillerMic: prevMIC[0] && prevMIC[0].value, FillerMatType: prevMaterialType[0] && prevMaterialType[0].value, FillerMatSize: prevMatSize[0] && prevMatSize[0].value, Counter: collection })
    })

    return previousFillersArray;
  };

  const oqeFieldMap = (oqeRecord, index) => {

    //Define any conditions for which to disable an OQE here. Functions must have no inputs
    //and return a boolean for whether or not the condition is met (True = disable the OQE)
    const disableOQEChecks = [
      //Check for additional reqs
      () => {
        return disableBasedOnAdditionalReqs(
          oqeRecord, null, null, disabledFields, parentOQEsWithJSON, parentOQEsValues);
      },
      
      //Check for corrective sign
      () => {
        return (correctiveSign && checkForCorrectiveSignAdditionalReqs(oqeRecord));
      }
    ];

    const previousOQEValue = pendingSign.length > 0 ? getOQEPendingPreviousValues(oqeRecord.oqe) : null;

    //previousOQEValue works for all cases except for Fillers Collection.  
    //With Fillers Collection we have to drill down one more level to fillers table and 
    // initialize previous fillers data oqe correctly to be passed on to SignFillers display component.
    const previousFillers = (oqeRecord.oqe === "FILLERS_COLLECTION" && pendingSign.length) ? getFillersCollection() : null;

    //Check the oqe displayType and display accordingly. 5 types currently defined in CPJ
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped

    let displayOQE = null;

    let disableComponent = isOQEDisabled(disableOQEChecks);
    let oqeRequiredString = disableComponent ? false : oqeRecord.oqeRequired;
    let oqeRequiredBool = (oqeRequiredString === "Y");

    let label = oqeRecord.oqeDisplayname;
    if(oqeRequiredBool) label += " *";

    //Handle special case currently only seen on FINAL NDT Disposition Date where TEXTFIELD needs to be date formatted MM/DD/YYYY
    let specialDisplayType;
    let defaultTodaysDate;
    if (oqeRecord.displayType2 === "DATE") {
      specialDisplayType = "date"
      defaultTodaysDate = new Date().toISOString().slice(0, 10);  //MUI TextField defaultValue needs to be in this specific format to work properly
    }

    if (oqeRecord.displayType === "ATTACHMENT") {
      displayOQE = (
        <AttachmentsSignDrawer
          componentTitle={oqeRecord.oqeDisplayname}
          xref={xref}
          sequence={xrefSequence}
          processType={processType}
          routingType={currentRouting}
          Info={Info}
          InfoExtra={infoCPJDetails}
          bayDesignReqs={null}
          stopLightStatus={null}
          userInfo={userInfo}
          handleSubmit={handleSubmit}
          setAttachmentOQEs={setAttachmentOQEs}
          attachmentOQEs={attachmentOQEs}
          pendingSign={pendingSign}
        />
      )
    }
    else if (oqeRecord.displayType === "TEXTFIELD") {
      displayOQE = (
        <SignTextField
          key={index}
          id={oqeRecord.oqe}
          label={label}
          oqeMaxSize={oqeRecord.maxLength}
          correctiveSign={correctiveSign}
          previousOQEValue={previousOQEValue}
          oqeRecordValue={oqeRecord.value}
          specialDisplayType={specialDisplayType}
          defaultTodaysDate={defaultTodaysDate}
          requiredTextFieldRed={oqeRequiredBool}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableComponent}
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          originalID={oqeRecord.oqe}
          setCurrentWeldCountValue={setCurrentWeldCountValue}
        />
      );
    } else if (oqeRecord.displayType === "BOOLEAN") {
      displayOQE = (
        <SignatureRadioButtons
          radioButtons={["YES", "NO"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRequiredString}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
          processType={processType}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableComponent}
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          originalID={oqeRecord.oqe}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN") {
      displayOQE = (
        <SignDropDownInput
          requiredTextFieldRed={oqeRequiredBool}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRequiredString} 
          oqeMaxSize={oqeRecord.maxLength}
          allowUserEntry={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
          setCheckForKickReasonOther={setCheckForKickReasonOther}
          infoCPJDetails={infoCPJDetails}
          previousOQEValue={previousOQEValue}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableComponent}
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          additionalRequirements={oqeRecord.additionalRequirements}
          oqesRequiringComment={oqesRequiringComment}
          setOqesRequiringComment={setOqesRequiringComment}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN_ENTRY") {
      displayOQE = (
        <SignDropDownInput
          requiredTextFieldRed={oqeRequiredBool}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRequiredString}
          oqeMaxSize={oqeRecord.maxLength}
          allowUserEntry={true}
          setCheckForKickReasonOther={setCheckForKickReasonOther}
          previousOQEValue={previousOQEValue}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableComponent}
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          additionalRequirements={oqeRecord.additionalRequirements}
          oqesRequiringComment={oqesRequiringComment}
          setOqesRequiringComment={setOqesRequiringComment}
        />
      );
    } else if (oqeRecord.displayType === "BOOLEAN_SINGLE_ENTRY") {
      displayOQE = (
        <SignBooleanSingleEntryHideShow
          radioButtons={["YES", "NO"]}
          id={oqeRecord.oqe}
          title={label}
          handleBSEObjects={handleBSEObjects}
          oqeMaxSize={oqeRecord.maxLength}
          handleBSE_AUE_PreviousValue={handleBSE_AUE_PreviousValue}
          clearTextField={clearTextField}
          previousOQEValue={previousOQEValue}
        />
      );

    } else if (oqeRecord.oqe === "FILLERS_COLLECTION") {
      displayOQE = (
        <SignFillers
          fillersArray={fillersArray}
          setFillersArray={setFillersArray}
          previousFillers={previousFillers}
          isJointButtWeld={isJointButtWeld}
          processType={processType}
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

  const gradeARequired = () => {
    const cpjSignatures = ebGatherAllData.signatures
      ? ebGatherAllData.signatures
      : [];

    const validGradeASign = cpjSignatures.filter(
      s =>
        s.routingType === P2_GRADE_A &&
        (s.signType === "S" || s.signType === "P") &&
        s.kicked !== "K"
    );

    if (validGradeASign.length > 0) {
      console.log("Valid Grade A Sign found");
      console.log(JSON.stringify(validGradeASign));
      return true;
    } else {
      console.log("No Valid Grade A Signatures found");
      return false;
    }
  };

  const executeWeldSign = () => {
    const welderCount = getWelderCount();

    //welderCount cant be zero
    const number = Number(welderCount)
    if (number === 0) {
      errorMessages.current.push("Welder Count can not be 0.")
      setSuperuserStop(true)
    }
    //welderCount can only be an interger
    if (!Number.isInteger(number)) {
      errorMessages.current.push("Welder Count must be an integer.")
      setSuperuserStop(true)
    }

    //verify that current layer in UI is same layer being signed for (in case someone at another computer signs without the other knowing)
    //verify the welder count and check if it is final layer
    //IF WELDER COUNT IS NOT BLANK, CALL SERVICE
    if (welderCount) {
      verifyLayerAndWelderCountWebService(welderCount);
    }
    //IF IT IS BLANK, SKIP OVER SERVICE (to avoid 404), OQE MISSING VALIDATION WILL HANDLE THIS
    else {
      executeRegularSign()
    }
  };

  const executeSign = () => {
    setDisableButton(true)
    setOpenValidatingIndicator(true)

    if (signatureType === "SAT" || signatureType === "Partial") {
      // if (currentRouting === P2_WELDINT_OR_FINAL) {
      //   executeWeldSign();
      // } else {
        executeRegularSign();
      //}
    } else if (signatureType === "Kick") {    //Special P2 Kick scenarios need to be handled differently.  
      if (currentRouting === P2_WELDINT_OR_FINAL) {
        executeKickSign(DO_NOT_CLEAR);
      } else if (currentRouting === P2_TACK && gradeARequired()) {
        executeKickSign(KICK_TO_GRADE_A);
      } else {
        executeKickSign();
      }
    }
  };

  const executeRegularSign = () => {
    const oqeCollections = [];
    let fillersCollection = [];

    let specialCondition = "NONE";
    let signDetails = "Regular"
    let refitWeldQualValidationsNeeded = false;
    let comment = document.getElementById("Comment").value.toUpperCase()

    let oqeCounter = 1
    
    //Show textfield values entered?
    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (
        !hideFinalLayer(oqe, currentRouting, cpjSignatures, currentLayer, currentWeldCountValue, "") && !name.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) &&
        ((!isJointButtWeld && !hideOQEsList.includes(name)) || isJointButtWeld)
      ) {
        let value = "";
        //let fillersCollection = [];

        //This is a boolean radio button option.  It should yes or no.  If we get here check for empty and set value to No if so.
        if (oqe.displayType === "BOOLEAN") {

          value = document.querySelector(`input[name="${name}"]:checked`).value

          console.log("***** Signing RadioButton " + name + " Value =" + value);

          if (value) {
            console.log("Radio Button (BOOLEAN) value was set to " + value);
          } else {
            console.log("A valid yes/no was not set properly, default No");
            value = "NO";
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
          value = document.getElementById(oqe.oqe)
            ? document.getElementById(oqe.oqe).value
            : "";

          value && (value = value.toUpperCase())  //If value is valid then uppercase it
        }

        if (oqe.oqeRequired === "Y" && !hideOQEs(oqe, infoCPJDetails)  && disableBasedOnAdditionalReqs(oqe, null, null, disabledFields, parentOQEsWithJSON, parentOQEsValues) === false) {  //Pass Special Case Check needed to skip this error message when needed for special cases like FRAME_COMP_LVL_CLOCK
          if (value === "" || (value && value.trim().length === 0)) {
            //the required oqe value is empty. Create an error
            errorMessages.current.push(oqe.oqeDisplayname + " is a required field. It cannot be left blank.")
            setSuperuserStop(true)
          }

        }

        //Empty OQE Check for fillers if not butt weld
        if (name === "FILLERS_COLLECTION" && !isJointButtWeld && fillersCollection.length > 0 &&
          !(fillersCollection[0].FillerMic &&
            fillersCollection[0].FillerMatType &&
            fillersCollection[0].FillerMatSize)) {
          errorMessages.current.push("The first set of Filler MIC, Filler Material Type, and Filler Material Size are required fields. They must be filled out.")
        }
        else if (name === "FILLERS_COLLECTION" && !isJointButtWeld && fillersCollection.length === 0) {
          errorMessages.current.push("At least one set of Filler MIC, Filler Material Type, and Filler Material Size must be filled out. They cannot be left blank. Add a filler layer to enter this oqe.")
        }

        //If Special Condition (from OQE DB table) field is not empty and not equal to "NONE" we need to assign this to stateTransitionCondition if needed.
        // For this case we check that the user selected YES in radio option, if so then set condition.
        if (oqe.condition !== null && oqe.condition !== "NONE") {
          console.log(
            `Special Condition Found for this routing. Special Condition=${oqe.condition}`
          );
          console.log(value);
          if (value === "YES") {
            specialCondition = oqe.condition;
          }
        }

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        // BY DEFAULT THE FILLERS COLLECTION IS OF SIZE 1 WITH ALL BLANK VALUES, IF THE USER DOES NOT INPUT ANYTHING, WE DO NOT WANT TO PUT NULLS INTO THE DATABASE
        if (
          name === "FILLERS_COLLECTION" &&
          fillersCollection.length > 0
        ) {
          let filler;
          let errorShown = false
          for (filler of fillersCollection) {

            let fillerMatSize = filler.FillerMatSize
            let fillerMatType = filler.FillerMatType
            let fillerMic = filler.FillerMic

            if (fillerMatSize && fillerMatType && fillerMic) {
              // const fillerOqeRecord = {
              //   id: {
              //     counter: filler.Counter,
              //     signatureId: 0
              //   },
              //   fillerMatSize: filler.FillerMatSize,
              //   fillerMatType: filler.FillerMatType,
              //   fillerMic: filler.FillerMic
              // };

              // cpjSignFillerData.push(fillerOqeRecord);

              //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
              const fillerMICRecord = {
                id: {
                  signatureId: 0,
                  counter1: filler.Counter,
                  counter2: 1,
                  xrefSeq: xrefSequence,
                  xrefId: xref,
                },
                // collectionName: currentRouting,
                collectionName: "FILLERS_COLLECTION",
                displayName: `Filler MIC ${filler.Counter}`,
                name: "FILLER_MIC",
                value: filler.FillerMic
              };

              oqeCollections.push(fillerMICRecord);

              const fillerMatTypeRecord = {
                id: {
                  signatureId: 0,
                  counter1: filler.Counter,
                  counter2: 2,
                  xrefSeq: xrefSequence,
                  xrefId: xref,
                },
                collectionName: "FILLERS_COLLECTION",
                displayName: `Filler Material Type ${filler.Counter}`,
                name: "FILLER_MAT_TYPE",
                value: filler.FillerMatType
              };

              oqeCollections.push(fillerMatTypeRecord);

              const fillerMatSizeRecord = {
                id: {
                  signatureId: 0,
                  counter1: filler.Counter,
                  counter2: 3,
                  xrefSeq: xrefSequence,
                  xrefId: xref,
                },
                collectionName: "FILLERS_COLLECTION",
                displayName: `Filler Material Size ${filler.Counter}`,
                name: "FILLER_MAT_SIZE",
                value: filler.FillerMatSize
              };

              oqeCollections.push(fillerMatSizeRecord);

            }
            else {
              if (errorShown === false) {
                if (filler.Counter == 1 && isJointButtWeld) { //for cases where joint is not butt weld, size,type,and mic are required fields, we dont need to check on them again
                  let missingCount = checkForMissingFillerValues(filler)

                  if (missingCount > 0 && missingCount != 3) {//if it is the first layer and all 3 values are blank, it can pass as long as they arent required oqe (handled in earlier check)
                    errorMessages.current.push("For the first filler layer, Filler MIC, Filler Material Type, and Filler Material Size must all be filled out or all be left blank.")
                  }
                }
                else if (filler.Counter != 1) {
                  errorShown = true
                  errorMessages.current.push("For every filler layer added, Filler MIC, Filler Material Type, and Filler Material Size must be filled out. They cannot be left blank. Fill out each field or remove the filler layer.")
                }
              }
            }

          }
        } else if (oqe.displayType !== "ATTACHMENT") {

          //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
          const oqeRecord = {
            id: {
              signatureId: 0,
              counter1: oqeCounter,
              xrefSeq: xrefSequence,
              xrefId: xref,
            },
            collectionName: currentRouting,
            displayName: oqe.oqeDisplayname,
            name: name,
            value: value,
            oqeType: NORMAL_OQE
          };

          oqeCollections.push(oqeRecord);
          oqeCounter++
        }
      }
    });

    // If we are on WELD INT OR FINAL, we need to add the weld layer to the oqes
    if (currentRouting === P2_WELDINT_OR_FINAL) {
      const weldLayerOqeRecord = {
        id: {
          signatureId: 0,
          counter1: oqeCollections.length + 1,
          xrefSeq: xrefSequence,
          xrefId: xref,
        },
        collectionName: currentRouting,
        displayName: `Weld Layer ${currentLayer}`,
        name: "WELD_LAYER",
        value: currentLayer,
        oqeType: NORMAL_OQE
      };

      oqeCollections.push(weldLayerOqeRecord);


      let finalLayerValue = ""
      let oqe
      for (oqe of oqeCollections) {
        if (oqe.name === "FINAL_LAYER") {
          finalLayerValue = oqe.value;
        }
      }

      if (finalLayerValue) {
        if(finalLayerValue === "YES"){
          specialCondition = "FINAL_LAYER_YES";
        }
        else if (finalLayerValue === "NO"){
          specialCondition = "FINAL_LAYER_NO";
        }
      } 
      else {
        specialCondition = "FINAL_LAYER_NO";
      }
    }
    if (currentRouting === P2_FINAL_NDT) {
      if (oqesRequiringComment.length > 0 && comment.trim() === "") {
        // for now this error message is specific to NDT Procedure OTHER, since it is the only case for P2 where we have this
        errorMessages.current.push("A comment is required for NDT Procedure OTHER")
        setSuperuserStop(true)
      }
    }

    if (currentRouting === "REFIT") {


      let isRefit = "";
      let newMaterialMemb1 = "";
      let newMaterialMemb2 = "";
      let vtMember1 = "";
      let vtMember2 = "";

      let oqe

      for (oqe of oqeCollections) {
        if (oqe.name === "IS_THIS_REFIT") {
          isRefit = oqe.value;
        }
        else if (oqe.name === "NEW_MATERIAL_MEMBER1") {
          newMaterialMemb1 = oqe.value;
        }
        else if (oqe.name === "NEW_MATERIAL_MEMBER2") {
          newMaterialMemb2 = oqe.value;
        }
        else if (oqe.name === "5X_VT_PERF_MEMBER1") {
          vtMember1 = oqe.value;
        }
        else if (oqe.name === "5X_VT_PERF_MEMBER2") {
          vtMember2 = oqe.value;
        }
      }

      //const errors = JSON.parse(JSON.stringify(errorMessages))

      if (isRefit === "NO") {
        //Fitter Validation
        signDetails = "Regular"

        if (newMaterialMemb1 === "YES" || newMaterialMemb1 === "NO") {
          errorMessages.current.push("New material member 1 must be set to NA if the joint was not previously tacked or welded")
        }
        if (newMaterialMemb2 === "YES" || newMaterialMemb2 === "NO") {
          errorMessages.current.push("New material member 2 must be set to NA if the joint was not previously tacked or welded")
        }
        if (vtMember1 === "YES" || vtMember1 === "NO") {
          errorMessages.current.push("5XVT of member 1 must be set to NA if the joint was not previously tacked or welded")
        }
        if (vtMember2 === "YES" || vtMember2 === "NO") {
          errorMessages.current.push("5XVT of member 2 must be set to NA if the joint was not previously tacked or welded")
        }
      }
      else if (isRefit === "YES") {
        if (newMaterialMemb1 === "NO") {
          signDetails = "Refit Not New Material"
          refitWeldQualValidationsNeeded = true;
          if (vtMember1 === "NO" || vtMember1 === "NA") {
            //ERROR for having no 5xvt check with old material
            errorMessages.current.push("5XVT of member 1 must be performed before signing")
          }
        }
        if (newMaterialMemb2 === "NO") {
          signDetails = "Refit Not New Material"
          refitWeldQualValidationsNeeded = true;
          if (vtMember2 === "NO" || vtMember2 === "NA") {
            //ERROR for having no 5xvt check with old material
            errorMessages.current.push("5XVT of member 2 must be performed before signing")
          }
        }
        if (newMaterialMemb1 === "YES") {
          if (vtMember1 === "YES") {
            //ERROR for saying 5xvt check done with old material
            errorMessages.current.push("5XVT of member 1 must be set to NA if it is new material")
          }
          else if (vtMember1 === "NA") {
            //welderValidation
            signDetails = "Refit New Material"
          }
        }
        if (newMaterialMemb2 === "YES") {
          if (vtMember2 === "YES") {
            //ERROR for saying 5xvt check done with old material
            errorMessages.current.push("5XVT of member 2 must be set to NA if it is new material")
          }
          else if (vtMember2 === "NA") {
            //welderValidation
            signDetails = "Refit New Material"
          }
        }
        if (newMaterialMemb1 === "NA") {
          errorMessages.current.push("If the joint was previously tacked or welded you must answer if new material for member 1")
        }
        if (newMaterialMemb2 === "NA") {
          errorMessages.current.push("If the joint was previously tacked or welded you must answer if new material for member 2")
        }
      }
    }

    if (currentRouting === P2_BUDDYCHECK) {

      const currentBadge = userInfo.badge
      for (let i = 0; i < cpjSignatures.length; i++) {
        if (cpjSignatures[i].signature.routingType === P2_FIT) {
          const firstBadge = cpjSignatures[i].signature.badge
          if (currentBadge === firstBadge) {
            errorMessages.current.push("Buddy Check cannot be signed by the same person who signed for the FIT routing")
          }
          break
        }
      }
    }

    if (signatureType === "Partial" && comment.trim() === "") {
      errorMessages.current.push("A comment is required for partial signs")
      setSuperuserStop(true)
    }

    const allAdminUpdatePendingRecords = getAllPendingPrevs();
    const correctiveSign = pendingSign.length > 0 ? true : false;

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      drawingRev,
      currentLayer,
      comment,
      userInfo,
      isCPJSuperUser,
      [], //cpjSignOQEData,
      fillersCollection, //cpjSignFillerData, 11/28/22 changed this to fillersArray after switching of OQE to OQEs table
      allAdminUpdatePendingRecords,
      // [], //Regular Sign, pass in empty array of admin update prevs/kicks
      handleSubmit,
      openCloseSignDrawer,
      isJointButtWeld,
      weldProcedures,
      errorMessages,
      warningMessages,
      setSuperuserStop,
      openOverride,
      setOpenOverride,
      continueWithErrors,
      setContinueWithErrors,
      signDetails,
      cpjSignatures,
      dxcNextJob,
      dxcCPJStatus,
      foremanCode,
      leadTrade,
      workOrder,
      oqeCollections, //oqeCollections
      setOpenSignProgressIndicator,
      ebGatherAllData,
      infoCPJDetails,
      correctiveSign,
      attachmentOQEs,
      requiredValidations,
      overrides,
      oqesRequiringComment,
      setOqesRequiringComment
    );



    setJoint(joint);

    //On a FIT routing we ONLY do MIC check if the joint is butt weld.
    if ((currentRouting === "FIT" && isJointButtWeld) || currentRouting === "TACK" || currentRouting === "WELD ROOT" || currentRouting === P2_WELDINT_OR_FINAL) {
      //console.log(cpjSignFillerData)
      console.log(requiredValidations)

      // If we are on fit, than only one set of MIC #s and materials will exist, for
      // other routings, it will be a list
      //TEST CASE
      //MIC # GN160001-XX
      //material MDSGX or TESTSPECS
      if ((currentRouting === "FIT" && isJointButtWeld) || currentRouting === P2_WELDINT_OR_FINAL) {
        let oqe;
        let micNumber;
        let materialType;

        if (currentRouting === P2_WELDINT_OR_FINAL) {
          let welderCount

          for (oqe of oqeCollections) {
            if (oqe.name === "FILLER_MIC") {
              if (oqe.value.trim().length > 0) {
                micNumber = oqe.value;
                console.log("got mic # " + micNumber)
              }
            }
            else if (oqe.name === "FILLER_MATERIAL_TYPE") {
              if (oqe.value.trim().length > 0) {
                materialType = oqe.value;
                console.log("got material type " + materialType)
              }
            }
            else if(oqe.name === "WELDER_COUNT"){
              if (oqe.value.trim().length > 0) {
                welderCount = oqe.value;
                console.log("got welder count " + welderCount)
              }
            }
          }

          //validate welder count (used to be done on the backend but we have brought this logic to the front end)
          const number = Number(welderCount)
          if (number === 0) {
            errorMessages.current.push("Welder Count can not be 0.")
            setSuperuserStop(true)
          }
          //welderCount can only be an interger
          else if (!Number.isInteger(number)) {
            errorMessages.current.push("Welder Count must be an integer.")
            setSuperuserStop(true)
          }
          else if(!doesWelderCountMatch(cpjSignatures, currentLayer, welderCount)){
            //if count does not match up, add error
            errorMessages.current.push("The welder count entered does not match up to the other signatures for this layer.")
            setSuperuserStop(true)
          }
        }
        else if (currentRouting === "FIT") {
          for (oqe of oqeCollections) {
            if (oqe.name === "INSERT_MIC") {
              if (oqe.value.trim().length > 0) {
                micNumber = oqe.value;
                console.log("got mic # " + micNumber)
              }
            }
            else if (oqe.name === "INSERT_MATERIAL_TYPE") {
              if (oqe.value.trim().length > 0) {
                materialType = oqe.value;
                console.log("got material type " + materialType)
              }
            }
          }
        }

        if (micNumber && materialType) {
          micService(micNumber, materialType, joint, currentRouting, userInfo, oqeCollections);
        }
        else if (currentRouting === P2_WELDINT_OR_FINAL) {
          verifyWeldQuals(userInfo, oqeCollections, joint);
        } else if (currentRouting === "FIT") {
          console.log("Mic Number and/or material type left empty")
          joint.executeSign();
        }
      }
      else if (welderQualValidationRequired(requiredValidations)) { //if its TACK or WELD ROOT we need to do weld qual check
        console.log("FILLER DATA LENGTH: " + fillersCollection.length)
        // BY DEFAULT THE FILLERS COLLECTION IS OF SIZE 1 WITH ALL BLANK VALUES, IF THE USER DOES NOT INPUT ANYTHING, WE DO NOT WANT TO DO A MIC VALIDATION
        if (fillersCollection.length > 0 && (fillersCollection[0].FillerMic && fillersCollection[0].FillerMatType && fillersCollection[0].FillerMatSize)) {
          // loop through filler oqes
          let fillerData;
          let micNumber;
          let materialType;

          const micNumbers = []
          let micNumberMaterialMap = new Map();

          // Need to verify for each in the list
          for (fillerData of fillersCollection) {
            micNumber = fillerData.FillerMic;
            materialType = fillerData.FillerMatType;

            if(micNumber){
              micNumberMaterialMap.set(micNumber, materialType);
              micNumbers.push(micNumber);
            }
          }

          // Verify all mics, if they all pass, then move on to welder quals
          validateListOfMics(micNumbers, micNumberMaterialMap).then(() =>
            verifyWeldQuals(userInfo, oqeCollections, joint)
          )
            .catch(e => {
              console.log(e);
            });

        }
        else {
          verifyWeldQuals(userInfo, oqeCollections, joint);
        }
      }
      else {
        joint.executeSign();
      }
    }
    else if (weldQualsForAllSelectedTechniqueSheets(requiredValidations)) {
      verifyWeldQualsForTechSheets(userInfo, weldProcedures, joint, true)
    }
    else if (weldQualsForAllSelectableTechniqueSheets(requiredValidations)) {
      verifyWeldQualsForTechSheets(userInfo, weldProcedures, joint, false)
    }
    else if (selectableTechSheetQualifiedRootCorrected(requiredValidations)) {

      let moreWeldingRequired = "";
      let excavation = "";

      let oqe

      for (oqe of oqeCollections) {
        if (oqe.name === "WELDING_REQUIRED") {
          moreWeldingRequired = oqe.value;
        }
        else if (oqe.name === "5XVT_EXCAVATION") {
          excavation = oqe.value;
        }
      }

      if (moreWeldingRequired === "YES") {
        if (excavation === "YES") {
          verifyWeldQualsForTechSheets(userInfo, weldProcedures, joint, false)
        }
        else if (excavation === "NO") {
          errorMessages.current.push("If more welding is required, 5XVT Excavation must be performed")
          joint.executeSign();
        }
      }
      else if (moreWeldingRequired === "NO" && excavation === "YES") {
        errorMessages.current.push("5XVT Excavation can only be selected as 'Yes' if more welding is required")
        joint.executeSign();
      }
      else {//both oqes are set to "NO" in this case
        joint.executeSign();
      }
    }
    else if (selectedTechSheetQualifiedRefit(requiredValidations)) {

      if (refitWeldQualValidationsNeeded === true) {
        verifyWeldQualsForTechSheets(userInfo, weldProcedures, joint, false)
      }
      else {
        joint.executeSign();
      }
    }
    else {
      joint.executeSign();
    }
  };

  const checkForMissingFillerValues = (filler) => {

    let missingCount = 0

    if (!filler.FillerMatSize) {
      missingCount++
    }
    if (!filler.FillerMatType) {
      missingCount++
    }
    if (!filler.FillerMic) {
      missingCount++
    }

    return missingCount
  }

  const validateListOfMics = (micNumbers, micNumberMaterialMap) => {
    //const warnings = JSON.parse(JSON.stringify(warningMessages))

    //Array of promises is an array, where each element is of type Promise. It is not itself a promise.
    const fetchAndCheckMic = micNumber =>
      axios
        .get(EBDT_BASE + "/rest/cpj/md/" + micNumber, CREDS_ERS)
        .then(response =>
          checkForError(response, micNumber, micNumberMaterialMap)
        ).catch(e => {
          // NOTIFY THAT AN ERROR OCCURRED
          notify(
            "An error occured while attempting to verify the MIC number: " +
            micNumber +
            " in MQS",
            ERROR
          );
          setDisableButton(false)
          console.log(e);
        });

    const arrayOfPromises = micNumbers.map(micNumber =>
      fetchAndCheckMic(micNumber)
    );

    //setWarningMessages(warnings)

    //Promise.all takes an array of promises as input, and then returns a single Promise as output.
    //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
    return Promise.all(arrayOfPromises)
      .then(() => {
        //If all MICS existed in MQS and all materials matched, then we want to return this as a resolved promise,
        //So that the next chunk of code will move on to the welder qualification
        return Promise.resolve();
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
      });
  };

  const checkForError = (response, micNumber, micNumberMaterialMap) => {

    //console.log(response.data.status.status);
    if (response.data.status.status === "Success") {
      // Get the material for the mic number
      const materialType = micNumberMaterialMap.get(micNumber);

      const materialDesign = response.data.materialnamedata.materialdesign;
      //console.log("GOT MAT DESIGN FROM RESPONSE " + materialDesign);
      const specification = response.data.materialnamedata.specification;
      //console.log("GOT SPECIFICATION FROM RESPONSE " + specification);
      const remarks = response.data.materialnamedata.remarks;

      if (
        materialType &&
        (specification.includes(materialType.trim()) ||
          materialDesign.includes(materialType.trim()) ||
          remarks.includes(materialType.trim()))
      ) {
        return Promise.resolve();
      } else {
        warningMessages.current.push(
          "The material " +
          materialType +
          " for the MIC Number: " +
          micNumber +
          " does not match the material in MQS",
        );
        return Promise.resolve();
      }
    } else if (response.data.status.status === "Failed") {
      warningMessages.current.push("The MIC Number: " + micNumber + " does not exist in MQS");
      return Promise.resolve();
    }
  };

  function weldQualPayloadEntry(weldqualinputlist, userInfo, weldProc) {
    let welderBadge;
    let welderTechSheet;
    let techSheetRev;

    welderBadge = userInfo.badge;

    welderTechSheet = weldProc.wp_tech_sht
    techSheetRev = weldProc.wp_revision

    if (welderTechSheet) {
      welderTechSheet = welderTechSheet.trim()
    }

    if (techSheetRev) {
      techSheetRev = techSheetRev.trim()
    }

    weldqualinputlist.push(
      {
        welderbadge: welderBadge,
        weldtechniquesheet: welderTechSheet,
        weldrevision: techSheetRev,
        ship: hull,
        joint: jointNumber
      })
  }

  function assembleWeldQualPayload(userInfo, weldProcs, selectedOnly) {
    let weldqualinputlist = []

    for (let i = 0; i < weldProcs.length; i++) {
      if (selectedOnly) {
        const selected = weldProcs[i].wp_selected
        if (selected === "S" || selected === "M") {
          weldQualPayloadEntry(weldqualinputlist, userInfo, weldProcs[i])
        }
      }
      else {
        weldQualPayloadEntry(weldqualinputlist, userInfo, weldProcs[i])
      }
    }
    const bodyPayLoadWelder = {
      weldqualinputlist: weldqualinputlist
    };

    return bodyPayLoadWelder
  }

  const verifyWeldQualsForTechSheets = (userInfo, weldProcs, joint, selectedOnly) => {

    console.log("WELD PROCS")
    console.log(weldProcs)

    const weldProcsArray = weldProcs.filter(weldProc => checkForNoProc(weldProc))

    console.log("WELD PROCS ARRAY")
    console.log(weldProcsArray)

    if (weldProcsArray.length > 0) {
      const bodyPayLoadWelder = assembleWeldQualPayload(userInfo, weldProcsArray, selectedOnly)
      // 
      if(selectedOnly){
        welderQualWebService(bodyPayLoadWelder, joint, "SELECTED")
      }
      else if(!selectedOnly){
        welderQualWebService(bodyPayLoadWelder, joint, "SELECTABLE")
      }
      /*const isQualifiedArray = weldProcsArray.map(weldProc => checkTechSheetWelderQual(userInfo, weldProc));
      
      Promise.all(isQualifiedArray).then(
        isQualifiedArray => checkWeldQualArray(isQualifiedArray).then(
          () => joint.executeSign()
          )
          )*/

    }
    else {
      errorMessages.current.push("There are no valid weld procedures, please manually add a weld procedure to continue.")
      joint.executeSign()
    }
  }

  const checkForNoProc = (weldProc) => {
    let welderTechSheet

    if (weldProc.wp_tech_sht) {
      welderTechSheet = weldProc.wp_tech_sht.trim()

      if (welderTechSheet != "NO PROC") {
        return true
      }
      else {
        return false
      }
    }

    return false
  }

  const checkWeldQualArray = (isQualifiedArray) => {
    let isQualified = false;

    for (let i = 0; i < isQualifiedArray.length; i++) {
      if (isQualifiedArray[i] === true) {
        isQualified = true;
        return Promise.resolve()
      }
    }

    if (!isQualified) {
      errorMessages.current.push("This welder is not qualified for any of the technique sheets from the given weld procedures.")
    }

    return Promise.resolve()
  }

  const verifyWeldQuals = (userInfo, oqeCollections, joint) => {
    let welderBadge;
    let welderTechSheet;
    let techSheetRev;

    //const errors = JSON.parse(JSON.stringify(errorMessages))

    //HARDCODED FOR TESTING PURPOSES
    welderBadge = userInfo.badge;
    let hullTest = "071";
    let jointNumberTest = "VNP2-2BMR9";

    console.log("Welder badge is " + welderBadge);

    let oqe;

    for (oqe of oqeCollections) {
      if (oqe.name === "TECH_SHEET") {
        welderTechSheet = oqe.value;
        console.log("Got Tech Sheet " + welderTechSheet);
      } else if (oqe.name === "TECH_SHEET_REV") {
        techSheetRev = oqe.value;
        console.log("Got Tech Sheet Rev " + techSheetRev);
      }
    }

    const bodyPayLoadWelder = {
      weldqualinputlist: [
        {
          welderbadge: welderBadge,
          weldtechniquesheet: welderTechSheet,
          weldrevision: techSheetRev,
          ship: hull,
          joint: jointNumber
        }
      ]
    };

    // passing in oqe string so that we can have better error message reporting in the welderQualWebService, need to differentiate between when this is an oqe entry vs selectable/selected weld tech sheets
    welderQualWebService(bodyPayLoadWelder, joint, "OQE");

    //setErrorMessages(errors)
  };

  const micService = (
    micNumber,
    materialType,
    joint,
    currentRouting,
    userInfo,
    oqeCollections
  ) => {
    const axios = require("axios");



    const url = EBDT_BASE + "/rest/cpj/md/" + micNumber;

    return axios
      .get(url, CREDS_ERS)
      .then(res => {
        if (res.data.status.status === "Success") {
          //check material type matches and that mic # exists
          //if fit also executeSign and close sign drawer, if any other routing proceed to weld qual check
          const materialDesign = res.data.materialnamedata.materialdesign;
          //console.log("GOT MAT DESIGN FROM RESPONSE " + materialDesign);
          const specification = res.data.materialnamedata.specification;
          //console.log("GOT SPECIFICATION FROM RESPONSE " + specification);
          const remarks = res.data.materialnamedata.remarks;

          if (
            materialType &&
            currentRouting === P2_WELDINT_OR_FINAL &&
            (specification.includes(materialType.trim()) ||
              materialDesign.includes(materialType.trim()) ||
              remarks.includes(materialType.trim()))
          ) {
            verifyWeldQuals(userInfo, oqeCollections, joint);
          }
          else if (
            materialType &&
            currentRouting === "FIT" &&
            (materialType.trim() === specification ||
              materialType.trim() === materialDesign ||
              materialType.trim() === remarks)) {
            joint.executeSign();
          }
          else {
            // ADD WARNING MESSAGE THAT MATERIAL DOES NOT MATCH
            warningMessages.current.push(
              "The material " +
              materialType +
              " for the MIC Number: " +
              micNumber +
              " does not match the material in MQS"
            );
            if (currentRouting === "FIT") {
              joint.executeSign();
            } else if (currentRouting === P2_WELDINT_OR_FINAL) {
              verifyWeldQuals(userInfo, oqeCollections, joint);
            }
          }
        } else if (res.data.status.status === "Failed") {
          // ADD WARNING MESSAGE THAT MIC NUMBER DOES NOT EXIST
          warningMessages.current.push(
            "The MIC Number: " + micNumber + " does not exist in MQS"
          );
          if (currentRouting === "FIT") {
            joint.executeSign();
          } else if (currentRouting === P2_WELDINT_OR_FINAL) {
            verifyWeldQuals(userInfo, oqeCollections, joint);
          }
        }
      })
      .catch(e => {
        // NOTIFY THAT AN ERROR OCCURRED
        notify(
          "An error occured while attempting to verify the MIC number: " +
          micNumber +
          " in MQS",
          ERROR
        );
        setDisableButton(false)
        console.log(e);
      });
  };

  /*const checkTechSheetWelderQual = (userInfo, weldProc) => {
    let welderBadge;
    let welderTechSheet;
    let techSheetRev;
  
    welderBadge = userInfo.badge;
  
    welderTechSheet = weldProc.wp_tech_sht
    techSheetRev = weldProc.wp_revision
  
    if (welderTechSheet) {
      welderTechSheet = welderTechSheet.trim()
    }
  
    if (techSheetRev) {
      techSheetRev = techSheetRev.trim()
    }
  
    const bodyPayLoadWelder = {
      weldqualinputlist: [
        {
          welderbadge: welderBadge,
          weldtechniquesheet: welderTechSheet,
          weldrevision: techSheetRev,
          ship: hull,
          joint: jointNumber
        }
      ]
    };
  
    const axios = require("axios");
  
    const url = EBDT_BASE + "/rest/cpj/weldqual";
  
    return axios
      .post(url, bodyPayLoadWelder, CREDS_ERS)
      .then(res => {
        if (res.data.status.status === "Success") {
  
          if (res.data.weldqualoutputlist[0].isqualified == true) {
            return Promise.resolve(true)
          }
          else if (res.data.weldqualoutputlist[0].isqualified == false) {
            return Promise.resolve(false)
          }
        }
        else if (res.data.status.status === "Failed") {
          return Promise.resolve(false)
        }
      })
      .catch(e => {
        notify(error.toString(), ERROR);
        console.log(e);
        return Promise.resolve(false)
      });
  }*/

  const welderQualWebService = (payload, joint, validationType) => {
    const axios = require("axios");

    const url = EBDT_BASE + "/rest/cpj/weldqual";

    return axios
      .post(url, payload, CREDS_ERS)
      .then(res => {
        if (res.data.status.status === "Success") {
          console.log("weld qual service came back successfully")
          let anyQualified = false
          // 
          if(res.data.weldqualoutputlist){
            for (let i = 0; i < res.data.weldqualoutputlist.length; i++) {
              const qualified = res.data.weldqualoutputlist[i].isqualified;
              if (qualified === true) {
                console.log("welder was qualified")
                joint.executeSign();
                anyQualified = true
                break
              }
            }
          }

          if (anyQualified === false) {

            if(validationType === "OQE"){
              errorMessages.current.push(
                "The welder signing for this xref is not qualified for the recorded technique sheet"
              );
            }
            else if(validationType === "SELECTED"){
              errorMessages.current.push(
                "The welder signing is not qualified for any of the selected technique sheets on this xref"
              );
            }
            else if(validationType === "SELECTABLE"){
              errorMessages.current.push(
                "The welder signing is not qualified for the any of the technique sheets on this xref"
              );
            }

            postKafkaEvent(xref, xrefSequence, currentRouting, userInfo, infoCPJDetails, foremanCode, processType);
            joint.executeSign();
          }
        } else if (res.data.status.status === "Failed") {
          errorMessages.current.push(res.data.status.description);
          joint.executeSign();
        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  };



  const executeKickSign = condition => {
    const oqeCollections = [];
    //const cpjSignFillerData = [];
    let specialCondition = condition ? condition : "NONE";
    let signDetails = "Regular"

    let oqeCounter = 1

    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name.startsWith("KICKREASON")) {
        let value = "";
        //let fillersCollection = [];

        //This is a boolean radio button option.  It should yes or no.  If we get here check for empty and set value to No if so.
        if (oqe.displayType === "BOOLEAN") {
          value = document.querySelector(`input[name="${name}"]:checked`).value

          console.log("***** Signing RadioButton " + name + " Value =" + value);

          if (value) {
            console.log("Radio Button (BOOLEAN) value was set to " + value);
          } else {
            console.log("A valid yes/no was not set properly, default No");
            value = "NO";
          }
        } else {
          value = document.getElementById(oqe.oqe)
            ? document.getElementById(oqe.oqe).value
            : "";
        }

        value ? value : (value = " "); //Value cannot be null when inserted into the table.
        console.log(`Signing ${name}=${value}`);

        if (oqe.oqeRequired === "Y") {
          if (value === "" || value.trim().length === 0) {
            //the required oqe value is empty. Create an error
            errorMessages.current.push(oqe.oqeDisplayname + " is a required field. It cannot be left blank.")
            setSuperuserStop(true)
          }
        }

        //If Special Condition (from OQE DB table) field is not empty and not equal to "NONE" we need to assign this to stateTransitionCondition if needed.
        // For this case we check that the user selected YES in radio option, if so then set condition.
        if (oqe.condition !== null && oqe.condition !== "NONE") {
          console.log(
            `Special Condition Found for this routing. Special Condition=${oqe.condition}`
          );
          console.log(value);
          if (value === "YES") {
            specialCondition = oqe.condition;
          }
        }

        //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
        const oqeRecord = {
          id: {
            signatureId: 0,
            counter1: oqeCounter,
            xrefSeq: xrefSequence,
            xrefId: xref,
          },
          collectionName: currentRouting,
          displayName: oqe.oqeDisplayname,
          name: name,
          value: value,
          oqeType: NORMAL_OQE
        };

        oqeCollections.push(oqeRecord)
        oqeCounter++;
      }
    });

    // If we are on WELD INT OR FINAL for P2, we need to add the weld layer to the oqes for a regular Kick
    if (currentRouting === P2_WELDINT_OR_FINAL) {

      //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
      const weldLayerOqeRecord = {
        id: {
          signatureId: 0,
          counter1: oqeCollections.length + 1,
          xrefSeq: xrefSequence,
          xrefId: xref,
        },
        collectionName: currentRouting,
        displayName: "WELD_LAYER",
        name: "WELD_LAYER",
        value: currentLayer,
        oqeType: NORMAL_OQE
      };

      oqeCollections.push(weldLayerOqeRecord);
    }

    //If on ROOT NDT and one of selected kick reasons is under welded (20,21)  We need to force special condition state transition to WELD ROOT
    //This needs to be done here and not in same area as KICK_TO_GRADE_A because we need the cpjSignOQEData map to know what are the selected KICK Reasons. 
    if (currentRouting === P2_ROOT_NDT && checkForUnderWeldedKickReasons(oqeCollections)) {
      specialCondition = KICK_TO_WELD_ROOT;
    }

    console.log(
      `About to Kick Sign: ${oqeCollections.length}  ${oqeCollections}`
    );

    let comment = document.getElementById("KICK_OTHER_COMMENT") ? document.getElementById("KICK_OTHER_COMMENT").value.toUpperCase() : document.getElementById("Comment").value.toUpperCase();

    //Check if the user left the comments field blank generate error message if true
    emptyCommentOnOtherKickReason(comment) && errorMessages.current.push("Other Kick Reason (Code 06) requires that you type in a reason in the comments.") && setSuperuserStop(true)

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      signatureType,
      currentRouting,
      processType,
      specialCondition,
      hull,
      jointNumber,
      drawingRev,
      currentLayer,
      comment,
      userInfo,
      isCPJSuperUser,
      [], //cpjSignOQEData,
      [], //cpjSignFillerData,
      [], //Regular Sign, pass in empty array of admin update prevs/kicks
      handleSubmit,
      openCloseSignDrawer,
      isJointButtWeld,
      weldProcedures,
      errorMessages,
      warningMessages,
      setSuperuserStop,
      openOverride,
      setOpenOverride,
      continueWithErrors,
      setContinueWithErrors,
      signDetails,
      cpjSignatures,
      dxcNextJob,
      dxcCPJStatus,
      foremanCode,
      leadTrade,
      workOrder,
      oqeCollections, //oqeCollections
      setOpenSignProgressIndicator,
      ebGatherAllData,
      infoCPJDetails,
      false, //passing in false for corrective sign,
      attachmentOQEs,
      requiredValidations,
      overrides,
      oqesRequiringComment,
      setOqesRequiringComment
    );


    joint.executeSign();
  };

  const checkForLayerRouting = () => {
    if (currentRouting === P2_WELDINT_OR_FINAL) {
      return (
        <Typography variant="body1" className={classes.signHeader}>
          {"CURRENT WELD LAYER: " + currentLayer}
        </Typography>
      );
    }
  };

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        <Toolbar>
          <Button className={classes.signButton} onClick={executeSign} disabled={disableButton}>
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

        {getSignDrawerTitle()}

        {checkForLayerRouting()}
        {(isTrainingOutOfDate && signatureType === "SAT") ?
          <div>
            {showOutOfDateMessage()}
          </div>
          :
          (
            <div>
              {getOQESignForm(infoCPJDetails)}
            </div>
          )
        }

      </Container>

      {openValidatingIndicator && (
        <ValidatingIndicator
          userInfo={userInfo}
          openValidatingIndicator={openValidatingIndicator}
          loadingMessage={"Please Wait .... Validating OQEs"}
        />
      )}

      {openOverride && (<WarningOverride
        errorMessages={errorMessages}
        warningMessages={warningMessages}
        isSuperuser={isCPJSuperUser}
        superuserStop={superuserStop}
        setSuperuserStop={setSuperuserStop}
        openOverride={openOverride}
        setOpenOverride={setOpenOverride}
        setContinueWithErrors={setContinueWithErrors}
        joint={joint} setDisableButton={setDisableButton}
        processType={processType}
        setOpenValidatingIndicator={setOpenValidatingIndicator}
      />)}

      {openSignProgressIndicator && (<SignProgressIndicator
        processType={processType}
        userInfo={userInfo}
        openSignProgressIndicator={openSignProgressIndicator}
        setOpenSignProgressIndicator={setOpenSignProgressIndicator}
      />)}
    </div>
  );
}
