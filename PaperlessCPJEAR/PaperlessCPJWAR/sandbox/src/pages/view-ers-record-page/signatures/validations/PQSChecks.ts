
//Turn on/off by setting below values in validation fields rules of Authorization table.
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//Make sure that the below constants values match with the routing validation rules and CPJ signs will run through respective checks.

//e.g. 
//{
//    "validations": ["CORNERSTONE",  "PQS"]
//   }

import axios from "axios";
import { VALIDATE_CPJ_PQS } from "../../../../constants/Urls";
import {RoutingTypeOqe, SignatureWithOQESAndFiller, User} from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { validateCpjPqs } from "../../../../redux/actions";
import { DispatchType } from "../../../../redux/store";
import {ValidateCpjPqsParameters} from "../../../../model/ers/Ers";
import {BURN_JS_RTI_B4, CAULK_JS_RTI_C4, PIP_TRADE_RTI_P1, ROASSIGN} from "../../../../constants/Strings";
import {isGoodSign} from "../utils";

export const PQS_REQUIRED = 'PQS';

export const pqsRoutingValidationRequired = (requiredValidations: RequiredValidations[]) => {

  let pqsValidationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations
      const pqsQualList = JSON.parse(rv.validationChecks).pqsQualList

      //If we don't have a pqsQualList then we cannot proceed with PQS validation since it is designed to be configurable.  VTP and SSP311 were hardcoded
      //previously for validation on P2 FINA NDT signing.  Now with DB configurability this value needs to come from the pqsQualList.
      pqsQualList && validationsList && validationsList.map((vdl: string) => {
        if (vdl === PQS_REQUIRED) {
          pqsValidationRequired = true
        }
      })
    }
  })

  return pqsValidationRequired;
};

const getQualIDList = (requiredValidations: RequiredValidations[]) => {

  const qualArrayList: any[] = []

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {


    const pqsQualList = JSON.parse(rv.validationChecks).pqsQualList

    pqsQualList && pqsQualList.map((pqsQual: any) => {
      qualArrayList.push(
        {
          qualid: pqsQual.qualid,
          attribute: pqsQual.attribute //P = Process and D = Procedure
        }
      )
    })

  })
  return qualArrayList;
}

const getRealProcessNames = (requiredValidations: RequiredValidations[], notQualifiedList: any[]) => {

  const realProcessNames: any[] = []

  notQualifiedList && notQualifiedList.map((notQualified: RequiredValidations) => {
    requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

      const pqsQualList = JSON.parse(rv.validationChecks).pqsQualList

      pqsQualList && pqsQualList.map((pqsQual: any) => {
        if (notQualified === pqsQual.qualid) {
          realProcessNames.push(pqsQual.procName)
        }
      })

    })
  })
  return realProcessNames.join();
}

export const getPQSErrors = async (userBadge: string, requiredValidations: RequiredValidations[], dispatch: DispatchType) => {

  let errorMessage;

  const payloadPQS = {
    badge: userBadge,
    leadtrade: "000",
    qualidlist: getQualIDList(requiredValidations)
  };

  try{
    // passing in false flag for position to dispatch so that we can differentiate in selector
    const response = await dispatch(validateCpjPqs({ forceRefresh: true, cancelTokenSource: null }, payloadPQS, false));
    const notQualifiedList: any[] = []
    const qualificationsList = response.isqualifiedoutput.isqualifiedlist;

    qualificationsList && qualificationsList.map((quals: any) => {
      if (!quals.isqualified) {
        notQualifiedList.push(quals.qualid)
      }
    })

    if (notQualifiedList?.length > 0) {

      errorMessage = "It appears that you don't have the proper qualifications in the Personnel Qualification System (PQS) for the following Procedure(s): " + getRealProcessNames(requiredValidations, notQualifiedList) + ".   You won't be able to sign this record."
      // errorMessage = "You are not qualified for the following procedure(s):  " + notQualifiedList.join() + "   You won't be able to sign this record."
    }
  }
  catch(error: any){
    const errorResponse = error?.response?.data?.responseMsg || error?.message
    if (errorResponse === "null: BADGE ID NOT ON DATABASE.") {
      errorMessage = "null: BADGE ID NOT ON DATABASE."
    }
    else{
      errorMessage = "Service Failure"
    }
  }

  return errorMessage
}

export const pqsDynamicOQEValidationRequired = (requiredValidations: RequiredValidations[]) => {

  let list;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations
      const pqsDynamicOqesList = JSON.parse(rv.validationChecks).pqsDynamicOqes
      validationsList && validationsList.map((vdl: string) => {
        if (vdl === PQS_REQUIRED) {
          list = pqsDynamicOqesList
        }
      })
    }
  })

  return list
};

export const getPQSValidationPayload = (targetOQE: RoutingTypeOqe, userInfo: User) => {
  //PQS and OQE dynamic match found.  Get qualid from oqe additional reqs
  const additReqs = JSON.parse(targetOQE.additionalRequirements);

  let payloadPQS;

  const listItemsAdditionalData = additReqs.listItemsAdditionalData;

  listItemsAdditionalData && listItemsAdditionalData.forEach((item: any) => {
    if (item.name === targetOQE.value && item.pqsValidation) {
      payloadPQS = {
        badge: userInfo.badge,
        leadtrade: "000",
        qualidlist: [
          {
            // qualid: "VTP",
            qualid: item.qualid,
            attribute: "D" //P = Process and D = Procedure
          }
        ]
      };

    }
  })

  return payloadPQS;
}

export const validateAllPQSQualifications = (userInfo: User, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, pqsOQEsToValidate: any, signatureNonStructuralForm: RoutingTypeOqe[], setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper:boolean, errorsAndWarnings: ErrorsAndWarnings) => {

  const validateAllPQSQualifications = pqsOQEsToValidate.map((oqeToValidate: string) =>
    validatePQSQualification(userInfo, signatureNonStructuralForm, setErrors, oqeToValidate, setWarnings, isSuper, errorsAndWarnings)
  )

  //Promise.all takes an array of promises as input, and then returns a single Promise as output.
  //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
  return Promise.all(validateAllPQSQualifications)
    .then(() => {
      return Promise.resolve()
    })
    .catch(e => {
      errorsAndWarnings.errors = true
      return Promise.reject();
    });
}



export const validatePQSQualification = async (userInfo: User, signatureNonStructuralForm: RoutingTypeOqe[], setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, oqeToValidate: string, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper:boolean, errorsAndWarnings: ErrorsAndWarnings) => {

  let pqsError = false

  const dynamicPQSoqes = signatureNonStructuralForm.filter((oqe) => oqe.oqe === oqeToValidate)

  //dynamicPQSoqe should be e.g. NDT_PROCEDURE for all P1 cases
  const r = await axios.post(VALIDATE_CPJ_PQS, getPQSValidationPayload(dynamicPQSoqes[0], userInfo))

  if (r.data.status.status === "Failed") {  //The service can pass with 200 but return Failed status with null data.  e.g. 5X or NA does not require pqs validation and will return null for isqualifiedoutput
    if(isSuper){
      setWarnings((prev) => ({ ...prev, [dynamicPQSoqes[0].oqe]: "Error retrieving PQS qualification data." }));
      errorsAndWarnings.warnings = true
    }
    else{
      errorsAndWarnings.errors = true
      setErrors((prev) => ({ ...prev, [dynamicPQSoqes[0].oqe]: "Error retrieving PQS qualification data." }));
    }

    return Promise.resolve();
  }

  const isQualList = r.data.isqualifiedoutput.isqualifiedlist
  isQualList.forEach((quals: any) => {
    console.log(`${userInfo.badge} PQS Quals: ${JSON.stringify(quals)}`);

    // let message = `Badge ${userInfo.badge} is not qualified for this  NDT Procedure`
    let message = `You're not qualified for this NDT Procedure`

    if (quals.isqualified) {
      message = `Badge ${userInfo.badge} is qualified for this NDT Procedure`
    }
    else {
      pqsError = true

      if(isSuper){
        setWarnings((prev) => ({ ...prev, [dynamicPQSoqes[0].oqe]: `You're not qualified for the NDT Procedure: ${dynamicPQSoqes[0].value}` }));
        errorsAndWarnings.warnings = true
      }
      else{
        errorsAndWarnings.errors = true
        setErrors((prev) => ({ ...prev, [dynamicPQSoqes[0].oqe]: message }));
      }

    }
  })

  return Promise.resolve();
}

export async function validatePQSQualsByProcedureAndPositionLead (dispatch: DispatchType, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, signatureNonStructuralForm: RoutingTypeOqe[], errorsAndWarnings: ErrorsAndWarnings, isSuper: boolean, signatures: SignatureWithOQESAndFiller[], routingType: string, userBadge: string) {

  let leadTechSheet = ""
  let leadPosition = ""

  if(routingType === ROASSIGN){
    leadTechSheet = signatureNonStructuralForm.find(oqe => oqe.oqe === "PROCEDURE")?.value || ""
    leadPosition = signatureNonStructuralForm.find(oqe => oqe.oqe === "POSITION")?.value || ""
  }
  else{
    const roAssignSig = signatures.find((sig) => sig.signature.routingType === ROASSIGN && isGoodSign(sig.signature))
    leadTechSheet = roAssignSig?.oqesCollection.find(oqe => oqe.name === "PROCEDURE")?.value || ""
    leadPosition = roAssignSig?.oqesCollection.find(oqe => oqe.name === "POSITION")?.value || ""
  }

  //if(routingType === ROASSIGN || (routingType === PIP_TRADE_RTI_P1 || routingType === CAULK_JS_RTI_C4 || routingType === BURN_JS_RTI_B4 && isSuper))
  let oqe: RoutingTypeOqe
  for(oqe of signatureNonStructuralForm){
    if(oqe.oqe.startsWith("BADGE_NUMBER") && oqe.value){
      const badge = oqe.value

      await pqsServiceCall(dispatch, leadTechSheet, leadPosition, badge, setErrors, setWarnings, errorsAndWarnings, oqe.oqe, isSuper)

    }
    // if super and the badge signing for oqe is shown, use that value, else it means your badge was in the list of badges and we need to check on it instaed
    if(isSuper && oqe.oqe === "BADGE_SIGNING_FOR"){
      let badge = oqe.value ? oqe.value : userBadge

      await pqsServiceCall(dispatch, leadTechSheet, leadPosition, badge, setErrors, setWarnings, errorsAndWarnings, oqe.oqe, isSuper)
    }

  }
}

async function pqsServiceCall (dispatch: DispatchType, leadTechSheet: string, leadPosition: string, badge: string, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, errorsAndWarnings: ErrorsAndWarnings, key: string, isSuper: boolean) {

  const techSheetArray = leadTechSheet.split(" ");

  const formattedTechSheet = techSheetArray[0];
  const formattedPosition = leadPosition.charAt(0);//formatPosition(leadPosition)

  const payload: ValidateCpjPqsParameters = {
    badge: badge,
    leadtrade: "000",
    qualidlist: [
      {
        qualid: formattedTechSheet,
        attribute: "D", //P = Process and D = Procedure
        position: formattedPosition
      }
    ]
  }

  try{
    const response = await dispatch(validateCpjPqs({forceRefresh: true, cancelTokenSource: null}, payload, true))
    if(response?.isqualifiedoutput?.isqualifiedlist[0]?.isqualified == false){
      if(isSuper){
        errorsAndWarnings.warnings = true
        setWarnings((prev) => ({...prev, [key]: "Badge " + badge + " is not qualified for procedure " + formattedTechSheet + " with position " + formattedPosition + " in PQS."}))
      }
      else{
        errorsAndWarnings.errors = true
        setErrors((prev) => ({...prev, [key]: "Not qualified for procedure " + formattedTechSheet + " with position " + formattedPosition + " in PQS."}))
      }
    }
  }
  catch (error: any){
    const errorResponse = error?.response?.data?.responseMsg || error?.message
    if(errorResponse === "null: BADGE ID NOT ON DATABASE."){
      if(isSuper){
        errorsAndWarnings.warnings = true
        setWarnings((prev) => ({...prev, [key]: "Badge " + badge + " does not exist in PQS."}))
      }
      else{
        errorsAndWarnings.errors = true
        setErrors((prev) => ({...prev, [key]: "Does not exist in PQS."}))
      }
    }
    else{
      if(isSuper){
        errorsAndWarnings.warnings = true
        setWarnings((prev) => ({...prev, [key]: "There was an error validating against badge " + badge + " in PQS."}))
      }
      else{
        errorsAndWarnings.errors = true
        setErrors((prev) => ({...prev, [key]: "There was an error validating against this badge in PQS."}))
      }

    }
  }
}

//If NDT Type matches value in sign form and pqsValidation is true then call validwa service using qualid
// {
//     "commentReqs": {
//         "type": "ENTRY"
//     },
//     "conditions": [
//         {
//             "type": "FILTER",
//             "condition": "All_NDTProcedure_HasNDTType",
//             "filter": "All_NDTProcedure_FilterByNDTType"
//         }
//     ],
//     "listItemsAdditionalData": [
//         {
//             "name":"SSP 03.25-01",
//             "ndtType":"MT",
//             "pqsValidation":true,
//             "qualid":"MT-Y"
//         },
//         {
//             "name":"MDD-02763",
//             "ndtType":"PT",
//             "pqsValidation":true,
//             "qualid":"PTNN"
//         },
//         {
//             "name":"MDD-02281",
//             "ndtType":"5X",
//             "pqsValidation":false
//         }
//     ],
//     "parentOQE": "NDT_TYPE"
// ,
//     "defaultValue": ""
// }