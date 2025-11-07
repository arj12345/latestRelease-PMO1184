
//Turn on/off by setting below values in validation fields rules of Authorization table.
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//Make sure that the below constants values match with the routing validation rules and CPJ signs will run through respective checks.

//e.g. 
//{
//    "validations": ["CORNERSTONE",  "PQS"]
//   }

import {Override, RequiredValidations} from "../../../../model/internal/Miscellaneous";
import { getCornerStoneExpired } from "../../../../redux/actions";
import { CornerStoneProps } from "./CornerstoneProps";
import {checkForCornerstoneOverride} from "../../../../utils/overrides";

export const CORNERSTONE_REQUIRED = 'CORNERSTONE';

export const cornerStoneValidationRequired = (requiredValidations: RequiredValidations[], userBadge: string, currentRouting: string, overrides: Override[]) => {

  let cornerStoneValidationRequired = false;

  if (!checkForCornerstoneOverride(userBadge, currentRouting, overrides)) {

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        if (vdl === CORNERSTONE_REQUIRED) {
          cornerStoneValidationRequired = true
        }
      })
    }
  })
}

  return cornerStoneValidationRequired;
};



// export const checkForExpiredCornerStone = async (props: CornerStoneProps) => {

//   const { userBadge, isSuperUser, dispatch,  } = props;
  

//   let warningMessage;
//   try {
//     const outOfDateCourses = await dispatch(getCornerStoneExpired({ cancelTokenSource: null }, userBadge));

//     if (outOfDateCourses?.length > 0) {
//       if (isSuperUser) {
//         warningMessage = "It appears that some of your training needs attention. You, as a super-user, may continue signing this record. {Learn More}"
//       } else {
//         warningMessage = "It appears that some of your training needs attention. You won't be able to sign this record until all of your training is up to date. {Learn More}"
//       }
//     }
//   } catch (error) {
//     warningMessage = "It appears that some of your training needs attention. You won't be able to sign this record until all of your training is up to date. {Learn More}"
//   }
  
//   // if (warningMessage) {

//   //   isSuperUser ? setExpiredTraining(false) : setExpiredTraining(true)


//   //   handleAddAlert({
//   //     key: "Cornerstone",
//   //     severity: "warning",
//   //     title: "Cornerstone Training Required!",
//   //     message: warningMessage
//   //   });
//   // }

//   return warningMessage
// }
