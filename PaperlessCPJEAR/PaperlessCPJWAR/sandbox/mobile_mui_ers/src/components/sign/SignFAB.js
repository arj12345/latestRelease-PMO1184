import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Fab from "@material-ui/core/Fab";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import {
    INITIAL_CPJ_ROUTING,
    FINAL_CPJ_ROUTING,
    P2_FINAL_NDT,
    JFP1,
    JFP2,
    MOBILE_ERS_BASE,
    CREDS_LOCAL,
    EBDT_BASE,
    CREDS_ERS
} from '../../Constants';
import axios from 'axios';
import Tooltip from "@material-ui/core/Tooltip";
import CornerstoneValidationReport from './cornerstoneValidations/CornerstoneValidationReport';
import { checkForCornerstoneOverride } from '../overridesManagement/OverrideChecker';
import notify, { ERROR } from "../../components/alerts/notifier";
import ERSAlerts from "../../components/alerts/ERSAlerts";
import WeldProcsOutOfDate from '../customShared/WeldProcsOutOfDate';
import { allCPJ } from '../helpers/processTypeCheck';
import { verifyWeldProcsUpToDate } from '../validation/WeldProcedureChecks';

const useStyles = makeStyles(theme => ({
  spacing: {
    position: "fixed",
    bottom: theme.spacing(2),
    right: theme.spacing(2)
  },
  fab: {
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
    }
  }
}));

function returnTrimmedString(string) {
  if (string !== undefined && string !== null && string !== "") {
    return string.trim()
  }
  else {
    return ""
  }
}

export default function SignFAB({
  openCloseSignDrawer,
  currentRouting,
  ersStatus,
  cpjStatus,
  nextJob,
  requiredValidations,
  userInfo,
  setIsTrainingOutOfDate,
  setOpenValidationReport,
  openValidationReport,
  drawerState,
  overrides,
  isCPJSuperUser,
  weldProcedures,
  xref,
  sequence,
  processType,
  handleSubmit
}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRouting);
  const ersStatusTrimmed = returnTrimmedString(ersStatus)
  const cpjStatusTrimmed = returnTrimmedString(cpjStatus)
  const nextJobTrimmed = returnTrimmedString(nextJob)
  const [expiredTrainings, setExpiredTrainings] = React.useState([])
  const [openWeldProcs, setOpenWeldProcs] = React.useState(false)

  const checkCornerstoneTraining = () =>{
    const badge = userInfo.badge //"107885"// WAS HARDCODED FOR TESTING IN DEV

    console.log(badge)

    const url = `${MOBILE_ERS_BASE}/getCornerstoneExpired/${badge}`

    axios
        .get(url, CREDS_LOCAL)
        .then(response => {
        if(response.data.data){
          setExpiredTrainings(response.data.data)

          if(response.data.data.length>0){
            if(isCPJSuperUser){
              setOpenValidationReport(true)
            }
            else{
              setIsTrainingOutOfDate(true)
              setOpenValidationReport(true)
            }  
          }
          else{
            openCloseSignDrawer()
          }
        }
        })
        .catch(e => {
        console.log(e);
        });
  }

  const pqsWebServiceCall = (badge, pqsQualList) =>{
    //TODO make sure we have the right quals being checked here
    const payloadPQS = {
      badge: badge,
      leadtrade: "000",
      qualidlist: pqsQualList
    };
  
    const url = EBDT_BASE + "/rest/cpj/validwa";
  
    return axios
      .post(url, payloadPQS)
      .then(response => {
        console.log("***** Work Activity PQS Service call check (rest/cpj/validwa) ******")
        console.log(response.data);
        // Will have to take response here and determine if installer is qualified or not
        // if not, add an errorMessage and super user stop
        if(response.data.status.status === "Success"){
          if(response.data.isqualifiedoutput.isqualifiedlist[0].isqualified == false){
            notify("Badge " + badge + " is not qualified for procedure MDD-01464 in PQS.", ERROR)
            //notify("You are not qualified IAW MDD-01464 to perform FVT", ERROR);
          }
          else if(response.data.isqualifiedoutput.isqualifiedlist[0].isqualified == true){
            openCloseSignDrawer()
          }
        }
        else if (response.data.status.status === "Failed"){
          //polyLeadSign.errorMessages.current.push("Error validating badge " + badge + ": " + response.data.status.description);
          if(response.data.status.description === "null: BADGE ID NOT ON DATABASE."){
            notify("Badge " + badge + " does not exist in PQS.", ERROR);
          }
          else{
            notify("There was an error validating against badge " + badge + " in PQS.", ERROR)
          }
        }
      })
      .catch(e => {
        notify("There was an error validating against badge " + badge + " in PQS.")
        console.log(e);
      });
  }

  const updateWeldProcs = () => {

    const url = EBDT_BASE + "/rest/cpj/weldproc";

    const payload = {
      xref: xref,
      seq: sequence,
      action: "W"
      //action: "A"   //A action will do All or everything. equivalent of a ERS PrintCPJ card action?
      // action: "W"  //W action will ONLY update weld procedures
      // action: "R"  //R action input does NOT update weld procedures.  It will return a report?
    };

    return axios
      .put(url, payload, CREDS_ERS)
      .then(res => {
        const responseStatus = res.data.status.status;

        if (responseStatus === "Failed") {
          notify(res.data.status.description, ERROR);
        } else {
          checkWeldProceduresUpToDate()
        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });

  }

  const actionsBasedOnProcessType = () => {

     //COMMENTED OUT UNTIL FIX IS IN FOR WELD PROC SERVICE, for now P1 and P2 will skip the updating of weld procs
    // // if we are on P1 or P2, update weld procs and check for any changes
    // if(allCPJ(processType)){
    //   updateWeldProcs()
    // }// any other routing type check for other validations as usual (Cornerstone, etc..)
    // else{
    //   checkForValidations()
    // }

    checkForValidations()

  }

  const checkWeldProceduresUpToDate = () =>{

    const erssoUrl = `${EBDT_BASE}/rest/ersso/weldprocedure/${xref}?seq=${sequence}`;
  
    return axios
      .get(erssoUrl, CREDS_ERS)
      .then(response => {
        const allData = response.data
        if(allData){
          const newWeldProcs = allData.weldProcedure

          // if the weld procs in the ui are not up to date with the latest from the service, bring up dialog and refresh ui
          if(!verifyWeldProcsUpToDate(weldProcedures, newWeldProcs)){
            setOpenWeldProcs(true)
          }
          else{
            checkForValidations()
          }

        }
      })
      .catch(e => {
        console.log(e);
      });
  }

  // at this point we should know if the routing we are on requires validation
  const checkForValidations = () =>{
    let validationsRequired = []
    let oqeDependencies
    let pqsQualList

    if(requiredValidations){
    let i
    for(i of requiredValidations){
      if(i.validationChecks){
        
        const json = JSON.parse(i.validationChecks)
        validationsRequired = json.validations
        oqeDependencies = json.oqeDependencies
        pqsQualList = json.pqsQualList
        // const validationsRaw = json.validations
        // validationsRequired = validationsRaw.split(",")
      }
    }
    }

    // if validations required, perform them
    if(validationsRequired.length > 0){
      let fabButtonValidationFound = false
      let i
      for(i of validationsRequired){
        if(i.trim() === "CORNERSTONE"){
          fabButtonValidationFound = true
          //check for any cornerstone overrides for the badge
          if(checkForCornerstoneOverride(userInfo.badge, currentRouting, overrides)){
            setIsTrainingOutOfDate(false) //in the case where someone had out of date trainings, and then immediately added an override, we need to set this to false
            openCloseSignDrawer()
          }
          else{
            //perform cornerstone validation if no override is present
            checkCornerstoneTraining()
          }
        }
        if(i.trim() === "PQS"){
          // if there are oqe dependencies, we need to make sure none of them are for PQS, else this check would need ot be done at a later step
          if(oqeDependencies){
            if(oqeDependencies.length>0){
              let pqsOqeDependency = false
              let j
              for(j of oqeDependencies){
                if(j.validation === "PQS"){
                  pqsOqeDependency = true
                }
              }

              if(pqsOqeDependency === false){
                fabButtonValidationFound = true
                if(!isCPJSuperUser){ //if a super user, than skip this check
                  pqsWebServiceCall(userInfo.badge, pqsQualList)
                }
                else{
                  openCloseSignDrawer()
                }
              }
            }
          } //if there are no oqe dependencies at all, this PQS check is for signFAB and should be called here
          else{
            fabButtonValidationFound = true
            if(!isCPJSuperUser){ //if a super user, than skip this check
              pqsWebServiceCall(userInfo.badge, pqsQualList)
            }
            else{
              openCloseSignDrawer()
            }
          }
        }
      }
      // If this routing has validations, but none of them are to be done from the sign FAB, then open the sign drawer
      if(fabButtonValidationFound === false){
        openCloseSignDrawer()
      }
    }
    //else open sign drawer
    else{
      openCloseSignDrawer()
    }

  }

  // if we are on FILE RT FILM PACKS, the status will be sold but we still want the user to be able to sign
  if (
    currentRouting === INITIAL_CPJ_ROUTING ||
    currentRouting === FINAL_CPJ_ROUTING ||
    (cpjStatusTrimmed === "SOLD" && currentRouting !== "FILE RT FILM PACKS") ||
    (ersStatusTrimmed === "SOLD"  && currentRouting !== "FILE RT FILM PACKS") ||
    cpjStatusTrimmed === INITIAL_CPJ_ROUTING ||
    nextJobTrimmed === JFP1 ||
    nextJobTrimmed === JFP2 ||
    nextJobTrimmed === "COMPLM"
  ) {
    return null; // If current CPJ routing is initial or final completed then don't allow user to see Sign FAB.  If
  }

  return (
    <div>
      {openValidationReport ?
        <CornerstoneValidationReport openValidationReport={openValidationReport} setOpenValidationReport={setOpenValidationReport} openCloseSignDrawer={openCloseSignDrawer} expiredTrainings={expiredTrainings} drawerState={drawerState} isCPJSuperUser={isCPJSuperUser}/>
      :
        null
      }

      {openWeldProcs ?
        <WeldProcsOutOfDate openWeldProcs={openWeldProcs} handleSubmit={handleSubmit} xref={xref}/>
      :
        null
      }

    <div className={classes.spacing}>
      <Tooltip title="Sign Record" placement="left">
        <Fab
          className={classes.fab}
          aria-label="Sign"
          onClick={actionsBasedOnProcessType}
        >
          <EditOutlinedIcon className={classes.icon} />
        </Fab>
      </Tooltip>

    </div>
    <ERSAlerts />
    </div>
  );
}
