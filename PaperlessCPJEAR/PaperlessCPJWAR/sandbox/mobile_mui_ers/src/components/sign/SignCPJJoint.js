import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE, MOBILE_ERS_BASE } from "../../Constants";
import WarningOverride from "../alerts/WarningOverride";


const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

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
  } else if (signatureType === "Partial") {
    return "Z";
  } else if (signatureType === "Kick") {
    return "K";
  } else {
    return "?"; //Should never get here, unless signatureTypes are defined incorrectly.
  }
};

function validateTechSheetAndRev(weldProcedures, techSheetValue, techSheetRevValue, warningMessages, setWarningMessages) {
  let techSheetValid = false
  let techSheetRevValid = false
  debugger

  const warnings = JSON.parse(JSON.stringify(warningMessages))

  for (let j = 0; j < weldProcedures.length; j++) {
    const validTechSheet = weldProcedures[j].wp_tech_sht
    const validTechSheetRev = weldProcedures[j].wp_revision
    const selected = weldProcedures[j].wp_selected

    //add an if statement to check if the 
    //weld procedure has been selected
    /*if(selected.trim === ""){

    }*/
    if (techSheetValue === validTechSheet.trim()) {
      techSheetValid = true
      if (techSheetRevValue === validTechSheetRev.trim()) {
        techSheetRevValid = true
      }
    }

  }
  if (!techSheetValid) {
    //notify("Tech Sheet is Invalid", ERROR);
    warnings.push("Tech Sheet is Invalid")
  }
  if (!techSheetRevValid) {
    //notify("Tech Sheet Rev is Invalid", ERROR);
    warnings.push("Tech Sheet Rev is Invalid")
  }

  setWarningMessages(warnings)
  return (
    {
      techSheetValid: techSheetValid,
      techSheetRevValid: techSheetRevValid,
      warnings: warnings
    }
  )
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
    warningMessages,
    setWarningMessages,
    openOverride,
    setOpenOverride,
    continueWithErrors,
    setContinueWithErrors,
    signDetails
  ) {
    // console.log(cpjSignOQEData);

    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.action = getSignAction(signatureType);
    this.routingType = routingType;
    this.processType = processType;
    this.condition = condition;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.subRoute = subRoute;
    this.comment = comment;
    this.userID = userInfo.userid;
    this.isCPJSuperUser = isCPJSuperUser;
    this.userBadge = userInfo.badge;
    this.cpjSignOQEData = cpjSignOQEData;
    this.cpjFillerData = cpjFillerData;
    this.allAdminUpdatePendingRecords = allAdminUpdatePendingRecords;
    this.handleSubmit = handleSubmit;
    this.openCloseSignDrawer = openCloseSignDrawer;
    this.isJointButtWeld = isJointButtWeld;
    this.weldProcedures = weldProcedures ? weldProcedures : [];
    this.warningMessages = warningMessages
    this.setWarningMessages = setWarningMessages
    this.openOverride = openOverride
    this.setOpenOverride = setOpenOverride
    this.continueWithErrors = continueWithErrors
    this.setContinueWithErrors = setContinueWithErrors
    this.signDetails = signDetails
  }

  executeSign() {
    //debugger
    //if tech sheet required
    let check1 = true

    let techSheetValue = undefined
    let techSheetRevValue = undefined
    for (let i = 0; i < this.cpjSignOQEData.length; i++) {
      const data = this.cpjSignOQEData[i]
      if (data.id.name === "TECH_SHEET") {
        techSheetValue = data.value
      }
      if (data.id.name === "TECH_SHEET_REV") {
        techSheetRevValue = data.value
      }
      if (techSheetValue !== undefined && techSheetRevValue !== undefined) {
        break
      }
    }

    if (techSheetValue !== undefined || techSheetRevValue !== undefined) {
      const techAndRevValid = validateTechSheetAndRev(this.weldProcedures, techSheetValue, techSheetRevValue, this.warningMessages, this.setWarningMessages)
      if (!techAndRevValid.techSheetValid || !techAndRevValid.techSheetRevValid) {
        //if the user is a super user and there are errors 
        const validationWarnings = techAndRevValid.warnings
        if (this.isCPJSuperUser && validationWarnings.length > 0) {
          //give them the override option
          //if they choose to continue change check1 to true
          debugger
          this.setOpenOverride(true)
          check1 = this.continueWithErrors
        }
        else {
          check1 = false
        }
      }
    }





    //This check is only required when the Joint is a Butt Weld
    if (this.isJointButtWeld && check1) {
      //Now get a list of FILLER TYPE OQES, if at least one then we need to verify that each one user types is valid consumable insert type
      const userEnteredFillerTypes = this.getFillerTypeOQEs(
        this.cpjSignOQEData
      );

      console.log("User Entered FILLER MAT TYPES: " + userEnteredFillerTypes);

      if (userEnteredFillerTypes.length > 0) {
        //For Consumable Insert Check the Joint needs to be a butt weld or "WB".  For now we need to check on Joint Design equal to PN-1A
        this.validateConsumableInsertAndExecute(
          this.weldProcedures,
          userEnteredFillerTypes
        );
      } else {
        //Valid P2 Butt Weld Joint but the routing does not have any FILLER MATERIAL TYPE OQES to validate against.
        // Still need to sign this routing.
        this.executeSignValidated();
      }
    }
    else if (check1) {
      //Regular sign without extra validation for Consumable Insert
      this.executeSignValidated();
    }
  }



  executeSignValidated() {
    // alert(this.condition)  //Debug to see the condition that is being passed through

    const payload = {
      processType: this.processType,
      action: this.action,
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
        comments: this.comment, //Must not exceed 20 characters.
        dateTime: null,
        id: null
      },
      routingOqeList: this.cpjSignOQEData,
      fillerOqeList: this.cpjFillerData,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords,
      signDetails: this.signDetails
    };

    const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/executeSign`;
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, JSON.stringify(payload), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            this.statusNextJob_DXCS(
              this.xrefId,
              this.xrefSeq,
              response.data.data
            );
            //notify(response.data.message, SUCCESS);
            this.openCloseSignDrawer();
            this.handleSubmit(this.xrefId);
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          if (error.response.data.message) {
            notify(error.response.data.message, ERROR);
          }
          else {
            notify(error.toString(), ERROR);
          }
        }
      );
  }

  statusNextJob_DXCS(xref, sequence, currentRouting) {
    const url = EBDT_BASE + "/rest/cpj/routing";

    //Below credentials are strictly used for testing locally.  This shall be removed prior to TO.
    const user = "EQACPJSign";

    const pwd = "LDAP?test1";

    let cpjStatus = currentRouting;

    if (this.action === "K") {
      cpjStatus = "KICKED";
    }

    if (currentRouting === "COMPLETE") {
      cpjStatus = "SOLD";
    }

    const payload = {
      xref: xref,
      seq: sequence,
      cpj_status: cpjStatus,
      next_job: currentRouting
    };

    return axios
      .post(url, payload, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(res => {
        if (res.data.success) {
          this.showResults(res);
          notify(res.data.status.description, SUCCESS, 10000);
          //this.getKafkaCode()
        }
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  // getKafkaCode(){
  //   const url = `${EBDT_BASE}${MOBILE_ERS_BASE}/getKafkaCodeForEvent`;
  //   const user = "weblogic";
  //   const pwd = "welcome1";

  //   const payload = {
  //     action: this.routingType,
  //     signType: this.action,
  //     signDetails: "Regular",
  //     processType: this.processType
  //   };

  //   axios
  //     .post(url, JSON.stringify(payload), {
  //       auth: {
  //         username: user,
  //         password: pwd
  //       }
  //     })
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
  //     .post(url, {}, {
  //       auth: {
  //         username: "weblogic",
  //         password: "welcome1"
  //       }
  //     })
  //     .then(res => {
  //       showResults(res);
  //     })
  //     .catch(e => {
  //       console.log(e);
  //     });
  // }


  //This function is meant to help with the Consumable Insert Validation Check on Insert Type validation.
  //It will query the user OQE entered in values for the routing to be signed.  It will return a list of all FILLER_MATERIAL_TYPE and values
  //entered in by the user.  This list will then be validated before signing is allowed.
  getFillerTypeOQEs(cpjSignOQEData) {
    const listOfFillerTypes = [];

    if (cpjSignOQEData) {
      console.log(cpjSignOQEData);

      cpjSignOQEData.map(oqeRecord => {
        if (oqeRecord.id.name === "FILLER_MATERIAL_TYPE") {
          console.log(oqeRecord.value), listOfFillerTypes.push(oqeRecord.value);
        }
      });
    }

    return listOfFillerTypes;
  }

  getAllWeldProcInsertTypes(weldProcedures, validConsumableInserts) {
    //Array of promises is an array, where each element is of type Promise. It is not itself a promise.
    //  const fetchAndCheckMic = ((micNumber) => axios.get(EBDT_BASE + "/rest/cpj/md/" + micNumber,{auth: {username: user,password: pwd}}).then(response => checkForError(response, micNumber, micNumberMaterialMap)));

    const arrayOfPromises = weldProcedures.map(weldProcedure =>
      this.addConsumableInsertValidValues(
        weldProcedure.wp_tech_sht.trim(),
        weldProcedure.wp_revision.trim(),
        validConsumableInserts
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

  addConsumableInsertValidValues(
    weldtechsheet,
    weldrev,
    validConsumableInserts
  ) {
    const body = {
      weldtechsheet: weldtechsheet,
      weldrev: weldrev
    };
    const url = EBDT_BASE + "/rest/cpj/validci";

    // eb7hel3tabledata

    return axios
      .post(url, body, {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      .then(response => {
        // console.log("VALIDCI Data Response:"+ JSON.stringify(response))
        console.log(response.data.eb7hel3tabledata);

        if (response.data.eb7hel3tabledata) {
          response.data.eb7hel3tabledata.map((eb7hWeldRecord, index) =>
            // console.log("Insert Type:" + eb7hWeldRecord.inserttype),
            validConsumableInserts.push(
              eb7hWeldRecord.inserttype ? eb7hWeldRecord.inserttype.trim() : ""
            )
          );
        }
      })
      .catch(e => {
        console.log(e);
      });
  }

  validateConsumableInsertAndExecute(weldProcedures, userEnteredFillerTypes) {
    const validConsumableInserts = []; //Given a tech sheet and rev we will call the DXC service and build a list of valid cons insert types.

    if (weldProcedures) {
      console.log(
        "Number of Weld Procedures to check: " + weldProcedures.length
      );
      this.getAllWeldProcInsertTypes(weldProcedures, validConsumableInserts)
        .then(() =>
          this.checkUserFillerEntriesAndExecute(
            validConsumableInserts,
            userEnteredFillerTypes
          )
        )
        .catch(e => {
          console.log(e);
        });
    } else {
      notify("Zero Weld Procedures selected to validate Material Type Inserts.  Signoff not allowed.", ERROR, 10000)
    }
  }

  checkUserFillerEntriesAndExecute(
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
      this.executeSignValidated();
    } else {
      notify(
        `Invalid Consumable Insert Type: ${listOfInvalidEntries}  ---------------  Valid Insert Types: ${validConsumableInserts}`,
        ERROR,
        20000
      );
    }
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }
}
