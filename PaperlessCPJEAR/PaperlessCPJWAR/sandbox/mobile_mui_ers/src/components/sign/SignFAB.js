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
    CREDS_LOCAL
} from '../../Constants';
import axios from 'axios';
import Tooltip from "@material-ui/core/Tooltip";
import CornerstoneValidationReport from './cornerstoneValidations/CornerstoneValidationReport';
import { checkForCornerstoneOverride } from '../overridesManagement/OverrideChecker';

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
  isCPJSuperUser
}) {
  const classes = useStyles();
  // console.log("(SignFAB Component) current Routing=" + currentRouting);
  const ersStatusTrimmed = returnTrimmedString(ersStatus)
  const cpjStatusTrimmed = returnTrimmedString(cpjStatus)
  const nextJobTrimmed = returnTrimmedString(nextJob)
  const [expiredTrainings, setExpiredTrainings] = React.useState([])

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

  // at this point we should know if the routing we are on requires validation
  const checkForValidations = () =>{
    let validationsRequired = []

    let i
    for(i of requiredValidations){
      if(i.validationChecks){

        const json = JSON.parse(i.validationChecks)
        const validationsRaw = json.validations
        validationsRequired = validationsRaw.split(",")
      }
    }

    // if validations required, perform them
    if(validationsRequired.length > 0){
      let i
      for(i of validationsRequired){
        if(i.trim() === "CORNERSTONE"){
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
      }
    }
    //else open sign drawer
    else{
      openCloseSignDrawer()
    }

  }

  if (
    currentRouting === INITIAL_CPJ_ROUTING ||
    currentRouting === FINAL_CPJ_ROUTING ||
    cpjStatusTrimmed === "SOLD" ||
    ersStatusTrimmed === "SOLD" ||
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

    <div className={classes.spacing}>
      <Tooltip title="Sign Record" placement="left">
        <Fab
          className={classes.fab}
          aria-label="Sign"
          onClick={checkForValidations}
        >
          <EditOutlinedIcon className={classes.icon} />
        </Fab>
      </Tooltip>

    </div>
    </div>
  );
}
