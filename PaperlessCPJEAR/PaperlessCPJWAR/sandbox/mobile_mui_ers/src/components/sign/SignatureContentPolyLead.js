import { Container, Grid, Box } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import Divider from "@material-ui/core/Divider";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { createTheme, alpha, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import { CREDS_LOCAL, MOBILE_ERS_BASE, POLY, P1, LEADF1, LEADP1, LEADL6, PIP_VT_INSP_P1, SHT_LAND_VT_INSP_L3, CAULK_JS_VT_INSP_C4, SHEET_FAB_VT_INSP_F1, NORMAL_OQE, CHILD_OQE } from "../../Constants";
import LeadExclusionWarning from "../alerts/LeadExclusionWarning";
import ConfirmSignPopUp from "../alerts/ConfirmSignPopUp";
import SignProgressIndicator from "../alerts/SignProgressIndicator";
import WarningOverride from "../alerts/WarningOverride";
import convertStringToNumber from "../helpers/ConvertStringToNumber";
import { hideOQEs, passSpecialCaseCheck } from "../helpers/cpjOQEValidator";
import validateTotalThickness from "./polySignValidations/ValidateTotalThickness";
import SignatureRadioButtons from "./SignatureRadioButtons";
import SignBooleanSingleEntryHideShow from "./SignBooleanSingleEntryHideShow";
import SignDropDownInput from "./SignDropDownInput";
import SignPolyLeadJoint from "./SignPolyLeadJoint";
import SignTextField from "./SignTextField";
import SignNumberField from "./SignNumberField";
import validateNumber from "./polySignValidations/ValidateNumber"
import RelatedJointsDetailsDialog from "./RelatedJointsDetailsDialog"
import ConfirmBadgePopUp from '../alerts/ConfirmBadgePopup'
import getNumberOfLeadLayers from "./GetNumberOfLeadLayers"
import getRelatedXREFAndSeqAtStatusLevel from "../helpers/GetRelatedXREFAtStatusLevel"
import validatePolyDepth from "./polySignValidations/ValidatePolyDepth";
import validateLayerMaxThickness from "./polySignValidations/ValidateLayerMaxThickness";
import validateNumberOfWasherLayers from "./polySignValidations/ValidateNumberOfWasherLayers";
import ProgressIndicator from "../helpers/UI/ProgressIndicator";
import ShowDisplayOQE from "./ShowDisplayOQE";
import {
  getCollectionMembers,
  getCollectionType,
  getSpecialRules,
  getRelatedJoints,
  determinSpecialLeadL6Scenario,
  getLayerMembers,
  getHideSpecialLeadCase,
  getChildsParent
} from "./leadSignValidations/CollectionsLeadUtil";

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
  correctiveSignHeader: {
    flexGrow: 1,
    color: "red",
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
}));

export default function SignatureContentPolyLead({
  userInfo,
  ebGatherAllData,
  ersRoutings,
  signatures,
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
  isCPJSuperUser,
  dxcNextJob,
  dxcCPJStatus,
  foremanCode,
  leadTrade,
  workOrder,
  stopLightStatus,
  pendingSign,
  thicknessSummaryData,
  bayDesignReqs,
  relatedXREFS
}) {

  const classes = useStyles();
  const correctiveSign = pendingSign.length > 0 ? true : false;
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState("?");
  const [booleanSingleEntry, setBooleanSingleEntry] = React.useState([]);

  const signRadioChoices = correctiveSign === true ? ["SAT"] : ["SAT", "Partial", "Kick"];
  const [signatureType, setSignatureType] = React.useState("SAT");

  const [superuserStop, setSuperuserStop] = React.useState(false)
  const errorMessages = React.useRef([])
  const warningMessages = React.useRef([])
  const [openOverride, setOpenOverride] = React.useState(false)
  const [openConfirmSign, setOpenConfirmSign] = React.useState(false)
  const [openSignProgressIndicator, setOpenSignProgressIndicator] = React.useState(false)
  const [continueWithErrors, setContinueWithErrors] = React.useState(false)
  const [disableButton, setDisableButton] = React.useState(false)
  const [joint, setJoint] = React.useState()
  const [openSuperUserBadgeConfirm, setOpenSuperUserBadgeConfirm] = React.useState(false)
  const [openLeadWarningDialog, setOpenLeadWarningDialog] = React.useState(false)
  const [listOfBadges, setListOfBadges] = React.useState([])
  const [multipleBadgeCondition, setMultipleBadgeCondition] = React.useState("")
  const [manuallyEnteredBadgePQS, setManuallyEnteredBadgePQS] = React.useState("")

  //const hideOQEsList = React.useRef([]);
  const [hideOQEsList, setHideOQEsList] = React.useState([]);

  const [hideSpecialOQECases, setHideSpecialOQECases] = React.useState([]);

  //State used just for regular CPJ kick scenarios where the user chooses code 06 - Other.  A comment is then required.
  const [checkForKickReasonOther, setCheckForKickReasonOther] = React.useState();
  const [oqesRequiringComment, setOqesRequiringComment] = React.useState([])
  const parentOQEsWithJSON = React.useRef(new Map());
  const [parentOQEsValues, setParentOQEsValues] = React.useState(new Map());
  const [defaultValues, setDefaultValues] = React.useState(new Map());
  const [parentOQEsDefaults, setParentOQEsDefaults] = React.useState(new Map());
  const disabledFields = React.useRef([]);

  const [numberOfLayers, setNumberOfLayers] = React.useState(0) //Number of LEAD Layers coming from service that gets layer counts from user entered OQE.
  const [loadingLeadLayers, setLoadingLeadLayers] = React.useState()
  const [specialJointF4Scenario, setSpecialJointF4Scenario] = React.useState()
  const [attachmentOQEs, setAttachmentOQEs] = React.useState([])

  const groupOQECollections = React.useRef([]); //Represents the number of collections that needs populating.  default to 0.
  const collectionsGenerated = React.useRef(0); //Represents the number of collections that needs populating.  default to 0.

  //  CGOLDM-1872  - added to support keeping track of user oqe events on collection items.  e.g VIS_UNBD_1 vs VIS_UNBD_2.  Since the oqe ids in the tables are not generic (VIS_UNBD) we need 
  //  to keep track of what parent collection record was last changed in order to update the correct child collection records.  
  const lastEventTriggered = React.useRef({ "collectionCount": null, "eventObject": null });

  const hiddenOQEIndex = React.useRef(100);

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
    if (correctiveSign === true) {
      getAllPendingPrevs();
    }
  }, []);

  React.useEffect(() => {
    // const dsls = determinSpecialLeadL6Scenario(relatedXREFS);
    (processType === LEADL6) && setSpecialJointF4Scenario(determinSpecialLeadL6Scenario(relatedXREFS));
  }, []);

  React.useEffect(() => {
    if (signatureType !== "Kick") {
      const fetchNumberOfLeadLayers = async () => {
        setLoadingLeadLayers(true);
        const leadLayerNumber = await getNumberOfLeadLayers(relatedXREFS, signatures, processType, errorMessages);
        setNumberOfLayers(leadLayerNumber);
        setLoadingLeadLayers(false);

        if (leadLayerNumber === 0) { // Zero returned from function indicates that there was a problem getting data. Close sign drawer and prevent further sign.
          openCloseSignDrawer();
        }
      }

      fetchNumberOfLeadLayers().catch(console.error);;
    }
  }, []);

  React.useEffect(() => {
    let i
    if (cpjRequiredOQEs) {
      for (i of cpjRequiredOQEs) {
        if (disabledFields.current.includes(i.oqe)) {
          //console.log("WE HAVE A DISABLED FIELD" + i.oqe)
          checkForDefault(i, true)
        }
        else {
          checkForDefault(i, false)
        }
      }
    }
  }, [parentOQEsValues]);

  const determineOqesToHideFromDesignData = () => {
    const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
    console.log("Exclusion VALUE is: " + exclusionValue)
    console.log(!exclusionValue)
    if (!exclusionValue) {
      setHideOQEsList(["IPV_INSP_SAT", "NDT_USED_EX_INSP"])
    }
    else if (exclusionValue) {
      setHideOQEsList(["NDT_USED"])
    }
  }

  const determineOqesToHideFromType = (routingType) => {
    const wsURL = `${MOBILE_ERS_BASE}/getPolyFirstLayerType/${xref}/${xrefSequence}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;

        console.log("RES FROM LAYER SERVICEE")
        console.log(res)

        if (routingType === "NQCI") {
          if (res === "HDPE" || res === "V") {
            setHideOQEsList(["RIGID_BOARD_INSTALLED", "PANEL_SURVEILLANCE_PERFORMED"])
          }
          else if (res === "BEAD") {
            setHideOQEsList(["BACKING_BAR_INSTALLED", "LAST_LAYER_CHAMFERED"])
          }
        }
        else if (routingType === "NQCE") {
          if (res === "HDPE" || res === "V") {
            setHideOQEsList(["VERIFIED_BEAD_TOTAL_THK"])
          }
          else if (res === "BEAD") {
            setHideOQEsList(["VERIFIED_HDPE_TOTAL_THK", "VERIFIED_PPC_TOTAL_THK"])
          }
        }
      })
      .catch(function (error) {
        console.log(error);
      });
  }

  const getOQEsWithAdditionalReqs = (oqes) => {

    {
      oqes.map((oqe, index) => {
        if (oqe.additionalRequirements) {
          console.log(collectionsGenerated.current)
          let json = JSON.parse(oqe.additionalRequirements)
          const oqeName = oqe.oqe

          if (json.attributeGroups) { //If json contains attributeGroups, we know it is a parent OQE
            // We need to capture this parent oqe value right from the start, since some components like radio buttons
            // are defaulted to "NO" we also need to see if any child oqe defaulting depends on that component
            if (json.defaultValue) {
              setParentOQEsValues(new Map(parentOQEsValues.set(oqeName, json.defaultValue)))
              setDefaultValues(new Map(defaultValues.set(oqeName, json.defaultValue)))
              let i
              for (i of json.attributeGroups) {
                if (i.action === "DEFAULT") {
                  let j
                  for (j of i.values) {
                    if (json.defaultValue === j) {
                      let k
                      for (k of i.childOQES) {
                        setDefaultValues(new Map(defaultValues.set(k, i.childDefault)))
                      }
                    }
                  }
                }
              }
            }
            parentOQEsWithJSON.current.set(oqeName, json) // set JSON or attribute groups? to map with oqe name
          }
          else {
            if (json.defaultValue) { // if this is just a child default value, then set it
              setDefaultValues(new Map(defaultValues.set(oqeName, json.defaultValue)))
            }
          }
        }
      }
      )
    }
    //setParentOQEs(map);
    return Promise.resolve()
  }


  const getAllPendingPrevs = () => {
    const allPendingPrevsJSONFormatted = [];

    const pendingSignChangeNumber = pendingSign ? pendingSign[0].signature.changeNumber : null;

    console.log("Pending Sign Change Number: " + pendingSignChangeNumber)

    //Filter out based on the current routing and if it is a Pending.
    const allPendingPrevs = signatures.filter(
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

    console.log("ALL PENDING PREVS " + allPendingPrevs);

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

  const handleSignRadioChoice = event => {

    const { name, value } = event.target;

    // alert(`Name ${name} Value: ${value}`);

    setSignatureType(value);
  };

  const clearTextField = componentID => {
    booleanSingleEntry[componentID] = null;
  };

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

        console.log("Current routing " + res[0].currentRouting)
        if (res[0].currentRouting === "NQCI" || res[0].currentRouting === "NQCE") {
          determineOqesToHideFromType(res[0].currentRouting)
        }
        if (processType === "LEADF4" && res[0].currentRouting === "CAULK JS VT INSP") {
          determineOqesToHideFromDesignData()
        }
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
        console.log(response.data.data);

        getOQEsWithAdditionalReqs(response.data.data).then(() => setCPJRequiredOQEs(response.data.data));
        //setCPJRequiredOQEs(response.data.data);

      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const addPolyTotalsAsOQEs = (totals, name, index, oqeCollections) => {

    const oqeRecord1 = {
      id: {
        signatureId: 0,
        counter1: index,
        xrefSeq: xrefSequence,
        xrefId: xref,
      },
      collectionName: currentRouting,
      displayName: `${name}T1`,
      name: `${name}T1`,
      value: totals.T1Display,
      oqeType: NORMAL_OQE
    };

    oqeCollections.push(oqeRecord1);

    index++

    const oqeRecord2 = {
      id: {
        signatureId: 0,
        counter1: index,
        xrefSeq: xrefSequence,
        xrefId: xref,
      },
      collectionName: currentRouting,
      displayName: `${name}T2`,
      name: `${name}T2`,
      value: totals.T2Display,
      oqeType: NORMAL_OQE
    };

    oqeCollections.push(oqeRecord2);

    index++

    const oqeRecord3 = {
      id: {
        signatureId: 0,
        counter1: index,
        xrefSeq: xrefSequence,
        xrefId: xref,
      },
      collectionName: currentRouting,
      displayName: `${name}T3`,
      name: `${name}T3`,
      value: totals.T3Display,
      oqeType: NORMAL_OQE
    };

    oqeCollections.push(oqeRecord3);

    index++

    return index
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

  const getOQESignForm = (infoCPJDetails) => {
    //If Kick is selected by user show only the kick OQEs
    if (signatureType === "Kick") {
      return (
        <>
          <Grid item xs={12}>
            <Grid container item xs={12} spacing={1}>
              {checkForKickReasonOther ? getKickReasonOtherComment() : null}
              {cpjRequiredOQEs.map((oqe, index) =>
                oqe.oqe.startsWith("KICKREASON") ? (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index, false)}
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
                !oqe.oqe.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) && (!hideOQEsList.includes(oqe.oqe)) &&
                (
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqe, index, false)}
                  </Grid>
                )
              )}
              {getAndShowCollectionMembers()}
            </Grid>
          </Grid>
        </>
      );
  };

  //Get and Show all Collection members in Sign Drawer
  const getAndShowCollectionMembers = () => {

    const collectionDisplay = []

    cpjRequiredOQEs.map((oqe, index) => {

      if (oqe.displayType === "COLLECTION") {
        const oqeCollectionMembers = getCollectionMembers(oqe.additionalRequirements);
        const oqeCollectionType = getCollectionType(oqe.additionalRequirements);

        //If the DB additionalRequirements field have any members map through each child member of the collection and display it correctly.
        console.log(oqe.oqe + " collection  contains " + oqeCollectionMembers.length + " members.")
        console.log("Collection Type: " + oqeCollectionType)  //Currently we have 2 for LEAD.  LAYERS and JOINTS.  LAYERS will be t he default.

        if (oqeCollectionType === "JOINTS") {  //Joint collections for LEAD depend on related xref service to provide the array of Joints

          const relatedJoints = getRelatedJoints(relatedXREFS);

          groupOQECollections.current = { "name": oqe.oqe, "oqeMembers": oqeCollectionMembers, "members": relatedJoints, "type": oqeCollectionType };

          collectionsGenerated.current = relatedJoints.length;
          relatedJoints.map((joint, jointIndex) => {
            jointIndex++ //Start at one
            collectionDisplay.push(
              <RelatedJointsDetailsDialog key={jointIndex + joint.joint} joint={joint.joint} jointIndex={jointIndex} oqeDisplayname={oqe.oqeDisplayname} relatedXREFS={relatedXREFS} />
            )

            //For Each member get the oqe DB record definition and display accordingly.
            oqeCollectionMembers.map((member, index) => {
              // console.log("Child OQE within Parent: " + member);
              const oqeTableRecord = cpjRequiredOQEs.filter(o => (o.oqe === member));

              const hideSpecialLeadCase = getHideSpecialLeadCase(joint, oqeTableRecord[0], specialJointF4Scenario);

              if (oqeTableRecord[0]) {  //Important to check this since if the DB collectionMembers list is not setup correctly with the children then could cause a crash!!
                if (!hideSpecialLeadCase) {
                  collectionDisplay.push(
                    // <Box border={1} >
                    <Grid key={jointIndex + index + member} item xs={12}>
                      {oqeFieldMap(oqeTableRecord[0], index, true, jointIndex)}
                    </Grid>
                    // </Box>
                  )
                }
              }
            })
          })

        } else {  //Default to LAYERS

          const layerMembers = getLayerMembers(numberOfLayers);

          groupOQECollections.current = { "name": oqe.oqe, "oqeMembers": oqeCollectionMembers, "members": layerMembers, "type": "LAYERS" };

          collectionsGenerated.current = layerMembers.length;

          layerMembers.map((layer, layerIndex) => {
            layerIndex++ //Start at one
            collectionDisplay.push(

              <Typography variant="h6" >
                {layer + ".  " + oqe.oqeDisplayname}
              </Typography>
            )

            //For Each member get the oqe DB record definition and display accordingly.
            oqeCollectionMembers.map((member, index) => {
              // console.log("Child OQE within Parent: " + member);
              const oqeTableRecord = cpjRequiredOQEs.filter(o => (o.oqe === member));

              if (oqeTableRecord[0]) {  //Important to check this since if the DB collectionMembers list is not setup correctly with the children then could cause a crash!!
                collectionDisplay.push(
                  <Grid key={index} item xs={12}>
                    {oqeFieldMap(oqeTableRecord[0], index, true, layerIndex)}
                  </Grid>
                )
              }
            })
          })
        }
      }
    })


    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            {collectionDisplay}
          </Grid>
        </Grid>
      </>
    )
  }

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
          label={"Dropdown Input Requires Comment."}
          defaultValue={""}
          fullWidth
          variant="outlined"
        />
      )
    }
  }


  //Check if any of the kick reasons are other and the kick reason other comments field was blank
  const emptyCommentOnOtherKickReason = (comment) => {
    let pass = false;

    const commentTrimmed = comment && comment.trim();  //Trim comment in case user typed in a bunch of spaces.
    if (commentTrimmed === "") {
      //Previously selected Kick Reasons before current selection is set.
      let kr1 = document.getElementById("KICKREASON1").value;
      let kr2 = document.getElementById("KICKREASON2").value;
      let kr3 = document.getElementById("KICKREASON3").value;

      if (kr1.includes("Other") || kr2.includes("Other") || kr3.includes("Other")) {
        pass = true;
      }
    }

    return pass;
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
      return null;
    }
    // else{
    //   notify(`Other Kick Reason (Code 06) requires that you type in a reason in the comments.`)
    // }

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

  //Function to handle setting any previous oqe value for BOOLEAN_SINGLE_ENTRY.  Only needed for AUE and not regular signs.
  const handleBSE_AUE_PreviousValue = (id, previousOQEValue) => {
    const booleanSingleEntryCopy = { ...booleanSingleEntry };
    booleanSingleEntryCopy[id] = previousOQEValue;
    setBooleanSingleEntry(booleanSingleEntryCopy);
  };

  const getOQEPendingPreviousValues = find_OQE_ID => {
    const previousOQEs = pendingSign ? pendingSign[0].oqesCollection : null;

    const matchingOQE = previousOQEs
      ? previousOQEs.filter(oqe => oqe.name === find_OQE_ID)
      : null;

    const matchingOQEValue = matchingOQE[0] ? matchingOQE[0].value : null;

    console.log("FIND OQE ID: " + find_OQE_ID + " Value=" + matchingOQEValue);

    return matchingOQEValue;
  };

  const getOQECollectionPendingPreviousValues = (find_OQE_ID, collectionCount) => {
    const previousOQEs = pendingSign ? pendingSign[0].oqesCollection : null;

    // The way we write OQEs to the collections table, we add an _1, _2, _3, etc to the end of the name depending on the collectionCount
    // in order to get a match, we have to append that to the end of the oqe name here
    const oqeIdWithCounter = find_OQE_ID + "_" + collectionCount

    const matchingOQE = previousOQEs
      ? previousOQEs.filter(oqe => oqe.name === oqeIdWithCounter)
      : null;

    const matchingOQEValue = matchingOQE[0] ? matchingOQE[0].value : null;

    console.log("FIND OQE ID: " + oqeIdWithCounter + " Value=" + matchingOQEValue);

    return matchingOQEValue;
  }

  const removeFieldFromArray = (array, value) => {
    const index = array.indexOf(value);
    if (index > -1) {
      array.splice(index, 1);
    }

  }

  const collectionDisableBasedOnAddReqs = (oqe, childMember, collectionCount) => {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements)
      const parentOQEName = json.parentOQE
      if (parentOQEName) {
        const parentJson = parentOQEsWithJSON.current.get(parentOQEName)

        const attributeGroups = parentJson.attributeGroups ? parentJson.attributeGroups : null

        if (attributeGroups) {

          let enableFound = false
          let i
          let validValues
          for (i of attributeGroups) {
            const action = i.action

            if (action === "ENABLE") {
              enableFound = true
              const childOQEs = i.childOQES
              //console.log("CHILD OQES")
              //console.log(i)
              //console.log(childOQEs)
              let j
              for (j of childOQEs) {
                if (j === oqe.oqe) {
                  validValues = i.values
                }
              }
            }
          }

          if (enableFound === true) {
            let k
            for (k of validValues) {

              const parentOQENameWithCollectionCount = `${parentOQEName}_${collectionCount}`

              const value = parentOQEsValues.get(parentOQENameWithCollectionCount)

              console.log("parentOQEName: " + parentOQENameWithCollectionCount)
              console.log(parentOQEsWithJSON.current)
              console.log("OQE: " + oqe.oqe)
              console.log("ChildMember: " + childMember)
              console.log("CollectionCount: " + collectionCount)
              //console.log("valid value / value")
              //console.log(k + " / " + value)

              if (k === value) {
                //console.log("found a valid value")
                // enable field

                removeFieldFromArray(disabledFields.current, oqe.oqe)
                return false
              }
            }
            // disable the field, no valid values
            // also return the field to default

            disabledFields.current.push(oqe.oqe)
            return true
          }
          else {//in this case the parent has attribute groups, but none of them are the enable/disable type

            removeFieldFromArray(disabledFields.current, oqe.oqe)
            return false
          }
        }
      }
    }
    // keep field enabled, this oqe doesnt need to look at enable/disable logic since it has no additional requirements
    removeFieldFromArray(disabledFields.current, oqe.oqe)
    return false
  }

  const disableBasedOnAdditionalReqs = (oqe, childMember, collectionCount) => {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements)
      const parentOQEName = json.parentOQE
      // const defaultValue = json.defaultValue

      //console.log("MAPPPP")
      //console.log(parentOQEsWithJSON.current)
      if (parentOQEName) {
        //console.log("parentOQEName: " + parentOQEName)
        const parentJson = parentOQEsWithJSON.current.get(parentOQEName)

        const attributeGroups = parentJson.attributeGroups ? parentJson.attributeGroups : null

        if (attributeGroups) {

          let enableFound = false
          let i
          let validValues
          for (i of attributeGroups) {
            const action = i.action

            if (action === "ENABLE") {
              enableFound = true
              const childOQEs = i.childOQES
              //console.log("CHILD OQES")
              //console.log(i)
              //console.log(childOQEs)
              let j
              for (j of childOQEs) {
                if (j === oqe.oqe) {
                  validValues = i.values
                }
              }
            }
          }

          if (enableFound === true) {
            let k
            for (k of validValues) {
              const value = parentOQEsValues.get(parentOQEName)

              //console.log("valid value / value")
              //console.log(k + " / " + value)

              if (k === value) {
                //console.log("found a valid value")
                // enable field

                removeFieldFromArray(disabledFields.current, oqe.oqe)
                return false
              }
            }
            // disable the field, no valid values
            // also return the field to default

            disabledFields.current.push(oqe.oqe)
            return true
          }
          else {//in this case the parent has attribute groups, but none of them are the enable/disable type

            removeFieldFromArray(disabledFields.current, oqe.oqe)
            return false
          }
        }
      }
    }
    // keep field enabled, this oqe doesnt need to look at enable/disable logic since it has no additional requirements
    removeFieldFromArray(disabledFields.current, oqe.oqe)
    return false
  }

  const checkForDefault = (oqe, isDisabled) => {
    if (isDisabled) {
      if (oqe.additionalRequirements) {
        const json = JSON.parse(oqe.additionalRequirements)
        const defaultValue = json.defaultValue
        setDefaultValues(new Map(defaultValues.set(oqe.oqe, defaultValue)))
      }
    }
    else {
      if (oqe.additionalRequirements) {
        const json = JSON.parse(oqe.additionalRequirements)
        const parentOQEName = json.parentOQE
        if (parentOQEName) {
          //console.log("parentOQEName: " + parentOQEName)
          //console.log(parentOQEsDefaults)
          if (parentOQEsDefaults.has(parentOQEName)) {
            const parentJson = parentOQEsWithJSON.current.get(parentOQEName)

            const attributeGroups = parentJson.attributeGroups ? parentJson.attributeGroups : null

            if (attributeGroups) {

              let i
              for (i of attributeGroups) {
                let validValues
                const action = i.action
                const childDefault = i.childDefault

                if (action === "DEFAULT") {
                  const childOQEs = i.childOQES
                  //console.log("CHILD OQES")
                  //console.log(i)
                  //console.log(childOQEs)
                  let j
                  for (j of childOQEs) {
                    if (j === oqe.oqe) {
                      validValues = i.values
                    }
                  }
                }
                if (validValues) {
                  let k
                  for (k of validValues) {
                    const value = parentOQEsValues.get(parentOQEName)

                    //console.log("valid value / value")
                    //console.log(k + " / " + value)

                    if (k === value) {
                      //console.log("found a valid value")
                      //console.log("child default is " + childDefault)
                      //console.log("BEFOREEE PARENTOQES")
                      //console.log(parentOQEsDefaults)
                      // enable field
                      setDefaultValues(new Map(defaultValues.set(oqe.oqe, childDefault)))
                      //defaultValues.current.set(oqe.oqe, childDefault)
                      const map = new Map(parentOQEsDefaults)
                      map.delete(parentOQEName)
                      //console.log(map)
                      setParentOQEsDefaults(new Map(map))
                      //parentOQEsDefaults.delete(parentOQEName)
                      //console.log("AFTERRR PARENTOQES")
                      //console.log(parentOQEsDefaults)
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  const requiredShimBasedPreviousRouting = (oqeRecord) => {
    let shimInstalled = ""

    if (oqeRecord.oqe === "INSP_OF_SHIM") {
      for (let i = 0; i < signatures.length; i++) {
        //Need to account for P (Prevs) as well from CC.  Whether S or P there should always be at most one valid un kicked record else it is in a corrupted state.
        if ((signatures[i].signature.signType === "S" || signatures[i].signature.signType === "P") && signatures[i].signature.kicked === null && signatures[i].signature.routingType === "SHT LAND RTI") {
          const oqes = signatures[i].oqesCollection
          for (let j = 0; j < oqes.length; j++) {
            if (oqes[j].name.includes("SHIM_INSTALLED")) {
              console.log("FOUND SHIM INSTALLED")
              shimInstalled = oqes[j].value
            }
          }

        }
      }
    }

    if (shimInstalled === "YES") {
      return true
    }
    else {
      return false
    }

  }

  const checkForCorrectiveSignAdditionalReqs = (oqe) => {
    let disableOQE = false;

    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements)
      if (json.disableForCorrective) {
        if (json.disableForCorrective == true) {
          disableOQE = true
        }
      }
    }

    return disableOQE
  }

  //For LEAD childMember and collectionCount are added for parent/child collection relationships defined in JSON Additional Requirements field
  const oqeFieldMap = (oqeRecord, index, childMember, collectionCount) => {

    // console.log(oqeRecord);
    let previousOQEValue
    if (correctiveSign === true) {
      // if it is not a child member, get the OQEs from the SIGNATURE_OQE table
      if (!childMember) {
        previousOQEValue = getOQEPendingPreviousValues(oqeRecord.oqe);
      }
      // if it is a child member, get the OQEs from the SIGNATURE_OQES collection table
      else {
        previousOQEValue = getOQECollectionPendingPreviousValues(oqeRecord.oqe, collectionCount);
      }
    }

    //Check the oqe displayType and display accordingly. 5 types currently defined in Paperless ROUTING_TYPE_OQEs table
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped
    //  7.  COLLECTION - Added Nov 2021 as part of Shielding LEAD requirements.  If a COLLECTION type is seen then child member list will be gathered and displayed based on same patter in table for OQE definitions.

    let requiredTextFieldRed = false

    let displayOQE = null;

    const disableBasedOnAdditionalReqsBoolean = childMember ? collectionDisableBasedOnAddReqs(oqeRecord, childMember, collectionCount) : disableBasedOnAdditionalReqs(oqeRecord, childMember, collectionCount)

    let disableForCorrectiveSign = false;

    if (correctiveSign === true) {
      disableForCorrectiveSign = checkForCorrectiveSignAdditionalReqs(oqeRecord)
    }

    if (requiredShimBasedPreviousRouting(oqeRecord)) {
      requiredTextFieldRed = true;
    }

    let label
    if (oqeRecord.oqeRequired === "Y" && disableBasedOnAdditionalReqsBoolean === false) { // if the field is required and not disabled
      label = oqeRecord.oqeDisplayname + " *"
      requiredTextFieldRed = true;
    }
    else {
      label = oqeRecord.oqeDisplayname
    }

    //Handle special case currently only seen on FINAL NDT Disposition Date where TEXTFIELD needs to be date formatted MM/DD/YYYY
    let specialDisplayType;
    let defaultTodaysDate;
    if (oqeRecord.displayType2 === "DATE") {
      specialDisplayType = "date"
      defaultTodaysDate = new Date().toISOString().slice(0, 10);  //MUI TextField defaultValue needs to be in this specific format to work properly
    }

    const childsHasParent = getChildsParent(oqeRecord.additionalRequirements);

    const uniqueOQEName = childMember ? (oqeRecord.oqe + "_" + collectionCount) : oqeRecord.oqe; //If this is a childMember OQE then the UI component needs to be tagged with count/layer to make it unique.

    if (childsHasParent.length > 0 && !childMember) {
      // console.log("Child OQE recognized, do not treat as regular OQE record: " + JSON.stringify(oqeRecord.oqe))
    }
    else if (oqeRecord.displayType === "ATTACHMENT") {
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
          id={uniqueOQEName}
          label={label}
          oqeMaxSize={oqeRecord.maxLength}
          correctiveSign={correctiveSign}
          previousOQEValue={previousOQEValue}
          oqeRecordValue={oqeRecord.value}
          specialDisplayType={specialDisplayType}
          defaultTodaysDate={defaultTodaysDate}
          requiredTextFieldRed={requiredTextFieldRed}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false} //if disable for additional reqs or disable for corrective sign are true then pass in true, else, pass in false
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          collectionCount={collectionCount}
          originalID={oqeRecord.oqe}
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
          requiredTextFieldRed={requiredTextFieldRed}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false}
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
          required={oqeRecord.oqeRequired}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={disableBasedOnAdditionalReqsBoolean ? false : oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          previousOQEValue={previousOQEValue}
          processType={processType}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false}
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          collectionCount={collectionCount}
          originalID={oqeRecord.oqe}
          lastEventTriggered={lastEventTriggered}
        />
      );
    } else if (oqeRecord.displayType === "DROPDOWN") {
      displayOQE = (
        <SignDropDownInput
          requiredTextFieldRed={requiredTextFieldRed}
          id={uniqueOQEName}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={disableBasedOnAdditionalReqsBoolean ? false : requiredShimBasedPreviousRouting(oqeRecord) ? "Y" : oqeRecord.oqeRequired} //required shim function is for INSP_OF_SHIM, it should only be required if shim is YES on previous routing
          oqeMaxSize={oqeRecord.maxLength}
          disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
          setHideSpecialOQECases={setHideSpecialOQECases}
          setCheckForKickReasonOther={setCheckForKickReasonOther}
          infoCPJDetails={infoCPJDetails}
          previousOQEValue={previousOQEValue}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false}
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
          requiredTextFieldRed={requiredTextFieldRed}
          id={uniqueOQEName}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          oqeDetails={oqeRecord.oqeDetails}
          oqeRequired={disableBasedOnAdditionalReqsBoolean ? false : oqeRecord.oqeRequired}
          oqeMaxSize={oqeRecord.maxLength}
          disableTextField={false}
          setCheckForKickReasonOther={setCheckForKickReasonOther}
          previousOQEValue={previousOQEValue}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false}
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
      let label
      if (oqeRecord.oqeRequired === "Y") {
        label = oqeRecord.oqeDisplayname + " *"
      }
      else {
        label = oqeRecord.oqeDisplayname
      }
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
    } else if (oqeRecord.displayType === "DISPLAY") {
      //grab the data value that needs to be displayed based on the oqe name
      let diplayOQEValue = 0
      if (uniqueOQEName.includes("NUMBER_OF_LAYERS")) {
        if (numberOfLayers && numberOfLayers !== undefined && numberOfLayers !== null) {
          diplayOQEValue = numberOfLayers
        }
      }

      displayOQE = (
        // <ShowDisplayOQE
        //   id={uniqueOQEName}
        //   label={label}
        //   value={diplayOQEValue}
        //   specialDisplayType={specialDisplayType}
        //   defaultTodaysDate={defaultTodaysDate}
        //   requiredTextFieldRed={requiredTextFieldRed}S
        //   parentOQEsValues={parentOQEsValues}
        //   setParentOQEsValues={setParentOQEsValues}
        //   parentOQEsWithJSON={parentOQEsWithJSON}
        //   disableComponent={disableBasedOnAdditionalReqsBoolean ? true : disableForCorrectiveSign ? true : false}
        //   defaultValues={defaultValues}
        //   setDefaultValues={setDefaultValues}
        //   parentOQEsDefaults={parentOQEsDefaults}
        //   setParentOQEsDefaults={setParentOQEsDefaults}
        // />
        <SignTextField
          id={uniqueOQEName}
          label={label}
          oqeMaxSize={oqeRecord.maxLength}
          correctiveSign={correctiveSign}
          previousOQEValue={previousOQEValue}
          oqeRecordValue={diplayOQEValue}
          specialDisplayType={specialDisplayType}
          defaultTodaysDate={defaultTodaysDate}
          requiredTextFieldRed={requiredTextFieldRed}
          parentOQEsValues={parentOQEsValues}
          setParentOQEsValues={setParentOQEsValues}
          parentOQEsWithJSON={parentOQEsWithJSON}
          disableComponent={true} //this is a display OQE, it is always disabled
          defaultValues={defaultValues}
          setDefaultValues={setDefaultValues}
          parentOQEsDefaults={parentOQEsDefaults}
          setParentOQEsDefaults={setParentOQEsDefaults}
          collectionCount={collectionCount}
          originalID={oqeRecord.oqe}
        />
      );
    }


    return displayOQE;
  };

  const executeSign = () => {
    setDisableButton(true)
    if (signatureType === "SAT" || signatureType === "Partial") {
      executeRegularSign();
    }
    else if (signatureType === "Kick") {
      executeKickSign();
    }
  };

  const createCollectionParentRecords = (oqeCollections) => {

    const collectionData = groupOQECollections.current;
    const oqeMembers = JSON.stringify(collectionData.oqeMembers);
    const collectionName = collectionData.name;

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

  const executeRegularSign = () => {
    const oqeCollections = [];

    let specialCondition = "NONE";
    let signDetails = "Regular"
    let comment = document.getElementById("Comment").value.toUpperCase()
    let thicknessIndex = 0

    let exclusionInspection = false

    cpjRequiredOQEs.map((oqe, index) => {

      //If the record is a collection child then create it for new collection Signature_OQES table
      const childsParent = getChildsParent(oqe.additionalRequirements);

      const isChildMemberOQE = childsParent.length > 0 ? true : false;

      let name = oqe.oqe; //Default oqe name/id.  This needs to be unique for the DB entries. Normally this is good but with the introduction of LEAD Child Member OQEs we need to append a layer/collection count # to make it unique.


      console.log(groupOQECollections.current);

      if (isChildMemberOQE) {

        // console.log(JSON.parse(jointCollection.current));

        const collectionData = groupOQECollections.current;
        // for (let collectionCount = 1; collectionCount <= collectionsGenerated.current; collectionCount++) {
        collectionData.members && collectionData.members.map((member, memberIndex) => {

          const memberName = member.joint ? member.joint : member;

          const countCollection = memberIndex + 1;
          name = oqe.oqe + "_" + countCollection;

          const hideSpecialLeadCase = getHideSpecialLeadCase(member, oqe, specialJointF4Scenario);


          if (!hideSpecialLeadCase && !name.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) && (!hideOQEsList.includes(name))) {
            let value = "";

            //This is a boolean radio button option.  It should yes or no.  If we get here check for empty and set value to No if so.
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

            if (oqe.oqeRequired === "Y" || requiredShimBasedPreviousRouting(oqe)) {  //Pass Special Case Check needed to skip this error message when needed for special cases like FRAME_COMP_LVL_CLOCK
              if (value === "" || (value && value.trim().length === 0)) {
                //the required oqe value is empty. Create an error
                errorMessages.current.push(name + " is a required field. It cannot be left blank.")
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
            const oqeCollectionRecord = {
              id: {
                signatureId: 0,
                counter1: countCollection,
                counter2: index,
                xrefSeq: xrefSequence,
                xrefId: xref,
              },
              collectionName: childsParent + "=)" + memberName,
              displayName: oqe.oqeDisplayname,
              name: name,
              value: value,
              oqeType: CHILD_OQE
            };

            oqeCollections.push(oqeCollectionRecord)

            if (oqe.additionalRequirements) {
              const json = JSON.parse(oqe.additionalRequirements)
              const allowNo = json.allowNo
              const allowOverride = json.superUserOverride
              if (allowNo === false && value === "NO" && signatureType !== "Partial") {
                errorMessages.current.push(oqe.oqeDisplayname + " cannot be NO.")
                if (allowOverride === false) {
                  setSuperuserStop(true)
                }
              }
            }

          }
        })
      } else {

        if (!name.startsWith("KICKREASON") && (!hideOQEs(oqe, infoCPJDetails)) && (!hideOQEsList.includes(name))) {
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
          } else if (
            booleanSingleEntry[name] &&
            oqe.displayType === "BOOLEAN_SINGLE_ENTRY"
          ) {
            // alert(booleanSingleEntry[name]);
            value = booleanSingleEntry[name];
          } else {
            value = document.getElementById(oqe.oqe)
              ? document.getElementById(oqe.oqe).value
              : "";

            value && (value = value.toUpperCase())  //If value is valid then uppercase it
          }

          if (!isChildMemberOQE && oqe.oqeRequired === "Y" && passSpecialCaseCheck(oqe, hideSpecialOQECases) && !hideOQEs(oqe, infoCPJDetails) && disableBasedOnAdditionalReqs(oqe) === false) {  //Pass Special Case Check needed to skip this error message when needed for special cases like FRAME_COMP_LVL_CLOCK
            if (value === "" || (value && value.trim().length === 0)) {
              //the required oqe value is empty. Create an error
              errorMessages.current.push(oqe.oqeDisplayname + " is a required field. It cannot be left blank.")
              setSuperuserStop(true)
            }

          }

          if (oqe.additionalRequirements) {
            const json = JSON.parse(oqe.additionalRequirements)
            const allowNo = json.allowNo
            const allowOverride = json.superUserOverride
            if (allowNo === false && value === "NO" && signatureType !== "Partial") {
              errorMessages.current.push(oqe.oqeDisplayname + " cannot be NO.")
              if (allowOverride === false) {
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
          else if (oqe.routingType === "PLY LAYER" && oqe.oqe === "LAST_LAYER" && !(signatureType === "Partial")) {
            if (value === "YES") {
              specialCondition = "FINAL_LAYER=YES";
            }
            else if (value === "NO") {
              specialCondition = "FINAL_LAYER=NO";
            }
          }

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

          // On corrective signs, the playthrough logic will not work unless we know what the stoplight status is
          // If we are on a PLY PRE sign, the stoplight status service will return NA, so we need to set it here
          if (correctiveSign === true && oqe.routingType === "PLY PRE" && oqe.oqe === "POLY_STOPLIGHT_STATUS") {
            stopLightStatus = value;
          }
          value ? value : (value = " "); //Value cannot be null when inserted into the table.
          console.log(`Signing ${name}=${value}`);

          //**** Each unique COLLECTION OQE record Payload setup below and pushed to array to be sent to ExecuteSign Service */
          const oqeCollectionRecord = {
            id: {
              signatureId: 0,
              counter1: index,
              xrefSeq: xrefSequence,
              xrefId: xref,
            },
            collectionName: currentRouting,
            displayName: oqe.oqeDisplayname,
            name: name,
            value: value,
            oqeType: NORMAL_OQE
          };

          !name.includes("_COLLECTION") && oqeCollections.push(oqeCollectionRecord);

          thicknessIndex++
        }
      }

    });

    //Create the collection joint/layer signature oqes records if neeeded
    createCollectionParentRecords(oqeCollections);
    if (oqesRequiringComment.length>0 && comment.trim() === "") {
      //
      errorMessages.current.push("A comment is required for the oqes you have selected.")
      setSuperuserStop(true)
    }
    if (processType === POLY) {
      if (cpjRequiredOQEs[0].routingType === "PLY PRE") {
        for (let i = 0; i < oqeCollections.length; i++) {
          if (oqeCollections[i].name.includes("AVAILABLE_POLY_DEPTH")) {
            const number = oqeCollections[i].name.slice(-1)
            if (number !== "H") {
              validatePolyDepth(oqeCollections[i].value, number, bayDesignReqs, errorMessages)
            }
          }
        }
      } else if (cpjRequiredOQEs[0].routingType === "PLY LAYER") {
        let thickness1 = 0
        let thickness2 = 0
        let thickness3 = 0
        let washerLayer = false
        let finalLayer = false
        for (let i = 0; i < oqeCollections.length; i++) {
          switch (oqeCollections[i].name) {
            case "LAYER_THICKNESS1":
              thickness1 = convertStringToNumber(oqeCollections[i].value)
              break
            case "LAYER_THICKNESS2":
              thickness2 = convertStringToNumber(oqeCollections[i].value)
              break
            case "LAYER_THICKNESS3":
              thickness3 = convertStringToNumber(oqeCollections[i].value)
              break
            case "WASHER_LAYER":
              if (oqeCollections[i].value === "YES") {
                washerLayer = true
              }
              break
            case "LAST_LAYER":
              if (oqeCollections[i].value === "YES") {
                finalLayer = true
              }
              break
          }
        }
        validateLayerMaxThickness(thicknessSummaryData.overallTotal, thickness1, thickness2, thickness3, bayDesignReqs, errorMessages)
        if (finalLayer) {
          validateNumberOfWasherLayers(thicknessSummaryData.layers, washerLayer, bayDesignReqs, errorMessages)
        }
      } else if (cpjRequiredOQEs[0].routingType === "NQCI" || cpjRequiredOQEs[0].routingType === "NQCE") {
        validateTotalThickness(thicknessSummaryData.overallTotal, bayDesignReqs, errorMessages)

        thicknessIndex = addPolyTotalsAsOQEs(thicknessSummaryData.overallTotal, "OverallTotal", thicknessIndex, oqeCollections)
        thicknessIndex = addPolyTotalsAsOQEs(thicknessSummaryData.HDPETotal, "HDPETotal", thicknessIndex, oqeCollections)
        thicknessIndex = addPolyTotalsAsOQEs(thicknessSummaryData.PPCTotal, "PPCTotal", thicknessIndex, oqeCollections)
        thicknessIndex = addPolyTotalsAsOQEs(thicknessSummaryData.beadsTotal, "BeadTotal", thicknessIndex, oqeCollections)
      }
    }
    const leadRoutingsWithThickness = [PIP_VT_INSP_P1, SHT_LAND_VT_INSP_L3, "BURN JS VT INSP", CAULK_JS_VT_INSP_C4, SHEET_FAB_VT_INSP_F1]
    if (processType.startsWith("LEAD") && leadRoutingsWithThickness.includes(currentRouting)) {
      let totalThickness = 0
      let totalFound = false
      for (let i = 0; i < oqeCollections.length; i++) {
        if (oqeCollections[i].name === "THICKNESS") {
          totalThickness = convertStringToNumber(oqeCollections[i].value)
          totalFound = true
          break
        }
      }
      let collectionIndex = 1
      let collectionComparitor = "THICKNESS_" + collectionIndex
      if (!totalFound) {
        for (let j = 0; j < oqeCollections.length; j++) {
          if (oqeCollections[j].name === "THICKNESS" || oqeCollections[j].name === collectionComparitor) {
            totalThickness += convertStringToNumber(oqeCollections[j].value)
            collectionIndex++
            collectionComparitor = "THICKNESS_" + collectionIndex
          }
        }

        const oqeRecord = {
          id: {
            signatureId: 0,
            counter1: thicknessIndex,
            xrefSeq: xrefSequence,
            xrefId: xref,
          },
          collectionName: currentRouting,
          displayName: "Total Thickness",
          name: "TOTAL_THICKNESS",
          value: totalThickness,
          oqeType: NORMAL_OQE
        };

        oqeCollections.push(oqeRecord);
        thicknessIndex++
      }

      let leadThickness = 0
      const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXREFS)
      const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXREFS)
      if (relatedP1.length > 0 || processType === LEADP1) {
        if (bayDesignReqs.leadInstallReq.castLeadThickness) {
          leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.castLeadThickness)
        }
        else {
          errorMessages.current.push("Cast Lead Thickness not found in bay data for xref.")
        }
      }
      else if (relatedF1.length > 0 || processType === LEADF1) {
        if (bayDesignReqs.leadInstallReq && bayDesignReqs.leadInstallReq.teAlloyLeadThickness) {
          leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.teAlloyLeadThickness)
        }
        else {
          errorMessages.current.push("TE Alloy Lead Thickness not found in bay data for xref.")
        }
      }

      let tolerance = 0.0625
      if (numberOfLayers && numberOfLayers > 1) {
        tolerance = 0.125
      }
      if (totalThickness < leadThickness) {
        //error lead is less than the required thickness
        errorMessages.current.push("Total entered lead thickness is less than the required lead thickness for this bay. Total entered thickness is " + totalThickness + " and the required thickness is " + leadThickness)
      }
      else if (totalThickness > leadThickness + tolerance) {
        errorMessages.current.push("Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is " + totalThickness + " and the max thickness is " + (leadThickness + tolerance))
      }
    }

    //If there is an exclusion value then we want to transition to PIP IV using this
    //special condition, if there is no exclusion value then transition to PIP UT
    if ((processType === "LEADP1" && currentRouting === "PIP TRADE RTI") || (processType === "LEADB4" && currentRouting === "BURN JS RTI")) {
      const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
      if (exclusionValue) {
        exclusionInspection = true
      }
    }

    if (signatureType === "Partial" && comment.trim() === "") {
      errorMessages.current.push("A comment is required for partial signs")
      setSuperuserStop(true)
    }

    let allAdminUpdatePendingRecords = []

    if (correctiveSign === true) {
      allAdminUpdatePendingRecords = getAllPendingPrevs();
    }


    const joint = new SignPolyLeadJoint(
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
      oqeCollections,
      allAdminUpdatePendingRecords,
      handleSubmit,
      openCloseSignDrawer,
      errorMessages,
      warningMessages,
      setSuperuserStop,
      openOverride,
      setOpenOverride,
      openConfirmSign,
      setOpenConfirmSign,
      continueWithErrors,
      setContinueWithErrors,
      signDetails,
      signatures,
      dxcNextJob,
      dxcCPJStatus,
      foremanCode,
      leadTrade,
      workOrder,
      setOpenSignProgressIndicator,
      stopLightStatus,
      bayDesignReqs,
      ersRoutings,
      openSuperUserBadgeConfirm,
      setOpenSuperUserBadgeConfirm,
      setListOfBadges,
      multipleBadgeCondition,
      setMultipleBadgeCondition,
      setOpenLeadWarningDialog,
      ebGatherAllData,
      infoCPJDetails,
      exclusionInspection,
      correctiveSign,
      attachmentOQEs
    );



    setJoint(joint);

    joint.executeSign();

  };

  const executeKickSign = condition => {
    const oqeCollections = [];
    let specialCondition = condition ? condition : "NONE";
    let signDetails = "Regular"

    let exclusionInspection = false

    cpjRequiredOQEs.map((oqe, index) => {
      const name = oqe.oqe;

      if (name.startsWith("KICKREASON")) {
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
        const oqeCollectionRecord = {
          id: {
            signatureId: 0,
            counter1: index,
            xrefSeq: xrefSequence,
            xrefId: xref,
          },
          collectionName: `Kick ${currentRouting}`,
          displayName: oqe.oqeDisplayname,
          name: name,
          value: value,
          oqeType: NORMAL_OQE
        };

        oqeCollections.push(oqeCollectionRecord)
      }
    });

    //If there is no exclusion value then we want to kick back to PIP TRADE RTI using this
    //special condition, if there is an exclusion value then we kick back to PIP IV
    if ((processType === "LEADP1" && currentRouting === "PIP VT INSP") || (processType === "LEADB4" && currentRouting === "BURN JS VT INSP")) {
      const exclusionValue = bayDesignReqs.leadInstallReq.exclusionInspPanelSide
      if (exclusionValue) {
        specialCondition = "PANEL_EXCLUSION_YES"
        exclusionInspection = true
      }
    }

    console.log(
      `About to Kick Sign: ${oqeCollections.length}  ${oqeCollections}`
    );

    let comment = document.getElementById("KICK_OTHER_COMMENT") ? document.getElementById("KICK_OTHER_COMMENT").value.toUpperCase() : "";

    //Check if the user left the comments field blank generate error message if true
    emptyCommentOnOtherKickReason(comment) && errorMessages.current.push("Other Kick Reason (Code 06) requires that you type in a reason in the comments.")

    const joint = new SignPolyLeadJoint(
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
      oqeCollections,
      [], //Regular Sign, pass in empty array of admin update prevs/kicks
      handleSubmit,
      openCloseSignDrawer,
      errorMessages,
      warningMessages,
      setSuperuserStop,
      openOverride,
      setOpenOverride,
      openConfirmSign,
      setOpenConfirmSign,
      continueWithErrors,
      setContinueWithErrors,
      signDetails,
      signatures,
      dxcNextJob,
      dxcCPJStatus,
      foremanCode,
      leadTrade,
      workOrder,
      setOpenSignProgressIndicator,
      stopLightStatus,
      bayDesignReqs,
      ersRoutings,
      openSuperUserBadgeConfirm,
      setOpenSuperUserBadgeConfirm,
      setListOfBadges,
      multipleBadgeCondition,
      setMultipleBadgeCondition,
      setOpenLeadWarningDialog,
      ebGatherAllData,
      infoCPJDetails,
      exclusionInspection,
      correctiveSign,
      attachmentOQEs
    );

    joint.executeSign();
  };

  const checkForLayerRouting = () => {
    if (currentRouting === "PLY LAYER" || currentRouting === "PLY CHECK") {
      return (
        <Typography variant="body1" className={classes.signHeader}>
          {"CURRENT LAYER: " + currentLayer}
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
          inputProps={{ style: { textTransform: "uppercase" }, maxLength: 50 }}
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

        {correctiveSign === true ? (
          <Typography className={classes.correctiveSignHeader}>
            {currentRouting} - Corrective Sign Editorial
        </Typography>
        ) : (
            <Typography variant="h6" className={classes.signHeader}>
              {currentRouting}
            </Typography>
          )
        }


        {checkForLayerRouting()}

        {loadingLeadLayers ? <ProgressIndicator message={"Loading Number of Lead Layers"} /> : getOQESignForm(infoCPJDetails)}

      </Container>


      {/* The below ordering of popups matter.  Only change around if required */}
      {openSuperUserBadgeConfirm ? (<ConfirmBadgePopUp listOfBadges={listOfBadges} openSuperUserBadgeConfirm={openSuperUserBadgeConfirm} setOpenSuperUserBadgeConfirm={setOpenSuperUserBadgeConfirm} setDisableButton={setDisableButton} setOpenOverride={setOpenOverride} setOpenConfirmSign={setOpenConfirmSign} errorMessages={errorMessages} warningMessages={warningMessages} multipleBadgeCondition={multipleBadgeCondition} joint={joint} setManuallyEnteredBadgePQS={setManuallyEnteredBadgePQS} signType={signatureType} signatures={signatures} />) : null}
      {openOverride ? (<WarningOverride errorMessages={errorMessages} warningMessages={warningMessages} isSuperuser={isCPJSuperUser} superuserStop={superuserStop} setSuperuserStop={setSuperuserStop} openOverride={openOverride} setOpenOverride={setOpenOverride} setContinueWithErrors={setContinueWithErrors} joint={joint} setDisableButton={setDisableButton} processType={processType} setOpenConfirmSign={setOpenConfirmSign} />) : null}
      {openConfirmSign ? (<ConfirmSignPopUp
        processType={processType}
        userInfo={userInfo}
        openConfirmSign={openConfirmSign}
        setOpenConfirmSign={setOpenConfirmSign}
        joint={joint}
        setDisableButton={setDisableButton}
        multipleBadgeCondition={multipleBadgeCondition}
        manuallyEnteredBadgePQS={manuallyEnteredBadgePQS} />) : null}

      {openSignProgressIndicator ? (<SignProgressIndicator
        processType={processType}
        userInfo={userInfo}
        openSignProgressIndicator={openSignProgressIndicator}
        setOpenConfirmSign={setOpenConfirmSign}
      />) : null}
      {bayDesignReqs && openLeadWarningDialog ?
        (
          <LeadExclusionWarning
            userInfo={userInfo}
            processType={processType}
            currentRouting={currentRouting}
            openLeadWarningDialog={openLeadWarningDialog}
            setOpenLeadWarningDialog={setOpenLeadWarningDialog}
            bayDesignReqs={bayDesignReqs}
          />
        ) : null}

    </div>
  );
}
