import axios from "axios";
import { CREDS_ERS, CREDS_LOCAL, EBDT_BASE, MOBILE_ERS_BASE, POLY_FINAL_ERS_ROUTING, POLY_LAYER } from "../../Constants";
import notify, { ERROR, INFORMATION, SUCCESS } from "../alerts/notifier";
import { convertRouting2ERS, convertRoutingNameToDesktop, isN834InspectionRouting, isN811InspectionRouting } from "../helpers/cpjUtils";
import getURLAndPayload from "../helpers/GetURLAndPayload";
import { allLEADTypes, poly } from "../helpers/processTypeCheck";
import PolyFinalSignoff from "./finalSignOffERS/POLY/PolyFinalSignoff";
import LeadFinalSignoff from "./finalSignOffERS/LEAD/LeadFinalSignoff";
import { allowFinalPOLYSignoff, signProgressionCheck, plyLayerKindTypeCheck, leadL6SignProgressionCheck} from "./polySignValidations/basicErrorChecks";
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
      let lastLayerOQE = matchingPolyLayerSignature[0] ? matchingPolyLayerSignature[0].oqesCollection.find(oqe => oqe.name.trim() === "LAST_LAYER") : "";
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
  , warningMessages, errorMessages, setOpenOverride, setOpenConfirmSign, setOpenLeadWarningDialog, setMultipleBadgeCondition, action, exclusionInspection, signatures) => {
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
          if (warningMessages.current.length > 0 || errorMessages.current.length > 0) {
            setOpenOverride(true)
          }
          else{
            if(numberOfValidSigns === "0"){
              if(processType === "LEADB4"){
                polyLeadSign.executeSignValidated("KICK_TO_TFA");
              }
              else{
                polyLeadSign.executeSignValidated("KICK_TO_ROASSIGN");
              }
            }
            else{
              polyLeadSign.executeSignValidated();
            }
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
            if(exclusionInspection){
              setMultipleBadgeCondition("FINAL_SIGN_PANEL")
            }
            else{
              setMultipleBadgeCondition("FINAL_SIGN")
            }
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
                let leadTechSheet
                let leadPosition

                if(signatures){ // if we pass in signatures, go back to ROASSIGN routing to get tech sheet
                  let goodSig
              
                  const goodSignsOnly = signatures.filter(sig => ((sig.signature.signType === "S" || sig.signature.signType === "P") && sig.signature.kicked !== "K"));
              
                  // We have to go back and get the procedure/tech sheet from the ROASSIGN routing step oqes
                  for(goodSig of goodSignsOnly){
                    console.log(goodSig)
                    if(goodSig.signature.routingType === "ROASSIGN"){
                      if(goodSig.oqesCollection){
                        let oqe
                        for(oqe of goodSig.oqesCollection){
                          if(oqe.name === "PROCEDURE"){
                            if(oqe.value && oqe.value.trim()){
                              //const techSheetArray = oqe.value.split(" ");
                              leadTechSheet = oqe.value;
                            }
                          }
                          else if(oqe.name === "POSITION"){
                            if(oqe.value && oqe.value.trim()){
                              leadPosition = oqe.value;
                            }
                          }
                        }
                      }
                    }
                  }
                }

                verifySingleBadgePQS(userBadge, leadTechSheet, polyLeadSign, leadPosition) 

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

const verifyBadgesPQS = (polyLeadSign, oqeCollections) =>{
  const listOfRoAssignBadges = [];
  let leadTechSheet = "";
  let leadPosition = "";  
  
  let oqe
  for(oqe of oqeCollections){
    if(oqe.name === "BADGE_NUMBER1" || oqe.name === "BADGE_NUMBER2" || oqe.name === "BADGE_NUMBER3"){
      if(oqe.value && oqe.value.trim()){
        listOfRoAssignBadges.push(oqe.value)
      }
    } else  if(oqe.name === "POSITION"){
      if(oqe.value && oqe.value.trim()){
        leadPosition = oqe.value
      }
    } else  if(oqe.name === "PROCEDURE"){
      if(oqe.value && oqe.value.trim()){
        leadTechSheet = oqe.value
      }
    }
  }

  const arrayOfPromises = listOfRoAssignBadges.map(badge =>
    pqsWebServiceCall(badge, leadTechSheet, leadPosition, polyLeadSign)
  );

  Promise.all(arrayOfPromises).then(() => {
    if (polyLeadSign.warningMessages.current.length > 0 || polyLeadSign.errorMessages.current.length > 0) {
      polyLeadSign.setOpenOverride(true)
    }
    else {
      if (polyLeadSign.action === "S") {
        polyLeadSign.setOpenLeadWarningDialog(true);
        polyLeadSign.setOpenConfirmSign(true)
      }
      else {
        polyLeadSign.executeSignValidated();
      }
    }
  })
}

const verifySingleBadgePQS = (badge, leadTechSheet, polyLeadSign, leadPosition) => { //leadPosition at the end of the parameters since it is optional and will not be used on inspection validations
 
  pqsWebServiceCall(badge, leadTechSheet, leadPosition, polyLeadSign).then(() => {
    if (polyLeadSign.warningMessages.current.length > 0 || polyLeadSign.errorMessages.current.length > 0) {
      polyLeadSign.setOpenOverride(true)
    }
    else {
      if (polyLeadSign.action === "S") {
        polyLeadSign.setOpenLeadWarningDialog(true);
        polyLeadSign.setOpenConfirmSign(true)
      }
      else {
        polyLeadSign.executeSignValidated();
      }
    }
  })
}

const pqsWebServiceCall = (badge, leadTechSheet, leadPosition, polyLeadSign) =>{
  let payloadPQS
  let formattedTechSheet
  let formattedPosition

  // if a position is passed, in, this is an Installer PQS validation
  if(leadPosition){
    const techSheetArray = leadTechSheet.split(" ");

    formattedTechSheet = techSheetArray[0];
    formattedPosition = leadPosition.charAt(0);//formatPosition(leadPosition)

    console.log("Formatted tech sheet is " + formattedTechSheet)
    console.log("Formatted position is " + formattedPosition)

    payloadPQS = {
      badge: badge,
      leadtrade: "000",
      qualidlist: [
        {
          qualid: formattedTechSheet,
          attribute: "D", //P = Process and D = Procedure
          position: formattedPosition
        }
      ]
    };
  } // no position it is an Inspector PQS Validation
  else{
    formattedTechSheet = leadTechSheet

    payloadPQS = {
      badge: badge,
      leadtrade: "000",
      qualidlist: [
        {
          qualid: leadTechSheet,
          attribute: "D", //P = Process and D = Procedure
        }
      ]
    };
  }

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
          if(leadPosition){
            polyLeadSign.errorMessages.current.push("Badge " + badge + " is not qualified for procedure " + formattedTechSheet + " with position " + formattedPosition + " in PQS.")
          }
          else{
            polyLeadSign.errorMessages.current.push("Badge " + badge + " is not qualified for procedure " + formattedTechSheet + " in PQS.")
          }
        }
      }
      else if (response.data.status.status === "Failed"){
        //polyLeadSign.errorMessages.current.push("Error validating badge " + badge + ": " + response.data.status.description);
        if(response.data.status.description === "null: BADGE ID NOT ON DATABASE."){
          polyLeadSign.errorMessages.current.push("Badge " + badge + " does not exist in PQS.");
        }
        else{
          polyLeadSign.errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
        }
      }
    })
    .catch(e => {
      polyLeadSign.errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
      console.log(e);
    });
}

const pqsUpdateService = (badge, inspectorTechSheet, signatures) =>{
  let formattedTechSheet = "";
  let formattedPosition = "";
  
  if(signatures){ // if we pass in signatures, go back to ROASSIGN routing to get tech sheet
    let goodSig

    const goodSignsOnly = signatures.filter(sig => ((sig.signature.signType === "S" || sig.signature.signType === "P") && sig.signature.kicked !== "K"));

    // We have to go back and get the procedure/tech sheet from the ROASSIGN routing step oqes
    for(goodSig of goodSignsOnly){
      console.log(goodSig)
      if(goodSig.signature.routingType === "ROASSIGN"){
        if(goodSig.oqesCollection){
          let oqe
          for(oqe of goodSig.oqesCollection){
            if(oqe.name === "PROCEDURE"){
              if(oqe.value && oqe.value.trim()){
                const techSheetArray = oqe.value.split(" ");
                formattedTechSheet = techSheetArray[0];
              }
            }
            else if(oqe.name === "POSITION"){
              if(oqe.value && oqe.value.trim()){
                const leadPosition = oqe.value;
                formattedPosition = leadPosition.charAt(0);
              }
            }
          }
        }
      }
    }
  } // if we pass in tech sheet, just use that value
  else if(inspectorTechSheet){
    formattedTechSheet = inspectorTechSheet
  }

  let payloadPQS

  if(formattedPosition){ // if we have a position, add it to the payload
    payloadPQS = {
      leadTrade: "000",
      badge: badge,
      qualId: formattedTechSheet,
      position: formattedPosition,
      type: "D"
    };
  }
  else{
    payloadPQS = {
      leadTrade: "000",
      badge: badge,
      qualId: formattedTechSheet,
      type: "D"
    };
  }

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
    exclusionInspection,
    correctiveSign,
    attachmentOQEs    
  ) {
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
    this.exclusionInspection = exclusionInspection
    this.correctiveSign = correctiveSign
    this.attachmentOQEs = attachmentOQEs
  }

  executeSign() {

    if (this.action === "S") {

      //On Poly Signs check on certain routings and oqe user input to prevent progression when needed.  Error messages will be added in check function.
      signProgressionCheck(this.processType, this.routingType, this.oqeCollections, this.cpjSignatures, this.errorMessages, this.warningMessages);

      //On LEADL6 Signs check on certain routings and oqe user input to prevent progression when needed.  Error messages will be added in check function.
      leadL6SignProgressionCheck(this.processType, this.routingType, this.oqeCollections, this.errorMessages, this.warningMessages);

      //Final POLY Signoff check.  Make sure that exactly one ERS routing exists and it is the correct Operation name
      allowFinalPOLYSignoff(this.processType, this.routingType, this.action, this.ersRoutings, this.errorMessages, this.setSuperuserStop)
    }

    if (this.action === "S" || this.action === "Z") {  //Only execute these checks on Signs and Partials
      if (this.routingType === POLY_LAYER) {
        plyLayerKindTypeCheck(this.oqeCollections, this.errorMessages)
      }

      if (allLEADTypes(this.processType) && this.oqeCollections) {
        validatePercentUnbound(this.oqeCollections, this.errorMessages)
      }
    }

    if (this.routingType === "PIP TRADE RTI" || this.routingType === "CAULK JS RTI" || this.routingType === "BURN JS RTI") {
      validateMultipleSigns(this, this.xrefId, this.xrefSeq, this.processType, this.routingType, this.userBadge, this.setOpenSuperUserBadgeConfirm, this.setListOfBadges,
        this.warningMessages, this.errorMessages, this.setOpenOverride, this.setOpenConfirmSign, this.setOpenLeadWarningDialog, this.setMultipleBadgeCondition, this.action, this.exclusionInspection, this.cpjSignatures)
    }
    else if(this.routingType === "ROASSIGN" && this.action === "S"){
      verifyBadgesPQS(this, this.oqeCollections)
    }
    else if(isN834InspectionRouting(this.routingType) && this.action === "S"){
      verifySingleBadgePQS(this.userBadge, "N834", this);
    }
    else if(isN811InspectionRouting(this.routingType) && this.action === "S"){
      verifySingleBadgePQS(this.userBadge, "N811", this);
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

  executeSignValidated(signCondition, manuallyEnteredBadgePQS) {

    this.setOpenSignProgressIndicator(true)
    
    if (signCondition) {
      console.log("CONDITION " + signCondition)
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
      //action: this.action,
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
      //routingOqeList: [],  //Previously array data for old signature oqe table but replaced with new table.  Remove eventually once service updated.
      oqeCollections: this.oqeCollections,
      attachmentOQEs: this.attachmentOQEs,
      //fillerOqeList: null,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords,
      signDetails: this.signDetails,
      foremanCode: this.foremanCode,
      leadTrade: this.leadTrade,
      workOrder: this.workOrder,
      deptNumber: this.deptNumber,
      stopLightStatus: this.stopLightStatus,
      correctiveSign: this.correctiveSign,
      exclusionInspection: this.exclusionInspection,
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
                  cpjStatus = convertRoutingNameToDesktop(currentRouting, this.processType);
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

            if(this.action === "S"){ // Do not need to do PQS write backs on kicks or partials
              //PQS Write Back
              if (this.routingType === "PIP TRADE RTI" || this.routingType === "CAULK JS RTI" || this.routingType === "BURN JS RTI") {
                console.log("Manually entered badge PQS is " + this.manuallyEnteredBadgePQS)
                if(manuallyEnteredBadgePQS){// for the write back to PQS, we want to use the badge the super user has entered, rather than the super users badge
                  pqsUpdateService(manuallyEnteredBadgePQS, "", this.cpjSignatures) //pass in blank for tech sheet since we will get this from ROASSIGN routing
                }
                else{
                  pqsUpdateService(this.userBadge, "", this.cpjSignatures) //pass in blank for tech sheet since we will get this from ROASSIGN routing
                }
              }
              else if(isN834InspectionRouting(this.routingType)){
                pqsUpdateService(this.userBadge, "N834", null) //dont pass in anything for the signatures parameter since we already have tech sheet
              }
              else if(isN811InspectionRouting(this.routingType)){
                pqsUpdateService(this.userBadge, "N811", null) //dont pass in anything for the signatures parameter since we already have tech sheet
              }
            }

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
