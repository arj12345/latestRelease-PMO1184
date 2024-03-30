
//Turn on/off by setting below values in validation fields rules of Authorization table.
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//Make sure that the below constants values match with the routing validation rules and CPJ signs will run through respective checks.

//e.g. 
//{
//    "validations": ["CORNERSTONE",  "PQS"]
//   }

import axios from "axios";
import { VALIDATE_CPJ_PQS } from "../../../../constants/Urls";
import { RoutingTypeOqe, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { ErrorType } from "../SignRoutingStepDrawer";

export const PQS_REQUIRED = 'PQS';

export const pqsValidationRequired = (requiredValidations: RequiredValidations[]) => {

  let pqsValidationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        if (vdl === PQS_REQUIRED) {
          pqsValidationRequired = true
        }
      })
    }
  })

  return pqsValidationRequired;
};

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

export const validateAllPQSQualifications = (userInfo: User, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, pqsOQEsToValidate: any, signatureNonStructuralForm: RoutingTypeOqe[]) => {

  const validateAllPQSQualifications = pqsOQEsToValidate.map((oqeToValidate: string) =>
    validatePQSQualification(userInfo, signatureNonStructuralForm, setErrors, oqeToValidate)
  )

  //Promise.all takes an array of promises as input, and then returns a single Promise as output.
  //Promise.all will only go to the .then if all promises in the array of promises are resolved and none are rejected
  return Promise.all(validateAllPQSQualifications)
    .then((anyPQSErrors) => {
      return Promise.resolve(anyPQSErrors[0])
    })
    .catch(e => {
      return Promise.reject(true);
    });
}



export const validatePQSQualification = async (userInfo: User, signatureNonStructuralForm: RoutingTypeOqe[], setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, oqeToValidate: string) => {

  let pqsError = false

  const dynamicPQSoqes = signatureNonStructuralForm.filter((oqe) => oqe.oqe === oqeToValidate)

  //dynamicPQSoqe should be e.g. NDT_PROCEDURE for all P1 cases
  const r = await axios.post(VALIDATE_CPJ_PQS, getPQSValidationPayload(dynamicPQSoqes[0], userInfo))

  if (r.data.status.status === "Failed") {  //The service can pass with 200 but return Failed status with null data.  e.g. 5X or NA does not require pqs validation and will return null for isqualifiedoutput
    return Promise.resolve(pqsError);
  }

  const isQualList = r.data.isqualifiedoutput.isqualifiedlist
  isQualList.forEach((quals: any) => {
    console.log(`${userInfo.badge} PQS Quals: ${JSON.stringify(quals)}`);

    let message = `Badge ${userInfo.badge} is not qualified for this  NDT Procedure`

    if (quals.isqualified) {
      message = `Badge ${userInfo.badge} is qualified for this NDT Procedure`
    }
    else {
      pqsError = true
      setErrors((prev) => ({ ...prev, [dynamicPQSoqes[0].oqe]: message }));
    }
  })

  return Promise.resolve(pqsError);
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