import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, P2_TACK, P2_WELDROOT, P2_PRETACK, P2_FIT, CREDS_ERS, CREDS_LOCAL, P2_ROOT_NDT, P2_FINAL_NDT, P1_NDT_PROCEDURE, PQS, P1, P2 } from "../../Constants";
import notify, { ERROR, INFORMATION, SUCCESS } from "../alerts/notifier";
import { getDistinctList, convertRouting2ERS, convertRoutingNameToDesktop } from "../helpers/cpjUtils";
import CPJFinalSignoff from "./finalSignOffERS/P2/CPJFinalSignoff";
import Kafka from "../kafka/Kafka";
// import {checkForBuddyCheckTransition} from "./specialConditions/BuddyCheck";
import { checkForRTPerformed } from '../helpers/rtChecker';
import { checkForCorrectiveSignAdditionalReqs } from "./additionalRequirements/oqeAdditionalRequirements";

//Disabled for CGOLDM-2183. Customer has stated that this feature
//is no longer required.
//import { checkForSupervisorOverride } from "../overridesManagement/OverrideChecker";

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

//Note that special conditions other than "NONE" could also be calculated in SignaturesContent area specific to CPJ rules, e.g. P1 vs P2
const getSpecialConditions = (condition, signatureType, processType, routingType, cpjSignatures, leadTrade, warningMessages) => {

  let sCondition = condition;

  //CGOLDM-2003  If leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing. 
  // sCondition = checkForBuddyCheckTransition(processType, routingType, condition, leadTrade)

  if (routingType === "RECORDS REVIEW" && processType === "P1" && signatureType === "SAT") {  //These conditions do not exist in state trans for Partials or Kicks
    if (checkForRTPerformed(cpjSignatures)) {
      sCondition = "RT_YES"
    }
    else {
      sCondition = "RT_NO"
    }
  }

  // if (sCondition !== "NONE") {
  //   warningMessages.current.push(`Special Condition: ${sCondition}`)
  // }
  return sCondition;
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
  } else if (signatureType === "Audit") {
    return "A";
  } else {
    return "?"; //Should never get here, unless signatureTypes are defined incorrectly.
  }
};

const getCPJOverallDataRecord = async (nextRouting, xref, allAdminUpdatePendingRecords) => {
  if (allAdminUpdatePendingRecords.length > 0) {

    const overallDataRecord = await axios.get(`${EBDT_BASE}${MOBILE_ERS_BASE}/getOverallData/${xref}`, CREDS_LOCAL)

    const auEditorialCurrentRouting = await overallDataRecord.data.data[0] ? overallDataRecord.data.data[0].currentRouting : nextRouting;
    return auEditorialCurrentRouting
  } else {
    return nextRouting;
  }
}

function getWeldProcedureValue(weldProcedure, weldProcedureName) {
  let weldProcedureValue = undefined
  if (weldProcedureName === "sql_org_valu") {
    weldProcedureValue = weldProcedure.sql_org_valu
  }
  /*else if (weldProcedureName === "Consumable Insert Material Type") {
    weldProcedureValue = weldProcedure.wp_consum
  }*/
  else if (weldProcedureName === "Filler Material Type") {
    weldProcedureValue = weldProcedure.wp_consum
  }
  else if (weldProcedureName === "pos1") {
    weldProcedureValue = weldProcedure.wp_pos1
  }
  else if (weldProcedureName === "pos2") {
    weldProcedureValue = weldProcedure.wp_pos2
  }
  else if (weldProcedureName === "pos3") {
    weldProcedureValue = weldProcedure.wp_pos3
  }
  else if (weldProcedureName === "pos4") {
    weldProcedureValue = weldProcedure.wp_pos4
  }
  else if (weldProcedureName === "pos5") {
    weldProcedureValue = weldProcedure.wp_pos5
  }
  else if (weldProcedureName === "pos6") {
    weldProcedureValue = weldProcedure.wp_pos6
  }
  else if (weldProcedureName === "prev_sel") {
    weldProcedureValue = weldProcedure.wp_prev_sel
  }
  else if (weldProcedureName === "proc") {
    weldProcedureValue = weldProcedure.wp_proc
  }
  else if (weldProcedureName === "Technique Sheet Rev") {
    weldProcedureValue = weldProcedure.wp_revision
  }
  else if (weldProcedureName === "selected") {
    weldProcedureValue = weldProcedure.wp_selected
  }
  else if (weldProcedureName === "Technique Sheet") {
    weldProcedureValue = weldProcedure.wp_tech_sht
  }
  return weldProcedureValue.trim()
}

function validateWeldProcedures(weldProcedures, weldProcedureName1, weldProcedureValue1, weldProcedureName2, weldProcedureValue2, selectedOnly, arrayNumber, errorMessages) {
  let weldProcedureCheck1 = false
  let weldProcedureCheck2 = true
  let selectedCheck = false

  for (let i = 0; i < weldProcedures.length; i++) {
    let selected = undefined
    let weldProcedureValidation1 = undefined
    let weldProcedureValidation2 = undefined
    if (selectedOnly) {
      selected = getWeldProcedureValue(weldProcedures[i], "selected")
    }
    if (weldProcedureName1 !== "") {
      weldProcedureValidation1 = getWeldProcedureValue(weldProcedures[i], weldProcedureName1)
    }
    if (weldProcedureName2 !== "") {
      weldProcedureValidation2 = getWeldProcedureValue(weldProcedures[i], weldProcedureName2)
      weldProcedureCheck2 = false
    }
    //if selectedOnly check the values that indication selection
    //if not selected will be undefined and the check will procede
    if (selectedOnly === false) {
      if (weldProcedureValidation1.trim() === weldProcedureValue1.trim()) {
        weldProcedureCheck1 = true
        if (weldProcedureValidation2 !== undefined) {
          if (weldProcedureValidation2.trim() === weldProcedureValue2.trim()) {
            weldProcedureCheck2 = true
            break
          }
        }
      }
    }
    else if (selected === "S" || selected === "M") {
      selectedCheck = true
      if (weldProcedureValidation1.trim() === weldProcedureValue1.trim()) {
        weldProcedureCheck1 = true
        if (weldProcedureValidation2 !== undefined) {
          if (weldProcedureValidation2.trim() === weldProcedureValue2.trim()) {
            weldProcedureCheck2 = true
            break
          }
        }
      }
    }
  }

  if (!weldProcedureCheck1) {
    if (arrayNumber === undefined) {
      errorMessages.current.push(weldProcedureName1 + " is invalid")
    }
    else {
      errorMessages.current.push(weldProcedureName1 + " " + arrayNumber + " is invalid")
    }
  }
  if (!weldProcedureCheck2) {
    if (arrayNumber === undefined) {
      errorMessages.current.push(weldProcedureName2 + " is invalid")
    }
    else {
      errorMessages.current.push(weldProcedureName2 + " " + arrayNumber + " is invalid")
    }
  }
  if (selectedOnly && !selectedCheck) {
    errorMessages.current.push("No weld procedures have been selected for this xref and sequence.")
  }

}

function getPlugOQEValue(cpjSignatures) {

  const fitSignature = cpjSignatures.filter(
    s => ((s.signature.signType === "P" || s.signature.signType === "S") && (s.signature.kicked !== "K") && s.signature.routingType === P2_FIT)
  );

  const plugSerialNumber = fitSignature[0] ? fitSignature[0].oqesCollection.find(oqe => oqe.name.trim() === "PLUG_SERIAL_NUMBER") : "";

  console.log(`Fit Plug Serial Number to check against: ${plugSerialNumber.value}`)

  return plugSerialNumber.value.trim()
}

const pqsWebServiceCall = (badge, pqsQualList, signCPJ) =>{
  let qualidlist = [];

  pqsQualList.forEach(element => {
    qualidlist.push({
      qualid: element.qualid,
      attribute: element.attribute
    });
  });

  //TODO make sure we have the right quals being checked here
  const payloadPQS = {
    badge: badge,
    leadtrade: "000",
    qualidlist: qualidlist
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

        for(let i = 0; i < pqsQualList.length; ++i){
          if(!response.data.isqualifiedoutput.isqualifiedlist[i].isqualified){
            signCPJ.errorMessages.current.push("Badge " + badge + " is not qualified for procedure " + pqsQualList[i].procName + " in PQS.")
          }
        }

      }
      else if (response.data.status.status === "Failed"){
        //polyLeadSign.errorMessages.current.push("Error validating badge " + badge + ": " + response.data.status.description);
        if(response.data.status.description === "null: BADGE ID NOT ON DATABASE."){
          signCPJ.errorMessages.current.push("Badge " + badge + " does not exist in PQS.");
        }
        else{
          signCPJ.errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
        }
      }

      checkForErrorsAndExecute(signCPJ)
    })
    .catch(e => {
      signCPJ.errorMessages.current.push("There was an error validating against badge " + badge + " in PQS.")
      checkForErrorsAndExecute(signCPJ)
      console.log(e);
    });
}

function runRequiredValidationsAndExecute(signType, requiredValidations, oqeData, userBadge, overrides, signCPJ){
  let validations;
  let oqeDependencies;
  let pqsQualList;
  let pqsDynamicOQEList;
  //signCPJ.errorMessages.current.push("TEST STOP")

  if(requiredValidations){
    for(let i of requiredValidations){
      if(i.id.signType === signType && i.validationChecks){
        const json = JSON.parse(i.validationChecks);
        validations = json.validations;
        oqeDependencies = json.oqeDependencies;
        pqsQualList = json.pqsQualList;
        pqsDynamicOQEList = json.pqsDynamicOqes;
        // const validationsRaw = json.validations
        // validations = validationsRaw.split(",")
      }
    }
  }
  
  // if validations required, perform them
  let pqsValidationRequired = false;

  if(validations){
    for(let val of validations){
      if(val.trim() === PQS){
        pqsValidationRequired = true;
        break;
      }
    }
  }

  if(pqsValidationRequired){
    let dependenciesFulfilled = true;

    if(oqeDependencies){
      let pqsOqeDependencies = [];

      oqeDependencies.forEach(element => {
        if(element.validation === PQS){
          pqsOqeDependencies.push(element);
        }
      });

      for(let dependency of pqsOqeDependencies){
        let match = false;

        //loop through the oqe data to find a match on the required name and value
        for(let oqeDataItem of oqeData){
          if(dependency.oqeName === oqeDataItem.name && dependency.oqeValue === oqeDataItem.value){
            match = true;
            break;
          }
        }

        if(!match){
          dependenciesFulfilled = false;
          break;
        }
      }
    }

    if(dependenciesFulfilled){
      //This covers both the case of all OQE depencies (including 0) being fulfilled
      
      //We want to call the web service, so construct the final PQS qual list
      if(!pqsQualList) pqsQualList = [];

      if(pqsDynamicOQEList){

        //Encapsulated here to make route step-specific logic easier to implement
        let getOQEPQSData = ((oqe, procName) => {
          let addlReqs;
          let addlDataItemMatch = null;
          if(oqe.additionalReqs){
            //Read in list item Additional Data
            try{
              addlReqs = JSON.parse(oqe.additionalReqs);
            }
            catch(e){
              throw "Could not parse OQE PQS config data";
            }

            //Find the matching Additional Data object
            if(addlReqs.listItemsAdditionalData){
              for(const data of addlReqs.listItemsAdditionalData){
                if(data.name === procName){
                  addlDataItemMatch = data;                  
                  break;
                }
              }
            }
          }

          let retVal = {
            configFound: false,
            pqsValidation: null,
            qualID: null
          };

          if(addlDataItemMatch){
            if(typeof addlDataItemMatch.pqsValidation !== 'undefined'){
              retVal.pqsValidation = addlDataItemMatch.pqsValidation;
              retVal.configFound = true;
            }

            if(typeof addlDataItemMatch.qualid !== 'undefined'){
              retVal.qualID = addlDataItemMatch.qualid;
              retVal.configFound = true;
            }
          }

          return retVal;
        });

        pqsDynamicOQEList.forEach(element => {
          try{
            let oqeMatch;
            let procName;

            //Find the OQE with the matching name
            for(let oqeDataItem of oqeData){
              if(element === oqeDataItem.name){
                oqeMatch = oqeDataItem;
                break;
              }
            }

            if(!oqeMatch){
              throw "Could not find OQE PQS config data";
            }

            //Get the procedure name from the OQE
            procName = oqeMatch.value;
            
            if(!procName){
              throw "OQE PQS config data missing name";
            }

            let pqsData = getOQEPQSData(oqeMatch, procName);

            //This is the correct value for NDT Procedure checks, but may
            //need to be updated if other types of PQS checks are needed
            let attribute = "D";

            if(pqsData.configFound){
              //Found PQS config data. We should have either:
              //(pqsValidation = true, qualid = <Some Value>)
              //OR
              //(pqsValidation = false)

              if(pqsData.pqsValidation === null){
                //PQS settings for this OQE are misconfigured
                throw "OQE PQS config data missing validation parameter"
              }
              else if(pqsData.pqsValidation){
                //PQS test should occur

                if(pqsData.qualID === null){
                  //PQS settings for this OQE are misconfigured
                  throw "OQE PQS config data missing validation parameter"
                }
                else{
                  //Success! Add a test to the list
                  pqsQualList.push({
                    qualid: pqsData.qualID,
                    attribute: attribute,
                    procName: procName
                  });
                }
              } 
              else{
                //No PQS validation required. Do not add a test to the list
              }
            }
            else{
              //No PQS config data found

              if(oqeMatch.name === P1_NDT_PROCEDURE){
                //Disabled for CGOLDM-2183. Customer has stated that this feature
                //is no longer required. Default behavior is now to require a
                //sinature comment in this case, which is implemented through
                //OQE configuration

                //Default behavior for NDT Procedure - check for supervisor override
                //If there is one, no PQS validation required. Otherwise throw an error

                // if(!checkForSupervisorOverride(userBadge, oqeMatch.collectionName, overrides)){
                //   throw{
                //     type: "override",
                //     msg: "No matching PQS information for " + oqeMatch.displayName +
                //     " " + oqeMatch.value + ". Supervisor override required."
                //   }
                // }
              }
              else{
                //Standard default behavior - reject sign due to PQS validation failure
                throw "OQE PQS config data missing Qual ID";
              }
            }
          }
          catch(e){
            let msg;
            let superUserStop;

            //Disabled for CGOLDM-2183. Customer has stated that this feature
            //is no longer required.
            // if(e.type === "override"){
            //   msg = e.msg;
            //   superUserStop = false;
            // }
            // else{
            msg = "Problem encountered with PQS configuration: " + e +
              ". Contact IT for support."
            superUserStop = true;
            //}

            signCPJ.errorMessages.current.push(msg);
            if(superUserStop){
              signCPJ.setSuperuserStop(true);
            }
          }
        });
      }

      if(pqsQualList.length > 0){
        pqsWebServiceCall(userBadge, pqsQualList, signCPJ);
      }
      else{
        checkForErrorsAndExecute(signCPJ);
      }
    }
    else{
      //This occurs if there are OQE dependencies that are not fulfilled
      checkForErrorsAndExecute(signCPJ);
    }
  }
  else{
    //If there are no validations on this routing, check for warning/errors and executeSign
    checkForErrorsAndExecute(signCPJ)
  }
}

function checkForErrorsAndExecute(signCPJ) {

  if (signCPJ.warningMessages.current.length > 0 || signCPJ.errorMessages.current.length > 0) {
    signCPJ.setOpenOverride(true)
  }
  else {
    if(signCPJ.processType === P2){
      signCPJ.executeSignValidated();
    }
    else if (signCPJ.processType === P1)
     if(signCPJ.action === "S"){
      signCPJ.setOpenConfirmSign(true)
     }
     else{
      signCPJ.executeSignValidated();
     }
  }
}


export default class SignCPJJoint {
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
    cpjSignOQEData,
    cpjFillerData,
    allAdminUpdatePendingRecords,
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
    oqeCollections,
    setOpenSignProgressIndicator,
    ebGatherAllData,
    info,
    correctiveSign,
    attachmentOQEs,
    requiredValidations,
    overrides,
    oqesRequiringComment,
    setOqesRequiringComment,
    openConfirmSign,
    setOpenConfirmSign
  ) {
    // console.log(cpjSignOQEData);

    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.action = getSignAction(signatureType);
    this.routingType = routingType;
    this.processType = processType;
    this.condition = getSpecialConditions(condition, signatureType, processType, routingType, cpjSignatures, leadTrade, warningMessages);
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.drawingRev = drawingRev ? drawingRev.trim() : "";
    this.subRoute = subRoute;
    this.comment = comment;
    this.userID = userInfo.surname.toUpperCase();
    this.isCPJSuperUser = isCPJSuperUser;
    this.userBadge = userInfo.badge;
    this.cpjSignOQEData = cpjSignOQEData ? cpjSignOQEData : [];
    this.oqeCollections = oqeCollections ? oqeCollections : [];
    this.cpjFillerData = cpjFillerData;
    this.allAdminUpdatePendingRecords = allAdminUpdatePendingRecords;
    this.handleSubmit = handleSubmit;
    this.openCloseSignDrawer = openCloseSignDrawer;
    this.isJointButtWeld = isJointButtWeld;
    this.weldProcedures = weldProcedures ? weldProcedures : [];
    this.errorMessages = errorMessages ? errorMessages : [];
    this.warningMessages = warningMessages ? warningMessages : [];
    this.setSuperuserStop = setSuperuserStop
    this.openOverride = openOverride
    this.setOpenOverride = setOpenOverride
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
    this.setOpenSignProgressIndicator = setOpenSignProgressIndicator
    this.ebGatherAllData = ebGatherAllData
    this.info = info
    this.kafka = new Kafka(xrefId, xrefSeq, routingType, this.action, "Regular", processType, userInfo, ebGatherAllData, info);
    this.correctiveSign = correctiveSign
    this.attachmentOQEs = attachmentOQEs
    this.requiredValidations = requiredValidations
    this.overrides = overrides;
    this.openConfirmSign = openConfirmSign
    this.setOpenConfirmSign = setOpenConfirmSign
  }

  executeSign() {
    
    //if tech sheet required
    let techSheetValue = undefined
    let techSheetRevValue = undefined
    let fillerMaterialValue = undefined
    let plugRemoved = undefined
    let enteredDrawingRev = undefined
    for (let i = 0; i < this.oqeCollections.length; i++) {
      const data = this.oqeCollections[i]
      if (data.name === "TECH_SHEET") {
        techSheetValue = data.value.trim();
      }
      if (data.name === "TECH_SHEET_REV") {
        techSheetRevValue = data.value.trim();
      }
      if (data.name === "FILLER_MATERIAL_TYPE") {
        fillerMaterialValue = data.value.trim();
      }
      if (data.name === "PLUG_REMOVED") {
        plugRemoved = data.value.trim();
      }
      if (data.name === "DRAWING_REV") {
        enteredDrawingRev = data.value.trim();
      }
    }

    if (techSheetValue !== undefined || techSheetRevValue !== undefined) {
      validateWeldProcedures(this.weldProcedures, "Technique Sheet", techSheetValue, "Technique Sheet Rev", techSheetRevValue, true, undefined, this.errorMessages)
    }
    if (fillerMaterialValue !== undefined && fillerMaterialValue !== "") {
      validateWeldProcedures(this.weldProcedures, "Filler Material Type", fillerMaterialValue, "", 0, false, undefined, this.errorMessages)
    }
    if (this.cpjFillerData.length > 0) {
      //check filler list
      for (let i = 0; i < this.cpjFillerData.length; i++) {
        const fillerMaterial = this.cpjFillerData[i].FillerMatType

        if(fillerMaterial){
          validateWeldProcedures(this.weldProcedures, "Filler Material Type", fillerMaterial, "", 0, false, i + 1, this.errorMessages)
        }
      }
    }

    if (enteredDrawingRev !== undefined && enteredDrawingRev !== "") {
      if (enteredDrawingRev.trim() !== this.drawingRev) {
        this.errorMessages.current.push("The entered drawing rev does not match the drawing rev on file for this joint.");
      }
    }

    if (this.routingType === P2_PRETACK) {
      const plugSerialNumber = getPlugOQEValue(this.cpjSignatures)

      if (plugSerialNumber !== undefined || plugRemoved !== undefined) {
        //make sure this is a sign rather than a kick
        if (this.action !== "K") {
          if (plugSerialNumber !== plugRemoved) {
            this.errorMessages.current.push("The Plug Serial Number Entered Does Not Match the Plug Serial Number Entered in the Fit Routing.")
          }
        }
      }
    }
    else if (this.routingType === P2_FINAL_NDT && this.action !== "K") {  //Check should not be done on KICK signs

      //get the Final ID Accessible OQE record
      const finalIDAccessible = this.oqeCollections.filter(oqe => oqe.name === "FINAL_ID_ACCESSIBILE");

      // console.log("FINAL ID ACCESSIBLE VALUE: " + finalIDAccessible[0].value)
      // console.log("FINAL ID ACCESSIBLE VALUE Length: " + finalIDAccessible[0].value.length)

      if (finalIDAccessible[0].value.trim().length > 0) {
        const fidAccessI = parseInt(finalIDAccessible[0].value)
        //Convert value to a number and see if it is between 0 and 100 percent.  Error if not true
        if (fidAccessI >= 0 && fidAccessI <= 100) {
          console.log("Percent Entered for Final Accessbile Value is Valid.")
        } else {
          this.errorMessages.current.push(`${finalIDAccessible[0].value} is not an acceptable Final ID Accessible value between 0-100%`);
        }

      }
    }



    //This check is only required when the Joint is a Butt Weld.  Will Execute the Consumbale Insert Type and Insert Size checks on OQEs that match
    if (this.isJointButtWeld) {

      //Now get a list of INSERT MATERIAL TYPE OQES, if at least one then we need to verify that each one user types is valid consumable insert type
      const userEnteredInsertTypes = this.getInsertMaterialTypeOQEs(this.oqeCollections);

      //Now get a list of INSERT MATERIAL TYPE OQES, if at least one then we need to verify that each one user types is valid consumable insert type
      const userEnteredInsertSizes = this.getInsertSizeOQEs(this.oqeCollections);

      // console.log("User Entered INSERT MAT TYPES: " + userEnteredInsertTypes);
      // console.log("User Entered INSERT SIZES: " + userEnteredInsertSizes);

      if (userEnteredInsertTypes.length > 0 || userEnteredInsertSizes.length > 0) {
        //For Consumable Insert Check the Joint needs to be a butt weld or "WB".  For now we need to check on Joint Design equal to PN-1A
        this.validateConsumableInsertAndExecute(
          this.weldProcedures,
          userEnteredInsertTypes,
          userEnteredInsertSizes
        );
      } else {
        //Valid P2 Butt Weld Joint but the routing does not have any INSERT MATERIAL TYPE OR SIZE OQES to validate against.
        // Still need to sign this routing.
        runRequiredValidationsAndExecute(this.action, this.requiredValidations, this.oqeCollections, this.userBadge, this.overrides, this)
      }
    }
    else {
      //Regular sign without extra validation for Consumable Insert Type and Size
      console.log("ERRORS CURRENT " + this.errorMessages.current.length)
      console.log("WARNINGS CURRENT " + this.warningMessages.current.length)

      runRequiredValidationsAndExecute(this.action, this.requiredValidations, this.oqeCollections, this.userBadge, this.overrides, this)
    }

    // alert(this.condition)  //Debug to see the condition that is being passed through

  }



  executeSignValidated() {

    this.setOpenSignProgressIndicator(true)

    let lastModified = ""
    if (this.ebGatherAllData) {
      lastModified = this.ebGatherAllData.overallData[0].lastModified;
    }
    const payload = {
      processType: this.processType,
      //action: this.action,
      condition: this.condition,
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
      //routingOqeList: this.cpjSignOQEData,
      oqeCollections: this.oqeCollections,
      attachmentOQEs: this.attachmentOQEs,
      //fillerOqeList: this.cpjFillerData,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords,
      signDetails: this.signDetails,
      foremanCode: this.foremanCode,
      leadTrade: this.leadTrade,
      workOrder: this.workOrder,
      deptNumber: this.deptNumber,
      stopLightStatus: null, // this field only applies to POLY/LEAD
      correctiveSign: this.correctiveSign,
      exclusionInspection: null,  // this field only applies to POLY/LEAD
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
            getCPJOverallDataRecord(response.data.data, this.xrefId, this.allAdminUpdatePendingRecords).then(response => {

              currentRouting = response;

              // if we are signing off from FILE RT FILM PACKS -> COMPLETE, we do not want to write to ers
              // if we signed off RECORDS REVIEW and transitioned to FILE RT FILM PACKS, then we do want to write to ers
              if ((currentRouting === "COMPLETE" && this.routingType !== "FILE RT FILM PACKS") || (currentRouting === "FILE RT FILM PACKS" && this.processType === "P1")) { //P2 Final NDT successful sign will go to COMPLETE, branch off to handle differently since it is final
                
                let finalSignComment = ""

                if(this.processType === "P2"){
                  finalSignComment = "Mobile P2 Final NDT Signoff"
                }
                else if (this.processType === "P1"){
                  finalSignComment = "Mobile P1 Records Review Signoff"
                }
                
                const finalERSSignOff = new CPJFinalSignoff(this.xrefId, this.xrefSeq, "Sign", finalSignComment, this.isJointButtWeld, currentRouting, this.processType, null);

                finalERSSignOff.sign().then((response) => {
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  this.setOpenSignProgressIndicator(false)
                  notify("ERS Final Signoff Completed - " + response.data.description, SUCCESS);
                }).catch(error => {
                  console.log("Final P2 Signoff to ERS Failed.")
                  // notify("Final P2 Signoff to ERS Failed.", ERROR);
                  this.setOpenSignProgressIndicator(false)
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  console.log(error)
                  notify(error.toString(), ERROR);
                })
              }
              else {

                let cpjStatus
                let nextJob

                if (currentRouting === "COMPLETE" && this.routingType === "FILE RT FILM PACKS") {
                  cpjStatus = "SOLD";
                  nextJob = "COMPLM";
                }
                else {
                  cpjStatus = convertRoutingNameToDesktop(currentRouting, this.processType);
                  nextJob = convertRoutingNameToDesktop(currentRouting, this.processType)
                }

                if (this.dxcCPJStatus == cpjStatus && this.dxcNextJob == nextJob) {
                  //SKIP THE WEB SERVICE CALL, NO CHANGES TO BE MADE
                  console.log("SKIPPED THE SERVICE CALL")
                  this.openCloseSignDrawer();
                  this.handleSubmit(this.xrefId);
                  this.setOpenSignProgressIndicator(false)
                  notify("Success", SUCCESS, 100000);
                }
                else {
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
            this.setOpenSignProgressIndicator(false)
            notify(error.response.data.message, ERROR);
          }
          else {
            this.setOpenSignProgressIndicator(false)
            notify(error.toString(), ERROR);
          }
        }
      );
  }

  statusNextJob_DXCS(xref, sequence, cpjStatus, nextJob) {
    const url = EBDT_BASE + "/rest/cpj/routing";

    // let cpjStatus = currentRouting;

    // // if (this.action === "K") {
    // //   cpjStatus = "KICKED";
    // // }

    // if (currentRouting === "COMPLETE") {
    //   cpjStatus = "SOLD";
    // }

    const payload = {
      xref: xref,
      seq: sequence,
      cpj_status: cpjStatus,
      next_job: nextJob
    };

    return axios
      .post(url, payload, CREDS_ERS)
      .then(res => {
        if (res.data.status.status === "Success") {
          this.showResults(res);
          this.openCloseSignDrawer();
          this.handleSubmit(this.xrefId);
          notify(res.data.status.description, SUCCESS, 100000);
          this.setOpenSignProgressIndicator(false)
          //this.getKafkaCode()
        }
        else {
          this.openCloseSignDrawer();
          this.handleSubmit(this.xrefId);
          notify(res.data.status.description, INFORMATION, 200000);
          this.setOpenSignProgressIndicator(false)
        }
      })
      .catch(e => {
        this.setOpenSignProgressIndicator(false)
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  // getKafkaCode(){
  //   const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getKafkaCodeForEvent`;

  //   const payload = {
  //     action: this.routingType,
  //     signType: this.action,
  //     signDetails: "Regular",
  //     processType: this.processType
  //   };

  //   axios
  //     .post(url, JSON.stringify(payload),CREDS_LOCAL)
  //     .then(
  //       response => {

  //         if (response.data.success) {
  //           response.data.eventCode;
  //           this.callKafkaService(eventCode)

  //         }
  //       },
  //       error => {
  //         notify(error.toString(), ERROR);
  //         console.log(error);
  //       }
  //     );

  // }

  // callKafkaService(eventCode){
  //   const axios = require("axios");

  //   const xref = this.xrefId;

  //   const badge = this.badge;

  //   const xrefSeq = this.xrefSeq;

  //   //http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/{eventcode}/{xref}/{badge}/{xrefSeq}

  //   const url = "http://ah875036eb:7001/KafkaWebSocket/kafka/cpj/produce/local/" + eventCode + "/" + xref + "/" + badge + "/" + xrefSeq

  //   return axios
  //     .post(url, {},CREDS_LOCAL)
  //     .then(res => {
  //       showResults(res);
  //     })
  //     .catch(e => {
  //       console.log(e);
  //     });
  // }


  //This function is meant to help with the Consumable Insert Validation Check on Insert Type validation.
  //It will query the user OQE entered in values for the routing to be signed.  It will return a list of all INSERT_MATERIAL_TYPE and values
  //entered in by the user.  This list will then be validated before signing is allowed.
  getInsertMaterialTypeOQEs(oqeCollections) {
    const listOfMaterialTypes = [];

    if (oqeCollections) {
      console.log(oqeCollections);

      oqeCollections.map(oqeRecord => {
        if (oqeRecord.name === "INSERT_MATERIAL_TYPE") {
          console.log(oqeRecord.value), listOfMaterialTypes.push(oqeRecord.value);
        }
      });
    }
    return listOfMaterialTypes;
  }

  //This function is meant to help with the Consumable Insert Validation Check on Insert Size validation.
  //It will query the user OQE entered in values for the routing to be signed.  It will return a list of all INSERT_SIZE and values
  //entered in by the user.  This list will then be validated before signing is allowed.
  getInsertSizeOQEs(oqeCollections) {
    const listOfInsertSizes = [];

    if (oqeCollections) {
      console.log(oqeCollections);

      oqeCollections.map(oqeRecord => {
        if (oqeRecord.name === "INSERT_SIZE") {
          console.log(oqeRecord.value), listOfInsertSizes.push(oqeRecord.value);
        }
      });
    }
    return listOfInsertSizes;
  }

  loadAllValidWeldProcRecords(weldProcedures, validConsumableInserts, validInsertSizes, noProcedureCondition) {
    //Array of promises is an array, where each element is of type Promise. It is not itself a promise.
    const arrayOfPromises = weldProcedures.map(weldProcedure =>

      //We have at least one weld procedure at this point, now check if it is "NO PROC" and set flag if found
      this.loadWeldProcedureRecord(
        weldProcedure.wp_tech_sht.trim(),
        weldProcedure.wp_revision.trim(),
        validConsumableInserts,
        validInsertSizes,
        noProcedureCondition
      )

    );
    //Promise.all takes an array of promises as input, and then returns a single Promise as output.
    //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
    return Promise.all(arrayOfPromises)
      .then(() => {
        return Promise.resolve();
      })
      .catch(e => {
        console.log(e);
        return Promise.reject();
      });
  }

  loadWeldProcedureRecord(
    weldtechsheet,
    weldrev,
    validConsumableInserts,
    validInsertSizes,
    noProcedureCondition
  ) {

    const body = {
      weldtechsheet: weldtechsheet,
      weldrev: weldrev
    };
    const url = EBDT_BASE + "/rest/cpj/validci";

    // eb7hel3tabledata

    return axios
      .post(url, body, CREDS_ERS)
      .then(response => {
        // console.log("VALIDCI Data Response:"+ JSON.stringify(response))
        console.log(response.data.eb7hel3tabledata);
        if (weldtechsheet === "NO PROC") {
          noProcedureCondition.push("NO PROC")
        }

        if (response.data.eb7hel3tabledata) {
          response.data.eb7hel3tabledata.map((eb7hWeldRecord, index) => {

            console.log("Insert Material Type:" + eb7hWeldRecord.inserttype)
            console.log("Insert Size:" + eb7hWeldRecord.insertsize)
            validConsumableInserts.push(eb7hWeldRecord.inserttype ? eb7hWeldRecord.inserttype.trim() : "")
            validInsertSizes.push(eb7hWeldRecord.insertsize ? Number.parseFloat(eb7hWeldRecord.insertsize.trim()) : "")
          }
          );
        }
      })
      .catch(e => {
        console.log(e);
      });
  }

  validateConsumableInsertAndExecute(weldProcedures, userEnteredFillerTypes, userEnteredInsertSizes) {
    const validInsertMaterialTypes = []; //Given a tech sheet and rev we will call the DXC service and build a list of valid cons insert types.
    const validInsertSizes = []; //Given a tech sheet and rev we will call the DXC service and build a list of valid cons insert sizes.
    const noProcedureCondition = [];  //Scenario where there is 1 Weld Procedure but it is defined int tech sheet name as "NO PROC".  Added specifically to get "No Proc" condition where validation for type and size should be skipped.

    if (weldProcedures) {
      let weldProceduresToUse = weldProcedures;  //Default to all available Weld Procs and use for FIT routing validation.

      //For TACK routing we need to validate OQE entry against only the selected ones.  Either "S" or "M" for manual weld proc addition. 
      if (this.routingType === P2_TACK) {
        weldProceduresToUse = weldProcedures.filter(weldProcedure => (weldProcedure.wp_selected === "S" || weldProcedure.wp_selected === "M"))
      }
      console.log("Number of Original Weld Procedures: " + weldProcedures.length);
      console.log("Number of Selected or Manual Weld Procedures to check: " + weldProceduresToUse.length);

      if (weldProceduresToUse.length) {
        this.loadAllValidWeldProcRecords(weldProceduresToUse, validInsertMaterialTypes, validInsertSizes, noProcedureCondition)
          .then(() => {

            if (!noProcedureCondition.length > 0) {  //Skip Validation if "NO PROC" record was found

              this.checkUserInsertMaterialTypeForErrors(
                validInsertMaterialTypes,
                userEnteredFillerTypes
              )

              this.checkUserInsertSizeForErrors(
                validInsertSizes,
                userEnteredInsertSizes
              )
            }

            runRequiredValidationsAndExecute(this.action, this.requiredValidations, this.oqeCollections, this.userBadge, this.overrides, this)
          }
          )
          .catch(e => {
            console.log(e);
          });
      } else {
        this.errorMessages.current.push("No Weld Procedures to validate Consumable Insert Material Type and Insert Size. Check to see if one was selected (ACT = 'S' or 'M')")
        runRequiredValidationsAndExecute(this.action, this.requiredValidations, this.oqeCollections, this.userBadge, this.overrides, this)
      }
    }
  }

  checkUserInsertMaterialTypeForErrors(
    validConsumableInserts,
    userEnteredFillerTypes
  ) {
    let allowExecuteFlag = true;

    const listOfInvalidEntries = [];

    if (userEnteredFillerTypes) {
      // console.log(userEnteredFillerTypes);
      // console.log(validConsumableInserts);

      userEnteredFillerTypes.map(userFillerOQE => {
        if (validConsumableInserts.includes(userFillerOQE)) {
          console.log("Match found for " + userFillerOQE);
        } else {
          console.log("No Match found for " + userFillerOQE);
          listOfInvalidEntries.push(userFillerOQE);
          allowExecuteFlag = false; //If any of the user entries for FILLER does not validate against the list of insertTypes returned by the service then do not allow user to sign.
        }
      });
    }

    if (allowExecuteFlag) {
      //Finally execute the regular sign service if all validation has passed.
      //this.executeSignValidated();
    } else {
      this.errorMessages.current.push(`Consumable Insert Material Type ${listOfInvalidEntries} entered is invalid`);
      const distinctMaterialInsertTypes = getDistinctList(validConsumableInserts)
      this.errorMessages.current.push(`Valid Consumable Insert Material Types: ${distinctMaterialInsertTypes.toString()}`);
    }
  }

  checkUserInsertSizeForErrors(
    validInsertSizes,
    userEnteredInsertSizes
  ) {
    let allowExecuteFlag = true;
    const listOfInvalidEntries = [];

    if (userEnteredInsertSizes) {
      // console.log(userEnteredFillerTypes);
      // console.log(validConsumableInserts);

      userEnteredInsertSizes.map(userInsertSize => {
        const insertSizeI = Number.parseFloat(userInsertSize);
        if (validInsertSizes.includes(insertSizeI)) {
          console.log("Match found for " + insertSizeI);
        } else {
          console.log("No Match found for " + insertSizeI);
          listOfInvalidEntries.push(insertSizeI);
          allowExecuteFlag = false; //If any of the user entries for FILLER does not validate against the list of insertTypes returned by the service then do not allow user to sign.
        }
      });
    }

    if (allowExecuteFlag) {
      //Finally execute the regular sign service if all validation has passed.
      //this.executeSignValidated();
    } else {
      if (listOfInvalidEntries.toString() === "NaN") { //If user entered in Not a Number then tell them
        this.errorMessages.current.push(`Consumable Insert Size must be in decimal format.  ( e.g. 0.1234)`);
      } else {
        this.errorMessages.current.push(`Consumable Insert Size ${listOfInvalidEntries} entered is invalid`);
      }
      const distinctInsertSizes = getDistinctList(validInsertSizes)
      this.errorMessages.current.push(`Consumable Valid Insert Sizes: ${distinctInsertSizes.toString()}`);
    }
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }


}
