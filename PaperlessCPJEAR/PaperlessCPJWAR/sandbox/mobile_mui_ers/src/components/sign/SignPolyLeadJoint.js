import axios from "axios";
import { CREDS_ERS, CREDS_LOCAL, EBDT_BASE, MOBILE_ERS_BASE, POLY_FINAL_ERS_ROUTING, POLY_LAYER } from "../../Constants";
import notify, { ERROR, INFORMATION, SUCCESS } from "../alerts/notifier";
import { convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import { allLEADTypes, poly } from "../helpers/processTypeCheck";
import PolyFinalSignoff from "./finalSignOffERS/POLY/PolyFinalSignoff";
import LeadFinalSignoff from "./finalSignOffERS/LEAD/LeadFinalSignoff";
import { allowFinalPOLYSignoff, signProgressionCheck, plyLayerKindTypeCheck } from "./polySignValidations/basicErrorChecks";
import {
  validatePercentUnbound
} from "./leadSignValidations/CollectionsLeadUtil";
import Kafka from "../kafka/Kafka";



const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};

const getSignAction = signatureType => {
  // "Sign", "Partial", "Kick"

  if (signatureType === "Sign") {
    return "S";
  } else if (signatureType === "SAT") {
    return "S"
  } else if (signatureType === "Partial") {
    return "Z";
  } else if (signatureType === "Kick") {
    return "K";
  } else {
    return "?"; //Should never get here, unless signatureTypes are defined incorrectly.
  }
};

const getSpecialConditions = (cpjSignatures, signatureType, stopLightStatus, routingType, condition, subRoute) => {

  let derivedCondition = condition;

  console.log("CONDITION: " + condition)
  console.log("LAYER: " + subRoute)

  const polyLayerI = parseInt(subRoute);

  if (signatureType === "Sign" || signatureType === "SAT") {
    if (routingType === POLY_LAYER) {
      if (stopLightStatus === "RED") {
        derivedCondition = "RED";
      }
      else if (stopLightStatus === "YELLOW" || stopLightStatus === "GREEN" ) {

        const modulusThree = (polyLayerI - 1) % 3;

        if (polyLayerI === 1 || (modulusThree === 0)) {
          derivedCondition = "YELLOW";
        }
      }
    }
    //If on Supervisor Layer Check routing we will need to find the matching Layer installation sign to determine final layer yes or no oqe
    else if (routingType === "PLY CHECK") {

      //Given all the signatures filter out the Install Layer that matches this supervisor check layer.  

      const matchingPolyLayerSignature = cpjSignatures.filter(
        s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === POLY_LAYER && s.signature.subRoute == polyLayerI)
      );
      let lastLayerOQE = matchingPolyLayerSignature[0] ? matchingPolyLayerSignature[0].oqes.find(oqe => oqe.id.name.trim() === "LAST_LAYER") : "";
      console.log("Last Layer " + lastLayerOQE ? lastLayerOQE.value : "")

      if (lastLayerOQE) {
        if (lastLayerOQE.value === "YES") { (derivedCondition = "FINAL_LAYER=YES") };
      }

    }
  }

  return derivedCondition;
}

const getOverallDataRecord = async (nextRouting, xref, allAdminUpdatePendingRecords) => {
  if (allAdminUpdatePendingRecords.length > 0) {

    const overallDataRecord = await axios.get(`${EBDT_BASE}${MOBILE_ERS_BASE}/getOverallData/${xref}`, CREDS_LOCAL)

    const auEditorialCurrentRouting = await overallDataRecord.data.data[0] ? overallDataRecord.data.data[0].currentRouting : nextRouting;
    return auEditorialCurrentRouting
  } else {
    return nextRouting;
  }
}

const validateMultipleSigns = (polyLeadSign ,xref, xrefSequence, processType, currentRouting, userBadge, setOpenSuperUserBadgeConfirm, setListOfBadges
  , warningMessages, errorMessages, setOpenOverride, setOpenConfirmSign, executeSignValidated, setMultipleBadgeCondition, action) => {
  const wsURL = `${MOBILE_ERS_BASE}/validateMultipleSigners/${xref}/${xrefSequence}/${processType}/${currentRouting}/${userBadge}`;
  //validateMultipleSigners/{xref}/{sequence}/{processType}/{routingType}/{badge}

  axios
    .get(wsURL, CREDS_LOCAL)
    .then(response => {

      if(action === "K"){
        console.log(response);
        if (response.data.data) {
          //let signCondition = ""
          let numberOfValidSigns = response.data.data.currentValidSignCount
          // When kicking, we need to check to see if there are already valid PIP TRADE RTI signs, or CAULK JS RTI signs.
          // If there are valid signs, then we kick and stay within the current routing, if there are no remaining valid signs,
          // that means we are on the first sign after ROASSIGN, and we should kick back to the ROASSIGN routing.
          if(numberOfValidSigns === "0"){
            polyLeadSign.executeSignValidated("KICK_TO_ROASSIGN");
          }
          else{
            polyLeadSign.executeSignValidated();
          }
        }
      }
      else{
      console.log(response);
        if (response.data.data) {
          let multipleSignerCondition = response.data.data.condition
          let multipleSignerRemainingSigns = response.data.data.remainingSignCount
          let badges = response.data.data.badges
          console.log("BADGES " + badges)

          if (multipleSignerCondition === "NO_BADGE_MATCHED") {
            errorMessages.current.push("The badge of the user signing does not match up with any of the badges entered in the ROASSIGN step.")
          }
          else if (multipleSignerCondition === "NO_BADGE_MATCHED_SUPERUSER") {
            setOpenSuperUserBadgeConfirm(true)
            if (badges) {
              setListOfBadges(badges)
            }
          }

          // return Promise.resolve(multipleSignerCondition)
          if (multipleSignerRemainingSigns == "1") {
            setMultipleBadgeCondition("FINAL_SIGN")
          }
          else if (multipleSignerRemainingSigns != "1") {
            setMultipleBadgeCondition("INTERIM_SIGN")
          }

          if (multipleSignerCondition === "NO_BADGE_MATCHED" || multipleSignerCondition === "MATCH_FOUND") {
            if (warningMessages.current.length > 0 || errorMessages.current.length > 0) {
              setOpenOverride(true)
            }
            else {
              if (action === "S") {
                setOpenConfirmSign(true)
              }
              else {
                polyLeadSign.executeSignValidated();
              }
            }
          }

          }
      }
    })
    .catch(function (error) {
      console.log(error);
    });

}


export default class SignPolyLeadJoint {
  constructor(
    xrefId,
    xrefSeq,
    signatureType,
    routingType,
    processType,
    condition,
    hull,
    jointNumber,
    drawingRev,
    subRoute,
    comment,
    userInfo,
    isCPJSuperUser,
    signOQEData,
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
    cpjSignatures,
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
    info,
  ) {
    // console.log(signOQEData);

    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.action = getSignAction(signatureType);
    this.routingType = routingType;
    this.processType = processType;
    this.condition = getSpecialConditions(cpjSignatures, signatureType, stopLightStatus, routingType, condition, subRoute);
    this.hull = hull;
    this.jointNumber = jointNumber; //Will this be BAY NUMBER for POLY?
    this.drawingRev = drawingRev ? drawingRev.trim() : "";
    this.subRoute = subRoute;
    this.comment = comment;
    this.userID = userInfo.surname.toUpperCase();
    this.isCPJSuperUser = isCPJSuperUser;
    this.userBadge = userInfo.badge;
    this.signOQEData = signOQEData ? signOQEData : [];
    this.oqeCollections = oqeCollections ? oqeCollections : [];
    this.allAdminUpdatePendingRecords = allAdminUpdatePendingRecords;
    this.handleSubmit = handleSubmit;
    this.openCloseSignDrawer = openCloseSignDrawer;
    this.errorMessages = errorMessages ? errorMessages : [];
    this.warningMessages = warningMessages ? warningMessages : [];
    this.setSuperuserStop = setSuperuserStop
    this.openOverride = openOverride
    this.setOpenOverride = setOpenOverride
    this.openConfirmSign = openConfirmSign
    this.setOpenConfirmSign = setOpenConfirmSign
    this.continueWithErrors = continueWithErrors
    this.setContinueWithErrors = setContinueWithErrors
    this.signDetails = signDetails
    this.cpjSignatures = cpjSignatures
    this.dxcNextJob = dxcNextJob
    this.dxcCPJStatus = dxcCPJStatus
    this.deptNumber = userInfo.departmentnumber
    this.foremanCode = foremanCode
    this.leadTrade = leadTrade
    this.workOrder = workOrder
    this.stopLightStatus = stopLightStatus
    this.bayDesignReqs = bayDesignReqs
    this.ersRoutings = ersRoutings
    this.openSuperUserBadgeConfirm = openSuperUserBadgeConfirm
    this.setOpenSuperUserBadgeConfirm = setOpenSuperUserBadgeConfirm
    this.setListOfBadges = setListOfBadges
    this.multipleBadgeCondition = multipleBadgeCondition,
    this.setMultipleBadgeCondition = setMultipleBadgeCondition
    this.setOpenLeadWarningDialog = setOpenLeadWarningDialog
    this.setOpenSignProgressIndicator = setOpenSignProgressIndicator
    this.ebGatherAllData = ebGatherAllData
    this.info = info
    this.kafka = new Kafka(xrefId, xrefSeq, routingType, this.action, "Regular", processType, userInfo, ebGatherAllData, info);
  }

  executeSign() {

    if (this.action === "S") {

      //On Poly Signs check on certain routings and oqe user input to prevent progression when needed.  Error messages will be added in check function.
      signProgressionCheck(this.processType, this.routingType, this.signOQEData, this.cpjSignatures, this.errorMessages, this.warningMessages);

      //Final POLY Signoff check.  Make sure that exactly one ERS routing exists and it is the correct Operation name
      allowFinalPOLYSignoff(this.processType, this.routingType, this.action, this.ersRoutings, this.errorMessages, this.setSuperuserStop)
    }

    if (this.action === "S" || this.action === "Z") {  //Only execute these checks on Signs and Partials
      if (this.routingType === POLY_LAYER) {
        plyLayerKindTypeCheck(this.signOQEData, this.errorMessages)
      }

      if (allLEADTypes(this.processType) && this.oqeCollections) {
        validatePercentUnbound(this.oqeCollections, this.errorMessages)
      }
    }

    if (this.routingType === "PIP TRADE RTI" || this.routingType === "CAULK JS RTI") {
      validateMultipleSigns(this, this.xrefId, this.xrefSeq, this.processType, this.routingType, this.userBadge, this.setOpenSuperUserBadgeConfirm, this.setListOfBadges,
        this.warningMessages, this.errorMessages, this.setOpenOverride, this.setOpenConfirmSign, this.executeSignValidated, this.setMultipleBadgeCondition, this.action)
    }
    else {
      if (this.warningMessages.current.length > 0 || this.errorMessages.current.length > 0) {
        this.setOpenOverride(true)
      }
      else {
        if (this.action === "S") {
          this.setOpenLeadWarningDialog(true);
          this.setOpenConfirmSign(true)
        }
        else {
          this.executeSignValidated();
        }
      }
    }




  }

  executeSignValidated(signCondition) {

    this.setOpenSignProgressIndicator(true)
    
    if (signCondition) {
      console.log("CONDITION " + signCondition)//this.multipleBadgeCondition)
    }
    else {
      console.log("CONDITION " + this.multipleBadgeCondition)
    }

    let updatedCondition = this.condition

    if (signCondition) {
      updatedCondition = signCondition
    }
    else if (this.multipleBadgeCondition) {
      updatedCondition = this.multipleBadgeCondition
    }

    let lastModified = ""
    if(this.ebGatherAllData){
      lastModified = this.ebGatherAllData.overallData[0].lastModified;
    }

    const payload = {
      processType: this.processType,
      action: this.action,
      condition: updatedCondition,
      jointNumber: this.jointNumber,
      hull: this.hull,
      routingSignatureRecord: {
        xrefId: this.xrefId,
        xrefSeq: this.xrefSeq,
        signType: this.action,
        username: this.userID,
        badge: this.userBadge,
        routingType: this.routingType,
        subRoute: this.subRoute,
        comments: this.comment,
        dateTime: null,
        id: null
      },
      routingOqeList: this.signOQEData,
      oqeCollections: this.oqeCollections,
      fillerOqeList: null,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords,
      signDetails: this.signDetails,
      foremanCode: this.foremanCode,
      leadTrade: this.leadTrade,
      workOrder: this.workOrder,
      deptNumber: this.deptNumber,
      stopLightStatus: this.stopLightStatus,
      lastModified: lastModified
    };

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/executeSign`;

    axios
      .post(url, JSON.stringify(payload), CREDS_LOCAL)
      .then(
        response => {

          if (response.data.success) {
            let currentRouting = response.data.data;
            //After succesful CPJ Sign this is the next routing from state transition table
            getOverallDataRecord(response.data.data, this.xrefId, this.allAdminUpdatePendingRecords).then(response => {
              currentRouting = response;

              if (currentRouting === "COMPLETE") { //POLY NQCE successful sign will go to COMPLETE, branch off to handle differently since it is final
                debugger
                let finalSignOff;

                if(allLEADTypes(this.processType)){
                  finalSignOff = new LeadFinalSignoff(this.xrefId, this.xrefSeq, "Sign", "Mobile LEAD Final Signoff", false, currentRouting);
                }
                else if(poly(this.processType)){
                  finalSignOff = new PolyFinalSignoff(this.xrefId, this.xrefSeq, "Sign", "Mobile POLY Final Signoff", false, currentRouting);
                }
                
                 finalSignOff&&finalSignOff.sign().then((response) => {
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  this.setOpenSignProgressIndicator(false)
                  notify("ERS Final Signoff Completed - " + response.data.description, SUCCESS);
                }).catch(error => {
                  console.log("Final POLY Signoff to ERS Failed.")
                  // notify("Final P2 Signoff to ERS Failed.", ERROR);
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  this.setOpenSignProgressIndicator(false)
                  notify(error.toString(), ERROR);
                })
              }
              else {

                let cpjStatus
                let nextJob

                if (currentRouting === "COMPLETE") {
                  cpjStatus = "SOLD";
                }
                else {
                  cpjStatus = convertRouting2ERS(currentRouting);
                }

                nextJob = convertRoutingNameToDesktop(currentRouting, this.processType)

                if (this.dxcNextJob == nextJob) {
                  //SKIP THE WEB SERVICE CALL, NO CHANGES TO BE MADE
                  console.log("SKIPPED THE SERVICE CALL")
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  this.setOpenSignProgressIndicator(false)
                  notify("Success", SUCCESS, 100000);
                }
                else if (allLEADTypes(this.processType)) {
                  // this.openCloseSignDrawer();
                  // this.handleSubmit(this.xrefId);
                  // notify(`${this.processType}/${currentRouting} signed successfully.  Skip set NexJob DXC call for now.`, SUCCESS, 100000);

                  this.statusNextJob_DXCS(
                    this.xrefId,
                    this.xrefSeq,
                    cpjStatus,
                    nextJob
                  );
                }
                else if (poly(this.processType)) {
                  this.statusNextJob_DXCS(
                    this.xrefId,
                    this.xrefSeq,
                    cpjStatus,
                    nextJob
                  );
                  displaySuccessfulResults(response);
                }
              }
            })

            //Successful S, Z, K sign.  Async call to post to Kafka site and console log and relevant data.
            //Independent call and currently no need to log to our DBs or notify user of errors.  
            //Will run silently in the background and verify/debug using console log response data or go to Kafka consumer site.
            this.kafka.postSignEvent();
          }
        },
        error => {
          displayErrors(error);
          if (error.response.data.message) {
            this.openCloseSignDrawer();
            this.setOpenSignProgressIndicator(false)
            notify(error.response.data.message, ERROR);
          }
          else {
            this.openCloseSignDrawer();
            this.setOpenSignProgressIndicator(false)
            notify(error.toString(), ERROR);
          }
        }
      );
  }

  statusNextJob_DXCS(xref, sequence, cpjStatus, nextJob) {
    const urlAndPayload = getURLAndPayload(this.processType, xref, sequence, cpjStatus, nextJob)
    const url = urlAndPayload.url;

    // let cpjStatus = currentRouting;

    // // if (this.action === "K") {
    // //   cpjStatus = "KICKED";
    // // }

    // if (currentRouting === "COMPLETE") {
    //   cpjStatus = "SOLD";
    // }

    const payload = urlAndPayload.payload;

    return axios
      .post(url, payload, CREDS_ERS)
      .then(res => {
        if (res.data.status.status === "Success") {
          this.showResults(res);
          this.openCloseSignDrawer();
          this.handleSubmit(this.xrefId);
          this.setOpenSignProgressIndicator(false)
          notify(res.data.status.description, SUCCESS, 100000);
          //this.getKafkaCode()
        }
        else {
          this.openCloseSignDrawer();
          this.handleSubmit(this.xrefId);
          this.setOpenSignProgressIndicator(false)
          notify(res.data.status.description, INFORMATION, 200000);
        }
      })
      .catch(e => {
        this.setOpenSignProgressIndicator(false)
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }


}
