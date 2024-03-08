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
  P1_RT_KICK_CORRECTED,
  P1_WELD_ENG_REQ_OQE,
  P1_TACK,
  P1_WELDROOT,
  P1_IS_CONSUMABLE_INSERT_COMPATIBLE,
  P1_BUDDYCHECK,
  P1_FIT,
  P1_GRADE_A,
  P1_ROOT_NDT,
  P1_WELDINT_OR_FINAL,
  P1_RECORDS_REVIEW,
  NORMAL_OQE,
  BUDDY_CHECK_REQUIRED,
  CHILD_OQE,
} from '../../../Constants';
import notify, { ERROR } from "../../alerts/notifier";
import SignProgressIndicator from "../../alerts/SignProgressIndicator";
import ValidatingIndicator from "../../alerts/ValidatingIndicator";
import WarningOverride from "../../alerts/WarningOverride";
import AttachmentsSignDrawer from "../../attachments/AttachmentsSignDrawer";
import CustomButton from "../../customShared/CustomButton";
import { checkForUnderWeldedKickReasons, hideOQEs, validKickOQE, validSignOQE, validKickDisplayType2 } from "../../helpers/cpjOQEValidator";
import { postKafkaEvent } from "../../helpers/cpjServices";
import SignatureRadioButtons from "../SignatureRadioButtons";
import SignBooleanSingleEntryHideShow from "../SignBooleanSingleEntryHideShow";
import SignCPJJoint from "../SignCPJJoint";
import SignDropDownInput from "../SignDropDownInput";
import SignTextField from "../SignTextField";
import SignNumberField from "../SignNumberField";
import SignFillers from "../SignFillers";
import {
  welderQualValidationRequired,
  weldQualsForAllSelectedTechniqueSheets,
  weldQualsForAllSelectableTechniqueSheets,
  selectableTechSheetQualifiedRootCorrected,
  selectedTechSheetQualifiedRefit,
  exceptionBasedOnOQE,
} from "../../validation/WeldProcedureChecks";
import { hideBuddyCheckOQE } from "../specialConditions/BuddyCheck";
import { emptyCommentOnOtherKickReason, checkKickReason } from "../specialConditions/KickChecks";
import { getOQEsWithAdditionalReqs, disableBasedOnAdditionalReqs, checkForCorrectiveSignAdditionalReqs, checkForDefault} from "../additionalRequirements/oqeAdditionalRequirements";
import { checkForWeldEngOverride, checkForMicPart1Override, checkForMicPart2Override } from "../../overridesManagement/OverrideChecker";
import { hideFinalLayer, doesWelderCountMatch } from "../../helpers/WeldLayerLogic";
import { hideBasedOnMatLevel, hideBasedOnFinalDispAndOqes, getFinalDispKickedRtViewer } from '../../helpers/cpjUtils';
import { isOQEDisabled } from "../sharedUtils/CheckOQEDisabled";
import { buildCommentRequiredMessage } from "../sharedUtils/BuildCommentRequiredMessage";
import FillersMICDropDown from "../../customShared/FillersMICDropDown";
import { determineFinalVTTransition, determineRtViewerTransition, determineRtKickCorrectedTransition, enablePtOqe  } from "../../helpers/P1StateTransitionLogic";
import CollectionsContent, {oqeIsChildOfCollection, getNumberOfMembers, getCollectionType, getPrefillOQEValue} from "./CollectionsContent";
import { validateFinalDisposition } from "./validation/RTStationChecks";
import { validateRTDegrees } from "./validation/RTDegreesCheck";
import { validateShotQualitySAT } from "./validation/RTViewerChecks";
import { validatePreHeatAndInterpassTemps, checkIfTempOqeRequired } from './validation/PreHeatTemperatureCheck';
import { validateExcavationDepth } from './validation/RTExcavationDepthCheck';
import validateNumber from '../polySignValidations/ValidateNumber';
import ConfirmSignPopUp from '../../alerts/ConfirmSignPopUp';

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

export default function SignatureContentP1({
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
  requiredValidations,
  specialConditions,
  overrides,
  heatNumbers,
  allSeqSignatures,
  isTrainingOutOfDate,
  setOpenValidationReport
}) {
  const classes = useStyles();

  const PARTIAL = "Partial";

  const correctiveSign = pendingSign.length > 0 ? true : false;
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState();
  const [booleanSingleEntry, setBooleanSingleEntry] = React.useState([]);

  const signRadioChoices = (currentRouting === P1_RECORDS_REVIEW) ? ["SAT", PARTIAL, "Kick", "Audit"] : ["SAT", PARTIAL, "Kick"]
  const [signatureType, setSignatureType] = React.useState("SAT");

  const [fillersArray, setFillersArray] = React.useState([
    { FillerMic: "", FillerMatType: "", FillerMatSize: "", FillerRmrNum: "", FillerNotRecordedMQS: "NO", Counter: 1 }
  ]);

  const [openConfirmSign, setOpenConfirmSign] = React.useState(false)
  const [superuserStop, setSuperuserStop] = React.useState(false)
  const [openFinalLayer, setOpenFinalLayer] = React.useState(false);
  const errorMessages = React.useRef([])
  const warningMessages = React.useRef([])
  const [openOverride, setOpenOverride] = React.useState(false)
  const [openSignProgressIndicator, setOpenSignProgressIndicator] = React.useState(false)
  const [openValidatingIndicator, setOpenValidatingIndicator] = React.useState(false)
  const [continueWithErrors, setContinueWithErrors] = React.useState(false)
  const [disableButton, setDisableButton] = React.useState((isTrainingOutOfDate && signatureType === "SAT") ? true : false)
  const [joint, setJoint] = React.useState()
  const [attachmentOQEs, setAttachmentOQEs] = React.useState([])

  const [hideOQEsList, setHideOQEsList] = React.useState(
    isJointButtWeld
      ? []
      : ["INSERT_MIC", "INSERT_MATERIAL_TYPE", "INSERT_SIZE", "RMR_NUM", "NOT_RECORDED_MQS", "CONS_INS_COMPATIBLE"]
  );  //If this is not a butt weld then we need to hide or filter out these oqes for P2, if it is WB we need to show them
  // since we moved MIC, TYPE, and SIZE to consumable insert for P1, potentially the only value we need to hide here is CONS_INS_COMPATIBLE that shows up on TACK

  //State used just for regular CPJ kick scenarios where the user chooses code 06 - Other.  A comment is then required.
  const [checkForKickReasonOther, setCheckForKickReasonOther] = React.useState();
  const [oqesRequiringComment, setOqesRequiringComment] = React.useState([]);

  const parentOQEsWithJSON = React.useRef(new Map());
  const [parentOQEsValues, setParentOQEsValues] = React.useState(new Map());
  const [defaultValues, setDefaultValues] = React.useState(new Map());
  const [parentOQEsDefaults, setParentOQEsDefaults] = React.useState(new Map());
  const disabledFields = React.useRef([]);
  const [currentWeldCountValue, setCurrentWeldCountValue] = React.useState("")
  
  const [disablePtCondition, setDisablePtCondition] = React.useState(enablePtOqe(cpjSignatures, specialConditions) ? false : true) // used to determine whether or not we enable disable ACCESSIBLE_FOR_PT on final layer vt
  //const [disableRtRepairCondition, setDisableRtRepairCondition] = React.useState(true) // used to determine whether or not we enable disable RT_REPAIR_20_MIN on final layer vt
  //const [transitionForFinalLayerVT, setTransitionForFinalLayerVT] = React.useState("")
  const [rtKickCorrectedOqeValues, setRtKickCorrectedOqeValues] = React.useState(new Map([["BLEND_REQUIRED", "NO"], ["BASE_MAT_INDICATION_NOT_FOUND", "NO"]]));

  //4/30/23 Added per new reqs for P1 RT ViEWER activation of RT Station Collections based on RT Shot Qual answer.  Defaults to NO.
  const [disableCollections, setDisableCollections] = React.useState(true);

  const groupOQECollections = React.useRef([]); //Represents the number of collections that needs populating.  default to 0.
  // const collectionsGenerated = React.useRef(0); //Represents the number of collections that needs populating.  default to 0.

    //  CGOLDM-1872  - added to support keeping track of user oqe events on collection items.  e.g VIS_UNBD_1 vs VIS_UNBD_2.  Since the oqe ids in the tables are not generic (VIS_UNBD) we need 
  //  to keep track of what parent collection record was last changed in order to update the correct child collection records.  
  const lastEventTriggered = React.useRef({ "collectionCount": null, "eventObject": null });

  // UAT-2320 - Added to address an issue with useEffect in child components resetting defaultValues on children when parent OQE was not changed.
  const lastOQETriggered = React.useRef();

  const hiddenOQEIndex = React.useRef(100);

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

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
    getAllPendingPrevs();
  }, []);

  React.useEffect(() => {
    //CGOLDM-2063 - Moved to here and has to be called here vs in execute Kick Sign function in order to check on each time the user makes a kick reason selection.  Or changes their minds.
    checkForKickReasonOther && checkKickReason(checkForKickReasonOther, currentRouting, signatureType)
  }, [checkForKickReasonOther]); //Only rerun check if Kick Reason changes

  React.useEffect(() => {
    let i
    if (cpjRequiredOQEs) {
      for (i of cpjRequiredOQEs) {
        if (disabledFields.current.includes(i.oqe)) {
          checkForDefault(i, true,  defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues)
        }
        else {
          checkForDefault(i, false,  defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues)
        }
      }
    }

  }, [parentOQEsValues]);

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

  //UAT-2495 Disable Partial Sign Radio Option for all P1 NN except for RECORDS REVIEW routing. Also disable for AUE Kick and Partial
  const disableRadioButton = (radioButton, currentRouting) =>{

    let disableRB = false;

    if((radioButton === PARTIAL && currentRouting !== P1_RECORDS_REVIEW) || ((radioButton === "Kick" ||  radioButton === PARTIAL) && correctiveSign)){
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
                  disabled={currentRouting&&disableRadioButton(radioButton, currentRouting)}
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

  const verifyValidOQE = (signatureType, oqe) => {
    let valid = false;
    if (signatureType === "Kick" ) {
      if(validKickOQE(oqe) && !oqeIsChildOfCollection(oqe)){
        valid = true;
      }
    }
    else { //Regular Sign or Partial do not show any Kick OQEs
      if (
        !oqeIsChildOfCollection(oqe) &&
        validSignOQE(oqe) &&
        !hideBasedOnFinalDispAndOqes(oqe, currentRouting, cpjSignatures, rtKickCorrectedOqeValues) &&
        !hideBasedOnMatLevel(oqe, currentRouting, infoCPJDetails.matlLevel1, infoCPJDetails.matlLevel2) &&
        !hideFinalLayer(oqe, currentRouting, cpjSignatures, currentLayer, currentWeldCountValue, infoCPJDetails.intermediate) &&
        !hideBuddyCheckOQE(oqe, cpjSignatures) &&
        (!hideOQEs(oqe, infoCPJDetails)) &&
        ((!isJointButtWeld && !hideOQEsList.includes(oqe.oqe)) || isJointButtWeld)) {
        valid = true;
      }
    }

    return valid;
  }

  const getOQESignForm = (infoCPJDetails) => {

    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            {getCommentField(signatureType)}
            {cpjRequiredOQEs.map((oqe, index) =>
              (verifyValidOQE(signatureType, oqe)) && (
                <Grid key={index} item xs={12}>
                  {oqeFieldMap(oqe, index)}
                </Grid>
              )
            )}
            <CollectionsContent
              signatureType={signatureType}
              cpjRequiredOQEs={cpjRequiredOQEs}
              groupOQECollections={groupOQECollections}
              oqeFieldMap={oqeFieldMap}
              numberOfMembers={getNumberOfMembers(cpjSignatures, currentRouting)}
              collectionType={getCollectionType(currentRouting)}
              disableCollections={disableCollections} />
          </Grid>
        </Grid>
      </>
    );
  };

  const getChildsParent = (additionalRequirements) => {

    let collectionParent = [];

    if (additionalRequirements) {
      let json = JSON.parse(additionalRequirements)
      json.collectionParent && (collectionParent = json.collectionParent)
    }
    return collectionParent;
  }

  const createCollectionParentRecords = (oqeCollections) => {

    const collectionData = groupOQECollections.current;
    const oqeMembers = JSON.stringify(collectionData.oqeMembers);
    const collectionName = collectionData.name;
    const parentDisplayType2 = collectionData.displayType2

    //Allow for Signs and Partials but must need to check for validity on Kicks base on parent COLLECTION displayType2 value.  e.g.  RT KICK CORRECTED
    if ((signatureType === "Kick" && validKickDisplayType2(parentDisplayType2)) || (signatureType === "SAT" || signatureType === PARTIAL)) {

      collectionData.members && collectionData.members.map((member, memberIndex) => {
        const collectionCount = memberIndex + 1;

        const memberName = member.joint ? member.joint : member;

        console.log(groupOQECollections);
        //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
        const oqeCollectionRecord = {
          id: {
            signatureId: 0,
            counter2: collectionCount,
            xrefSeq: xrefSequence,
            xrefId: xref,
          },
          // collectionName: member+"-"+collectionName,
          collectionName: collectionName,
          displayName: memberName,
          name: "ID " + collectionCount,
          value: memberName,
          oqeType: collectionName
        };

        oqeCollections.push(oqeCollectionRecord)

      })
    }
  }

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

    if (signatureType === PARTIAL || signatureType === "Audit") {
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
          label={buildCommentRequiredMessage(cpjRequiredOQEs, oqesRequiringComment)}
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
        if (currentRouting === P1_ROOT_NDT) {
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

  
  const getKickComment = () => {

    return (
      <TextField
        key={"KICK_COMMENT"}
        multiline
        rows={2}
        inputProps={{ style: { textTransform: "uppercase" }, maxLength: 255 }}
        margin="dense"
        id={"KICK_COMMENT"}
        label={"Kick Reason Comment."}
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
      const prevRmrNum = singleFillerCollection.filter(oqe => oqe.name === "FILLER_RMR_NUM");
      const prevFillerNotRecordedMQS = singleFillerCollection.filter(oqe => oqe.name === "FILLER_NOT_RECORDED_MQS");

      let rmrString = ""
      //rmr is the only value here that is completely optional and could be null, if that is the case we want to set it to blank
      if(prevRmrNum){
        if(prevRmrNum[0] && prevRmrNum[0].value){
          rmrString = prevRmrNum[0].value
        }
      }

      previousFillersArray.push({ FillerMic: prevMIC[0] && prevMIC[0].value, FillerMatType: prevMaterialType[0] && prevMaterialType[0].value, FillerMatSize: prevMatSize[0] && prevMatSize[0].value, FillerRmrNum: rmrString, FillerNotRecordedMQS: prevFillerNotRecordedMQS[0] && prevFillerNotRecordedMQS[0].value, Counter: collection })
    })

    return previousFillersArray;
  };

  const oqeFieldMap = (oqeRecord, index, collectionCount) => {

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
      },

      //commented out 3/7/23
      // //Check for rt kick corrected station name
      // () => {
      //   return (oqeRecord.oqe === "STATION_NAME" && currentRouting === "RT KICK REWORK");
      // },

      //Check for compatible consumable insert for butt welds
      () => {
        const isRightRouting = (currentRouting === P1_TACK || currentRouting === P1_WELDROOT);
        const isRightOQE = (oqeRecord.oqe === P1_IS_CONSUMABLE_INSERT_COMPATIBLE);
        const isConditionFulfilled = !isJointButtWeld;
        return isRightRouting && isRightOQE && isConditionFulfilled;
      },
      () => {
        return (currentRouting === "FINAL LAYER VT" && oqeRecord.oqe === "ACCESSIBLE_FOR_PT" && disablePtCondition)
      },

      // () => {
      //   return (currentRouting === "FINAL LAYER VT" && oqeRecord.oqe === "RT_REPAIR_20_MIN" && disableRtRepairCondition)
      // },
    ];

    // specialConditions.currentStates()  //TODO: CGOLDM-2103 Debug Check on Special Conditions for P1

    const previousOQEValue = pendingSign.length > 0 ? getOQEPendingPreviousValues(oqeRecord.oqe) : null;


    //previousOQEValue works for all cases except for Fillers Collection.  
    //With Fillers Collection we have to drill down one more level to fillers table and 
    // initialize previous fillers data oqe correctly to be passed on to SignFillers display component.
    const previousFillers = (oqeRecord.oqe === "FILLERS_COLLECTION" && pendingSign.length) ? getFillersCollection() : null;

    //commented out 3/7/23
    //let stationNameValue = ""
    // if we are on RT KICK CORRECTED and the oqe is STATION name we need to get the value from the rt viewer routing
    // if(oqeRecord.oqe === "STATION_NAME" && currentRouting === P1_RT_KICK_CORRECTED){
    //   stationNameValue = getRTViewerStationName(cpjSignatures, collectionCount)
    // }

    let isTempOqeRequired = false

    if(oqeRecord.oqe === "PRE_HEAT_2" || oqeRecord.oqe === "INTERPASS_2"){
      isTempOqeRequired = checkIfTempOqeRequired(oqeRecord.oqe, infoCPJDetails.ufMatlType1, infoCPJDetails.ufMatlType2)
    }
    

    //Check the oqe displayType and display accordingly. 5 types currently defined in CPJ
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped
    //  7.  HEATNUMBERS_DROPDOWN - CGOLDM-1998 Added to suppurt special dropdown list from heatNumbers service along with editable OQE entry.

    let displayOQE = null;

    const disableComponent = isOQEDisabled(disableOQEChecks);

    let oqeRequiredString = disableComponent ? false : isTempOqeRequired ? "Y" : oqeRecord.oqeRequired;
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

    const uniqueOQEName = collectionCount ? (oqeRecord.oqe + "_" + collectionCount) : oqeRecord.oqe; //If this is a childMember OQE then the UI component needs to be tagged with count/layer to make it unique.

    const preFillOQEValue = getPrefillOQEValue(collectionCount, uniqueOQEName)
    // const preFillOQEValue = collectionCount && (uniqueOQEName.includes("STATION_NAME")) && `STATION ${collectionCount}`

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
          id={uniqueOQEName}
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
          originalID={uniqueOQEName}
          setCurrentWeldCountValue={setCurrentWeldCountValue}
          preFillOQEValue={preFillOQEValue}
          lastOQETriggered={lastOQETriggered}
        />
      );
    } else if (oqeRecord.displayType === "NUMBER") {
      displayOQE = (
        <SignNumberField
          id={uniqueOQEName}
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
          displayType2={oqeRecord.displayType2}
          additionalRequirements={oqeRecord.additionalRequirements}
          collectionCount={collectionCount}
          originalID={oqeRecord.oqe}
          lastEventTriggered={lastEventTriggered}
        />
      );      
    } else if (oqeRecord.displayType === "BOOLEAN") {
      displayOQE = (
        <SignatureRadioButtons
          radioButtons={["YES", "NO"]}
          id={uniqueOQEName}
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
          originalID={uniqueOQEName}
          lastEventTriggered={lastEventTriggered}
          lastOQETriggered={lastOQETriggered}
          setRtKickCorrectedOqeValues={setRtKickCorrectedOqeValues}
          setDisableCollections={setDisableCollections}
          additionalRequirements={oqeRecord.additionalRequirements}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN") {
      displayOQE = (
        <SignDropDownInput
          requiredTextFieldRed={oqeRequiredBool}
          id={uniqueOQEName}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={oqeRequiredString} 
          oqeMaxSize={oqeRecord.maxLength}
          allowUserEntry={false}  //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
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
          specialConditions={specialConditions}
          lastOQETriggered={lastOQETriggered}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN_ENTRY") {
      displayOQE = (
        <SignDropDownInput
          requiredTextFieldRed={oqeRequiredBool}
          id={uniqueOQEName}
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
          specialConditions={specialConditions}
          lastOQETriggered={lastOQETriggered}
        />
      );
    } else if (oqeRecord.displayType === "BOOLEAN_SINGLE_ENTRY") {
      displayOQE = (
        <SignBooleanSingleEntryHideShow
          radioButtons={["YES", "NO"]}
          id={uniqueOQEName}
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
          heatNumbers={heatNumbers.toString()}
        />
      );
    } else if (oqeRecord.displayType === "HEATNUMBERS_DROPDOWN") {
      displayOQE = (
        <FillersMICDropDown
        id={"FILLER_MIC"}
        micIndex={0}
        title={"Filler MIC"}
        dropdownList={heatNumbers.toString()}
        maxNumberCharacters="75"
        textFieldRows={1}
        disableTextField={false} //false will ENABLE the user entry for textfield. Entry can come from dropdown list or user entered textfield.
        requiredTextFieldRed={oqeRequiredBool}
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
        s.routingType === P1_GRADE_A &&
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

  const validateWeldProcessAgainstSelectedProcs = (weldProcess) => {
    let proc
    let matchFound = false
    let selectedWeldProcFound = false

    for(proc of weldProcedures){
      
      const selectedValue = proc.wp_selected

      
      if(selectedValue === "M" || selectedValue === "S"){
        selectedWeldProcFound = true
        const procedureValue = proc.wp_proc

        if(procedureValue){
          if(weldProcess.trim() === procedureValue.trim()){
            matchFound = true
            break
          }
        }
      }
    }

    if(!selectedWeldProcFound){
      errorMessages.current.push("No Weld Procedures to validate Weld Process " + weldProcess + " against. Check to see if one was selected (ACT = 'S' or 'M')")
    }
    else if(!matchFound){
      errorMessages.current.push("The Weld Process " + weldProcess + " does not match up with any of the selected Weld Procedures.")
    }
  }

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
    if (signatureType === "SAT" || signatureType === PARTIAL || signatureType === "Audit") {
        executeRegularSign();
    } else if (signatureType === "Kick") {    //Special P2 Kick scenarios need to be handled differently.  
      if (currentRouting === P1_WELDINT_OR_FINAL) {
        executeKickSign(DO_NOT_CLEAR);
      } else if (currentRouting === P1_TACK && isJointButtWeld) {
        executeKickSign("WB");
      } else {
        executeKickSign();
      }
    }
  };

  const checkForRegularSignErrors = (oqeCollections) =>{
    validateShotQualitySAT(signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
    validateRTDegrees(infoCPJDetails, signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
    validateFinalDisposition(signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
    validateExcavationDepth(specialConditions, signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
  }

  const executeRegularSign = () => {
    const oqeCollections = [];
    let fillersCollection = [];

    let specialCondition = "NONE";
    let signDetails = "Regular"
    let refitWeldQualValidationsNeeded = false;
    let comment = document.getElementById("Comment").value.toUpperCase()

    //CGOLDM-2127 Station Collection Parent OQE records
    createCollectionParentRecords(oqeCollections);

    let oqeCounter = 1
    
    cpjRequiredOQEs.map((oqe, index) => {
      
      let name = oqe.oqe; //Default oqe name/id.  

      if (oqeIsChildOfCollection(oqe)) {
  
        !disableCollections && generateCollectionOQERecords(oqe, oqeCollections);

      } else {
        if (verifyValidOQE(signatureType, oqe)) {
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

        if (oqe.oqeRequired === "Y" && !hideBuddyCheckOQE(oqe, cpjSignatures) && !hideOQEs(oqe, infoCPJDetails)  && disableBasedOnAdditionalReqs(oqe, null, null, disabledFields, parentOQEsWithJSON, parentOQEsValues) === false) {  //Pass Special Case Check needed to skip this error message when needed for special cases like FRAME_COMP_LVL_CLOCK
          if (value === "" || (value && value.trim().length === 0)) {
            //the required oqe value is empty. Create an error
            errorMessages.current.push(oqe.oqeDisplayname + " is a required field. It cannot be left blank.")
            setSuperuserStop(true)
          }

        }
        // these oqe fields are set to required based on the ufMaterial1 and ufMaterial2 values, so even though they are set to "N" required in the table, they may actually be required
        else if(oqe.oqe === "PRE_HEAT_2" || oqe.oqe === "INTERPASS_2"){
          const isTempOqeRequired = checkIfTempOqeRequired(oqe.oqe, infoCPJDetails.ufMatlType1, infoCPJDetails.ufMatlType2)
          if(isTempOqeRequired){
            if (value === "" || (value && value.trim().length === 0)) {
              //the required oqe value is empty. Create an error
              errorMessages.current.push(oqe.oqeDisplayname + " is a required field. It cannot be left blank.")
              setSuperuserStop(true)
            }
          }
        }

        //Empty OQE Check for fillers if not butt weld
        //Req updates 4/27/23.  First set of Fillers is ALWAYS required and does not depend on butt weld for P1 NN
        if (name === "FILLERS_COLLECTION" && fillersCollection.length > 0 &&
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

        if (oqe.displayType === "NUMBER") {
          if (value === undefined || value === null || value.trim() === "") {
            if (oqe.oqeRequired === "Y") {
              //Note that this function can possibly create some hidden OQEs as well as validating.
              validateNumber(xref, xrefSequence, currentRouting, name, value, oqe.displayType2, oqe.additionalRequirements, errorMessages, oqeCollections, hiddenOQEIndex)
            }
          }
          else {
            //Note that this function can possibly create some hidden OQEs as well as validating.
            validateNumber(xref, xrefSequence, currentRouting, name, value, oqe.displayType2, oqe.additionalRequirements, errorMessages, oqeCollections, hiddenOQEIndex)
          }
        }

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


              let fillerRmrValue = " "

              if(filler.FillerRmrNum){ //if we have an RMR num, set it here, else leave it as a space, cannot insert null into the DB
                fillerRmrValue = filler.FillerRmrNum
              }

              const fillerRmrNumRecord = {
                id: {
                  signatureId: 0,
                  counter1: filler.Counter,
                  counter2: 4,
                  xrefSeq: xrefSequence,
                  xrefId: xref,
                },
                collectionName: "FILLERS_COLLECTION",
                displayName: `Filler RMR Number ${filler.Counter}`,
                name: "FILLER_RMR_NUM",
                value: fillerRmrValue
              };

              oqeCollections.push(fillerRmrNumRecord);
              
              

              const fillerNotRecordedMQSRecord = {
                id: {
                  signatureId: 0,
                  counter1: filler.Counter,
                  counter2: 5,
                  xrefSeq: xrefSequence,
                  xrefId: xref,
                },
                collectionName: "FILLERS_COLLECTION",
                displayName: `Filler Not Recorded MQS ${filler.Counter}`,
                name: "FILLER_NOT_RECORDED_MQS",
                value: filler.FillerNotRecordedMQS
              };

              oqeCollections.push(fillerNotRecordedMQSRecord);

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
        }
        else if (oqe.displayType !== "ATTACHMENT") {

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
            oqeType: NORMAL_OQE,
            listItems: oqe.dropdownList,
            additionalReqs: oqe.additionalRequirements
          };

          !name.includes("_COLLECTION") && oqeCollections.push(oqeRecord) && oqeCounter++;
          }
        }
      }
    });

    // createCollectionParentRecords(oqeCollections);

    // If we are on WELD INT OR FINAL, we need to add the weld layer to the oqes
    if (currentRouting === P1_WELDINT_OR_FINAL) {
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
          // need to check on INT LAYER INSP here
          if(infoCPJDetails.intermediate){ // if there is any value for intermediate, check on oqe
            let intInspValue = ""
            let oqe
            for (oqe of oqeCollections) {
              if (oqe.name === "INT_INSPECTION") {
                intInspValue = oqe.value;
              }
            }
            if(intInspValue && intInspValue === "YES"){
              specialCondition = "INSPECTION_REQUIRED";
            }
            else{
              specialCondition = "FINAL_LAYER_NO";
            }
          }
          else{
            specialCondition = "FINAL_LAYER_NO";
          }
        }
      } 
      else {
        specialCondition = "FINAL_LAYER_NO";
      }
    }
    
    if (oqesRequiringComment.length > 0 && comment.trim() === "") {
      errorMessages.current.push(buildCommentRequiredMessage(cpjRequiredOQEs, oqesRequiringComment))
      setSuperuserStop(true)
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

    if (currentRouting === P1_BUDDYCHECK) {

      const currentBadge = userInfo.badge
      for (let i = 0; i < cpjSignatures.length; i++) {
        if (cpjSignatures[i].signature.routingType === P1_FIT) {
          const firstBadge = cpjSignatures[i].signature.badge
          if (currentBadge === firstBadge) {
            errorMessages.current.push("Buddy Check cannot be signed by the same person who signed for the FIT routing")
          }
          break
        }
      }
    }
    
    if(currentRouting === "FIT" && isJointButtWeld){
      specialCondition = "WB";
    }

    if(currentRouting === "FINAL LAYER VT"){

      specialCondition = determineFinalVTTransition(cpjSignatures, allSeqSignatures, specialConditions, xrefSequence, oqeCollections)    
      
    }

    if(currentRouting === "RT VIEWER"){
      specialCondition = determineRtViewerTransition(cpjSignatures, userInfo, specialConditions, infoCPJDetails)
    }

    if(currentRouting === "RT KICK REWORK"){
      specialCondition = determineRtKickCorrectedTransition(cpjSignatures, oqeCollections, errorMessages)
    }

    console.log("SPECIAL CONDITION IS: " + specialCondition)

 
    /*
    --------------------------------------------------------------------------------------
    Added for CGOLDM-2100 - New RT Kick Validation Override Needed If Welding Eng Required
    --------------------------------------------------------------------------------------
    If we are on RT_KICK, check whether Welding Engineering authorization is required,
    and if so whether a Welding Engineering override exists.
    */

    if(currentRouting === P1_RT_KICK_CORRECTED){
      const weldEngOqe = oqeCollections.find(oqe => oqe.name === P1_WELD_ENG_REQ_OQE)
      if(weldEngOqe && weldEngOqe.value === "YES"){
        //Engineering override required
        if(!checkForWeldEngOverride(userInfo.badge, currentRouting, overrides)){
          //No Welding Engineering authorization exists
          errorMessages.current.push("A Welding Engineering authorization override is required");
          setSuperuserStop(true);
        }
      }
    }
    
    if ((signatureType === PARTIAL || signatureType === "Audit") && comment.trim() === "") {
      errorMessages.current.push(`A comment is required for ${signatureType} signs`)
      setSuperuserStop(true)
    }

    //CGOLDM-2128 Prior to trying to call service to do actual Kick Sign check/validate some error conditions.
    checkForRegularSignErrors(oqeCollections);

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
      setOqesRequiringComment,
      openConfirmSign,
      setOpenConfirmSign
    );
    setJoint(joint);

    // weld process checks here, put them at the top + seperate because I did not want to break any other existing checks

    if(currentRouting === "TACK" || currentRouting === "WELD ROOT" || currentRouting === P1_WELDINT_OR_FINAL){
      const weldProcessOqe = oqeCollections.find(oqe => oqe.name === "WELD_PROCESS")

      if(weldProcessOqe){
        validateWeldProcessAgainstSelectedProcs(weldProcessOqe.value)
      }
    }


    //On a FIT routing we ONLY do MIC check if the joint is butt weld.
    if (currentRouting === "FIT" || currentRouting === "CONSUMABLE INSERT" || currentRouting === "TACK" || currentRouting === "WELD ROOT" || currentRouting === P1_WELDINT_OR_FINAL) {


      // If we are on fit, than only one set of MIC #s and materials will exist, for
      // other routings, it will be a list
      //TEST CASE
      //MIC # GN160001-XX
      //material MDSGX or TESTSPECS
      if (currentRouting === "CONSUMABLE INSERT" || currentRouting === P1_WELDINT_OR_FINAL) {
        let oqe;
        let micNumber;
        let materialType;
        let rmrNum;
        let gfeNavyValue;
        
        if (currentRouting === P1_WELDINT_OR_FINAL) {
          let welderCount;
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
            else if(oqe.name === "FILLER_RMR_NUM"){
              if (oqe.value.trim().length > 0) {
                rmrNum = oqe.value;
                console.log("got rmr # " + rmrNum)
              }
            }
            else if(oqe.name === "FILLER_NOT_RECORDED_MQS"){
              if (oqe.value.trim().length > 0) {
                gfeNavyValue = oqe.value;
                console.log("got gfe or navy or mil or vendor value " + gfeNavyValue)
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
        else if (currentRouting === "CONSUMABLE INSERT") {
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
            else if(oqe.name === "RMR_NUM"){
              if (oqe.value.trim().length > 0) {
                rmrNum = oqe.value;
                console.log("got rmr # " + rmrNum)
              }
            }
            else if(oqe.name === "NOT_RECORDED_MQS"){
              if (oqe.value.trim().length > 0) {
                gfeNavyValue = oqe.value;
                console.log("got gfe or navy or mil or vendor value " + gfeNavyValue)
              }
            }
          }
        }

        if (micNumber && materialType) {
          let partData = {
            dypn: "", //Not needed for non-FIT micService calls
            micNumber: micNumber,
            rmrNumber: rmrNum,
            gfeNavyValue: gfeNavyValue
          };

          micService(partData, null, materialType, joint, currentRouting, userInfo, oqeCollections, "");
        }
        else if (currentRouting === P1_WELDINT_OR_FINAL) {
          verifyWeldQuals(userInfo, oqeCollections, joint);
        } else if (currentRouting === "CONSUMABLE INSERT") {
          console.log("Mic Number and/or material type left empty")
          joint.executeSign();
        }
      }
      else if (currentRouting === "FIT") {
        let oqe;

        let part1Data = {
          dypn: "",
          micNumber: "",
          rmrNumber: "",
          gfeNavyValue: ""
        };

        let part2Data = Object.assign({}, part1Data);

        part1Data.dypn = infoCPJDetails.part1;
        part2Data.dypn = infoCPJDetails.part2;

        for (oqe of oqeCollections) {
          if (oqe.name === "PART_1_MIC") {
            if (oqe.value.trim().length > 0) {
              part1Data.micNumber = oqe.value;
              console.log("got mic #1 " + part1Data.micNumber)
            }
          }
          else if (oqe.name === "PART_2_MIC") {
            if (oqe.value.trim().length > 0) {
              part2Data.micNumber = oqe.value;
              console.log("got mic #2 " + part2Data.micNumber)
            }
          }
          else if(oqe.name === "PART_1_RMR_NUM"){
            if (oqe.value.trim().length > 0) {
              part1Data.rmrNumber = oqe.value;
              console.log("got rmr # " + part1Data.rmrNumber)
            }
          }
          else if(oqe.name === "PART_2_RMR_NUM"){
            if (oqe.value.trim().length > 0) {
              part2Data.rmrNumber = oqe.value;
              console.log("got rmr # " + part2Data.rmrNumber)
            }
          }
          else if(oqe.name === "PART_1_NOT_RECORDED_MQS"){
            if (oqe.value.trim().length > 0) {
              part1Data.gfeNavyValue = oqe.value;
              console.log("got part 1 not recorded in mqs value " + part1Data.gfeNavyValue)
            }
          }
          else if(oqe.name === "PART_2_NOT_RECORDED_MQS"){
            if (oqe.value.trim().length > 0) {
              part2Data.gfeNavyValue = oqe.value;
              console.log("got part 2 not recorded in mqs value " + part2Data.gfeNavyValue)
            }
          }
        }

        if(!part1Data.micNumber && !part2Data.micNumber){
          joint.executeSign();
        }
        else{
          let partString = "PART1"
          if(!part1Data.micNumber){
            //part2Data must be populated, so swap the empty MIC data with the populated one
            [part1Data, part2Data] = [part2Data, part1Data];
            partString = "PART2"
          }

          micService(part1Data, part2Data, "", joint, currentRouting, userInfo, oqeCollections, partString);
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
          let rmrNum;
          let gfeNavyValue;
        
          const micNumbers = []
          let micNumberMaterialMap = new Map();

          // Need to verify for each in the list
          for (fillerData of fillersCollection) {
            micNumber = fillerData.FillerMic;
            materialType = fillerData.FillerMatType;
            rmrNum = fillerData.FillerRmrNum
            gfeNavyValue = fillerData.FillerNotRecordedMQS
            
            // we need to associate multiple values with the micNumber key, so put them in an array
            const valueArray = [materialType, rmrNum, gfeNavyValue]

            if(micNumber){
              micNumberMaterialMap.set(micNumber, valueArray);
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
    else if (weldQualsForAllSelectableTechniqueSheets(requiredValidations) && exceptionBasedOnOQE(processType, currentRouting, oqeCollections)) {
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
        //Note: We're using the ADDITIONAL_REQUIREMENTS approach to disable the excavation OQE with a
        //default value of NO when the more welding required OQE is set to NO, so we should never
        //hit this case. But it doesn't hurt anything, so I'm leaving it in place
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

    const arrayOfValues = micNumberMaterialMap.get(micNumber);

    const materialType = arrayOfValues[0]
    const rmrNum = arrayOfValues[1]
    const gfeNavyValue = arrayOfValues[2]

    //console.log(response.data.status.status);
    if (response.data.status.status === "Success") {
      // Get the material for the mic number

      const materialDesign = response.data.materialnamedata.materialdesign;
      //console.log("GOT MAT DESIGN FROM RESPONSE " + materialDesign);
      const specification = response.data.materialnamedata.specification;
      //console.log("GOT SPECIFICATION FROM RESPONSE " + specification);
      const remarks = response.data.materialnamedata.remarks;

      const holdStatus = response.data.materialnamedata.holdStatus;

      // if the hold status is H or R and there is no RMR number
      if(((holdStatus && holdStatus.trim() === "H") || (holdStatus && holdStatus.trim() === "R")) && !rmrNum.trim()){
      if(holdStatus && holdStatus.trim() === "H"){
        errorMessages.current.push("The mic " + micNumber + " has the status ON HOLD. You must enter an RMR number to continue.")
      }
      else if(holdStatus && holdStatus.trim() === "R"){
        errorMessages.current.push("The mic " + micNumber + " has the status REJECTED. You must enter an RMR number to continue.")
      }
      
      setSuperuserStop(true)
      }
      // if there is no hold status, OR the hold status is not H and the user entered an RMR Num
      else if((!holdStatus || (holdStatus && holdStatus.trim() !== "H") || (holdStatus && holdStatus.trim() !== "R")) && rmrNum.trim()){
        errorMessages.current.push("The mic " + micNumber + " is not on hold or rejected. Please remove the RMR number to continue.")
        setSuperuserStop(true)
      }

      if(gfeNavyValue && gfeNavyValue === "YES"){
        errorMessages.current.push( "The MIC Number: " + micNumber + " exists in MQS, you cannot proceed with the GFE/NAVY/MIL/VENDOR oqe set to YES.")
        setSuperuserStop(true)
      }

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
          " does not match the material in MQS.",
        );
        return Promise.resolve();
      }
    } else if (response.data.status.status === "Failed") {
      if(gfeNavyValue && gfeNavyValue === "NO"){
        errorMessages.current.push( "The MIC Number: " + micNumber + " does not exist in MQS, you cannot proceed unless the GFE/NAVY/MIL/VENDOR oqe is YES.")
        setSuperuserStop(true)
      }
      else{
      // ADD WARNING MESSAGE THAT MIC NUMBER DOES NOT EXIST
      warningMessages.current.push(
        "The MIC Number: " + micNumber + " does not exist in MQS."
      );
      }

      // if the mic was not found and the user entered an RMR Num
      if(rmrNum.trim()){
        errorMessages.current.push("The mic " + micNumber + " is not found and therefore not on hold or rejected. Please remove the RMR number to continue.")
        setSuperuserStop(true)
      }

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
        welderQualWebService(bodyPayLoadWelder, joint, "SELECTED", null)
      }
      else if(!selectedOnly){
        welderQualWebService(bodyPayLoadWelder, joint, "SELECTABLE", null)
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

    
    welderBadge = userInfo.badge;

    //HARDCODED FOR TESTING PURPOSES
    //let hullTest = "071";
    //let jointNumberTest = "VNP2-2BMR9";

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
    welderQualWebService(bodyPayLoadWelder, joint, "OQE", oqeCollections);

    //setErrorMessages(errors)
  };

  //Expected properties for part1Data and part2Data are dypn, micNumber, rmrNumber,
  //and gfeNavyValue. dypn is only required for calls in the FIT step.
  //part2Data would be passed in on a FIT scenario where 2 parts were entered.
  //All other scenarios it should be null or have an empty micNumber property
  const micService = (
    part1Data,
    part2Data, 
    materialType,
    joint,
    currentRouting,
    userInfo,
    oqeCollections,
    partString
  ) => {

    // if we are on PART1 and there is an override, skip the validations for PART1, if there is a PART2, proceed to validations for PART2, if not, joint.executeSign()
    if(currentRouting === "FIT" && partString === "PART1" && checkForMicPart1Override(userInfo.badge, overrides)){
      //in the case where we are on fit and we have a second MIC#, we need to run the mic service again on that one
      if(part2Data && part2Data.micNumber){
        micService(part2Data, null, materialType, joint, currentRouting, userInfo, oqeCollections, "PART2");
      }
      else{
        joint.executeSign();
      }
    }
    // if we are looking at part2, that means either there is no PART1 or we already checked PART1. In this case, if there is an override, skip over mic validations for part2 and jump to joint.executeSign()
    else if(currentRouting === "FIT" && partString === "PART2" && checkForMicPart2Override(userInfo.badge, overrides)){
      joint.executeSign();
    }
    else{
      const mqsServiceUrl = EBDT_BASE + "/rest/cpj/md/" + part1Data.micNumber;
    const mfnnServiceURL = EBDT_BASE + "/rest/cpj/mfnn/" + hull;

    const axios = require("axios");

    let micNumber = part1Data.micNumber;
    let rmrNum = part1Data.rmrNumber;
    let gfeNavyValue = part1Data.gfeNavyValue;

    //If in the FIT routing, initiate MFNN service call immediately
    let mfnnResponse = (currentRouting === "FIT") ?
      axios.post(mfnnServiceURL, {dypn: part1Data.dypn}, CREDS_ERS) : null;

    return axios
      .get(mqsServiceUrl, CREDS_ERS)
      .then(res => {
          if (res.data.status.status === "Success") {
          //check material type matches and that mic # exists
          //if fit also executeSign and close sign drawer, if any other routing proceed to weld qual check
          const materialDesign = res.data.materialnamedata.materialdesign;
          //console.log("GOT MAT DESIGN FROM RESPONSE " + materialDesign);
          const specification = res.data.materialnamedata.specification;
          //console.log("GOT SPECIFICATION FROM RESPONSE " + specification);
          const remarks = res.data.materialnamedata.remarks;

          const holdStatus = res.data.materialnamedata.holdStatus;

          // if the hold status is H or R and there is no RMR number
          if(((holdStatus && holdStatus.trim() === "H") || (holdStatus && holdStatus.trim() === "R")) && !rmrNum){
            if(holdStatus && holdStatus.trim() === "H"){
              errorMessages.current.push("The mic " + micNumber + " has the status ON HOLD. You must enter an RMR number to continue.")
            }
            else if(holdStatus && holdStatus.trim() === "R"){
              errorMessages.current.push("The mic " + micNumber + " has the status REJECTED. You must enter an RMR number to continue.")
            }
            
            setSuperuserStop(true)
          }
          // if there is no hold status, OR the hold status is not H and the user entered an RMR Num
          else if((!holdStatus || (holdStatus && holdStatus.trim() !== "H") || (holdStatus && holdStatus.trim() !== "R")) && rmrNum){
            errorMessages.current.push("The mic " + micNumber + " is not on hold or rejected. Please remove the RMR number to continue.")
            setSuperuserStop(true)
          }

          if(gfeNavyValue && gfeNavyValue === "YES"){
            errorMessages.current.push( "The MIC Number: " + micNumber + " exists in MQS, you cannot proceed with the GFE/NAVY/MIL/VENDOR oqe set to YES.")
            setSuperuserStop(true)
          }

          // for now on P1 FIT we do not have a material, skip over material check, we only want to check to see if mic exists / is on hold and validate MQS and MFNN data
          if(currentRouting === "FIT"){
            mfnnResponse.then(
              response => {
                if(response.status === "Success"){
                  //MFNN service call succeeded and returned expected MFNN data
                  const makeFromPartNum = response.data.nounnamedata.part.toUpperCase();
                  const mqsPartNum = res.data.materialnamedata.partnumber.toUpperCase();
          
                  if(makeFromPartNum !== mqsPartNum){
                    return "MQS part number " + mqsPartNum + " does not match Make From part number " + makeFromPartNum;
                  }
                }
                else{
                  //MFNN service call succeeded, but did not return a "Success" status
                  //UAT-2497 - Changed the error wording per request.  
                  //     Original Message said: "MIC Number validation with MQS and DYPN Make From failed for part " + part1Data.dypn + " with the following error: " + response.description;
                  return `The MIC Number: ${micNumber} for Part ${part1Data.dypn} does not exist in MQS`;
                }
              },
              reason => {
                //MFNN service call failed
                return "MIC Number validation with MQS and DYPN Make From failed for part " + part1Data.dypn + " with network or server error: " + reason;
              }
            ).then(
              response => {
                if(response){
                  //Previous then method returned an error message
                  errorMessages.current.push(response);
                }

                //in the case where we are on fit and we have a second MIC#, we need to run the mic service again on that one
                if(part2Data && part2Data.micNumber){
                  micService(part2Data, null, materialType, joint, currentRouting, userInfo, oqeCollections, "PART2");
                }
                else{
                  joint.executeSign();
                }
              }
            );
          }
          else if (
            materialType &&
            currentRouting === P1_WELDINT_OR_FINAL &&
            (specification.includes(materialType.trim()) ||
              materialDesign.includes(materialType.trim()) ||
              remarks.includes(materialType.trim()))
          ) {
            verifyWeldQuals(userInfo, oqeCollections, joint);
          }
          else if (
            materialType &&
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
              " does not match the material in MQS."
            );
            if (currentRouting === P1_WELDINT_OR_FINAL) {
              verifyWeldQuals(userInfo, oqeCollections, joint);
            }
            else{
              joint.executeSign();
            }
          }
        }
        else if (res.data.status.status === "Failed") {
          if(gfeNavyValue && gfeNavyValue === "NO"){
            errorMessages.current.push( "The MIC Number: " + micNumber + " does not exist in MQS, you cannot proceed unless the GFE/NAVY/MIL/VENDOR oqe is YES.")
            setSuperuserStop(true)
          }
          else{
            // ADD WARNING MESSAGE THAT MIC NUMBER DOES NOT EXIST
            warningMessages.current.push(
              "The MIC Number: " + micNumber + " does not exist in MQS.");
          }

          // if the mic was not found and the user entered an RMR Num
          if(rmrNum){
            errorMessages.current.push("The mic " + micNumber + " is not found and therefore not on hold or rejected. Please remove the RMR number to continue.")
            setSuperuserStop(true)
          }
          
          // for now on P1 FIT we do not have a material, skip over material check, we only want to check to see if mic exists / is on hold
          if(currentRouting === "FIT"){
            //in the case where we are on fit and we have a second MIC#, we need to run the mic service again on that one
            if(part2Data && part2Data.micNumber){
              micService(part2Data, null, materialType, joint, currentRouting, userInfo, oqeCollections, "PART2");
            }
            else{
              joint.executeSign();
            }
          }
          else if (currentRouting === P1_WELDINT_OR_FINAL) {
            verifyWeldQuals(userInfo, oqeCollections, joint);
          }
          else {
            joint.executeSign();
          } 
        }
      })
      .catch(e => {
        // NOTIFY THAT AN ERROR OCCURRED
        notify(
          "An error occured while attempting to verify the MIC number: " +
          micNumber +
          " in MQS.",
          ERROR
        );
        setDisableButton(false)
        console.log(e);
      });
    }
    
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

  const welderQualWebService = (payload, joint, validationType, oqeCollections) => {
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
                // if we are on any of these routings we still need to perform a temperature check
                if(currentRouting === P1_WELDINT_OR_FINAL || currentRouting === P1_TACK || currentRouting === P1_WELDROOT){
                  validatePreHeatAndInterpassTemps(currentRouting, oqeCollections, infoCPJDetails, warningMessages, joint)
                }
                else{
                  joint.executeSign();
                }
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

            // if we are on any of these routings we still need to perform a temperature check
            if(currentRouting === P1_WELDINT_OR_FINAL || currentRouting === P1_TACK || currentRouting === P1_WELDROOT){
              validatePreHeatAndInterpassTemps(currentRouting, oqeCollections, infoCPJDetails, warningMessages, joint)
            }
            else{
              joint.executeSign();
            }
          }
        } else if (res.data.status.status === "Failed") {
          errorMessages.current.push(res.data.status.description);
          if(currentRouting === P1_WELDINT_OR_FINAL || currentRouting === P1_TACK || currentRouting === P1_WELDROOT){
            validatePreHeatAndInterpassTemps(currentRouting, oqeCollections, infoCPJDetails, warningMessages, joint)
          }
          else{
            joint.executeSign();
          }
        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  };

  const checkForKickSignErrors = (oqeCollections) =>{
    validateRTDegrees(infoCPJDetails, signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
    validateFinalDisposition(signatureType, processType, currentRouting, oqeCollections, errorMessages, setSuperuserStop)
  }

  const executeKickSign = condition => {
    const oqeCollections = [];
    let specialCondition = condition ? condition : "NONE";
    let signDetails = "Regular"

    let oqeCounter = 1

    //CGOLDM-2127 Station Collection Parent OQE records
    createCollectionParentRecords(oqeCollections);

    cpjRequiredOQEs.map((oqe, index) => {
      let name = oqe.oqe; //Default oqe name/id.  This needs to be unique for the DB entries. Normally this is good but with the introduction of LEAD Child Member OQEs we need to append a layer/collection count # to make it unique.
      
      if (oqeIsChildOfCollection(oqe)) {
        !disableCollections && generateCollectionOQERecords(oqe, oqeCollections);
      }
      else{
      if (validKickOQE(oqe)) {
        let value = "";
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

        if (oqe.oqeRequired === "Y" && disableBasedOnAdditionalReqs(oqe, null, null, disabledFields, parentOQEsWithJSON, parentOQEsValues) === false) {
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
          oqeType: NORMAL_OQE,
          listItems: oqe.dropdownList,
          additionalReqs: oqe.additionalRequirements
        };

        !name.includes("_COLLECTION") && oqeCollections.push(oqeRecord) && oqeCounter++;
      }
    }
    });

    // If we are on WELD INT OR FINAL for P2, we need to add the weld layer to the oqes for a regular Kick
    if (currentRouting === P1_WELDINT_OR_FINAL) {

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

    // createCollectionParentRecords(oqeCollections);

    //If on ROOT NDT and one of selected kick reasons is under welded (20,21)  We need to force special condition state transition to WELD ROOT
    //This needs to be done here and not in same area as KICK_TO_GRADE_A because we need the cpjSignOQEData map to know what are the selected KICK Reasons. 
    if (currentRouting === P1_ROOT_NDT && checkForUnderWeldedKickReasons(oqeCollections)) {
      specialCondition = KICK_TO_WELD_ROOT;
    }

    console.log(
      `About to Kick Sign: ${oqeCollections.length}  ${oqeCollections}`
    );

    let comment = document.getElementById("KICK_OTHER_COMMENT") ? document.getElementById("KICK_OTHER_COMMENT").value.toUpperCase() : document.getElementById("Comment").value.toUpperCase();

    //Check if the user left the comments field blank generate error message if true
    emptyCommentOnOtherKickReason(comment) && errorMessages.current.push("Other Kick Reason (Code 06) requires that you type in a reason in the comments.") && setSuperuserStop(true)

    //CGOLDM-2128 Prior to trying to call service to do actual Kick Sign check/validate some error conditions.
    checkForKickSignErrors(oqeCollections);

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
      false, //passing in false for corrective sign
      attachmentOQEs,
      requiredValidations,
      overrides,
      oqesRequiringComment,
      setOqesRequiringComment,
      openConfirmSign,
      setOpenConfirmSign
    );
    setJoint(joint);

    joint.executeSign();
  };

  const checkForLayerRouting = () => {
    if (currentRouting === P1_WELDINT_OR_FINAL) {
      return (
        <Typography variant="body1" className={classes.signHeader}>
          {"CURRENT WELD LAYER: " + currentLayer}
        </Typography>
      );
    }
  };

  const rmrOqesExist = () => {
    let sig
    
    const goodSignatures = cpjSignatures.filter(
      s =>
        (s.signature.signType === "S" || s.signature.signType === "P") &&
        s.signature.kicked !== "K"
    );

    for(sig of goodSignatures){
      const oqes = sig.oqesCollection
      let oqe
      for(oqe of oqes){
        if(oqe.name && (oqe.name === "PART_1_RMR_NUM" || oqe.name === "PART_2_RMR_NUM" || oqe.name === "RMR_NUM" || oqe.name === "FILLER_RMR_NUM")){
          if(oqe.value && oqe.value.trim() !== ""){
            return true
          }
        }
      }
    }
    return false
  };

  const checkForRmrOqes = () => {
    if (currentRouting === P1_RECORDS_REVIEW && rmrOqesExist()) {
      return (
        <Typography variant="body1" className={classes.correctiveSignHeader}>
          {"PLEASE VERIFY ALL RMR NUMBERS ENTERED ON PREVIOUS ROUTE STEPS"}
        </Typography>
      );
    }
  };

  const getCounterForCollectionOqe = (oqeCollections, memberIndex) => {
    let collectionsCounter = 1

    let oqe

    for(oqe of oqeCollections){
      // if a child oqe already exists for the memberIndex, increment its number in that collection
      if(oqe.oqeType === "CHILD" && oqe.name.at(-1) == memberIndex){
        collectionsCounter++
      }
    }

    return collectionsCounter
  }

  const generateCollectionOQERecords = (oqe, oqeCollections) => {

    const childsParent = getChildsParent(oqe.additionalRequirements);
    const collectionData = groupOQECollections.current;

    collectionData.members && collectionData.members.map((member, memberIndex) => {

      const memberName = member.joint ? member.joint : member;
      const countCollection = memberIndex + 1;
      const name = oqe.oqe + "_" + countCollection;
      const userFriendlyName = `${oqe.oqeDisplayname} ${countCollection}`
      
      // checks the oqeCollections for existing records for the current Collection we are on and increments the counter depending on how many are there
      // example (we are on collection 4 and we already have 2 oqes for that collection, this counter would be 3)
      const collectionsCounter = getCounterForCollectionOqe(oqeCollections, countCollection)

      if (!name.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) && (!hideOQEsList.includes(name))) {
        let value = "";

        if (oqe.displayType === "BOOLEAN") {
          value = document.querySelector(`input[name="${name}"]:checked`) && document.querySelector(`input[name="${name}"]:checked`).value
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
        } else {
          value = document.getElementById(name)
            ? document.getElementById(name).value
            : "";

          value && (value = value.toUpperCase())  //If value is valid then uppercase it
        }
        if ((signatureType === "Kick" && validKickOQE(oqe)) || (signatureType === "SAT" || signatureType === PARTIAL)){  
          if (oqe.oqeRequired === "Y") { 
            if (value === "" || (value && value.trim().length === 0)) {
              //the required oqe value is empty. Create an error
              errorMessages.current.push(userFriendlyName + " is a required field. It cannot be left blank.")
              setSuperuserStop(true)
            }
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
        const oqeCollectionRecord = {
          id: {
            signatureId: 0,
            counter1: countCollection,
            counter2: collectionsCounter,
            xrefSeq: xrefSequence,
            xrefId: xref,
          },
          collectionName: childsParent + "=)" + memberName,
          displayName: oqe.oqeDisplayname,
          name: name,
          value: value,
          oqeType: CHILD_OQE
        };

        if ((signatureType === "Kick" && validKickOQE(oqe)) || (signatureType === "SAT" || signatureType === PARTIAL)) {
          !name.includes("_COLLECTION") && oqeCollections.push(oqeCollectionRecord);
        }

        // if (oqe.additionalRequirements) {
        //   const json = JSON.parse(oqe.additionalRequirements)
        //   const allowNo = json.allowNo
        //   const allowOverride = json.superUserOverride
        //   if (allowNo === false && value === "NO" && signatureType !== PARTIAL) {
        //     errorMessages.current.push(oqe.oqeDisplayname + " cannot be NO.")
        //     if (allowOverride === false) {
        //       setSuperuserStop(true)
        //     }
        //   }
        // }

      }
    })
  }

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        <Toolbar>
          <Button
            className={classes.signButton}
            onClick={executeSign}
            disabled={disableButton}
          >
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

        {checkForRmrOqes()}

        {checkForLayerRouting()}

        {isTrainingOutOfDate && signatureType === "SAT" ? (
          <div>{showOutOfDateMessage()}</div>
        ) : (
          <div>{getOQESignForm(infoCPJDetails)}</div>
        )}
      </Container>

      {openValidatingIndicator && (
        <ValidatingIndicator
          userInfo={userInfo}
          openValidatingIndicator={openValidatingIndicator}
          loadingMessage={"Please Wait .... Validating OQEs"}
        />
      )}

      {openOverride && (
        <WarningOverride
          errorMessages={errorMessages}
          warningMessages={warningMessages}
          isSuperuser={isCPJSuperUser}
          superuserStop={superuserStop}
          setSuperuserStop={setSuperuserStop}
          openOverride={openOverride}
          setOpenOverride={setOpenOverride}
          setContinueWithErrors={setContinueWithErrors}
          joint={joint}
          setDisableButton={setDisableButton}
          processType={processType}
          setOpenConfirmSign={setOpenConfirmSign}
          signatureType={signatureType}
          setOpenValidatingIndicator={setOpenValidatingIndicator}
        />
      )}

      {openConfirmSign && (
        <ConfirmSignPopUp
          processType={processType}
          userInfo={userInfo}
          openConfirmSign={openConfirmSign}
          setOpenConfirmSign={setOpenConfirmSign}
          joint={joint}
          setDisableButton={setDisableButton}
          multipleBadgeCondition={null}
          manuallyEnteredBadgePQS={null}
          setOpenValidatingIndicator={setOpenValidatingIndicator}
        />
      )}

      {openSignProgressIndicator && (
        <SignProgressIndicator
          processType={processType}
          userInfo={userInfo}
          openSignProgressIndicator={openSignProgressIndicator}
          setOpenSignProgressIndicator={setOpenSignProgressIndicator}
        />
      )}
    </div>
  );
}
