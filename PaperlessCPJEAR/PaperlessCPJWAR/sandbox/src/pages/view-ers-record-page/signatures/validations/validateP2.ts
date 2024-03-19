import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";


export const validateP2 = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {

    let anyErrors = false;

    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors)&&(anyErrors = true)
        weiCheck(ersDetails, signatureType, oqe, setErrors)&&(anyErrors = true)

    }
debugger
    return anyErrors;

}

const fitDrawingRevCheck = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && oqe.oqe === 'DRAWING_REV') {
        if (ersDetails.rev.trim().toUpperCase() !== oqe.value.toUpperCase()) {
            errors = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
        }
    }

    return errors;
};

const weiCheck = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && oqe.oqe === 'WEI_NUMBER') {
        if (ersDetails?.rev?.trim().toUpperCase() !== oqe?.value?.toUpperCase()) {
            errors = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'WII must match' }));
        }
    }

    return errors;
};


// const micService = (
//     micNumber,
//     materialType,
//     joint,
//     currentRouting,
//     userInfo,
//     oqeCollections
//   ) => {
//     const axios = require("axios");

// debugger

//     const url = EBDT_BASE + "/rest/cpj/md/" + micNumber;

//     return axios
//       .get(url, CREDS_ERS)
//       .then(res => {
//         if (res.data.status.status === "Success") {
//           //check material type matches and that mic # exists
//           //if fit also executeSign and close sign drawer, if any other routing proceed to weld qual check
//           const materialDesign = res.data.materialnamedata.materialdesign;
//           //console.log("GOT MAT DESIGN FROM RESPONSE " + materialDesign);
//           const specification = res.data.materialnamedata.specification;
//           //console.log("GOT SPECIFICATION FROM RESPONSE " + specification);
//           const remarks = res.data.materialnamedata.remarks;

//           if (
//             materialType &&
//             currentRouting === P2_WELDINT_OR_FINAL &&
//             (specification.includes(materialType.trim()) ||
//               materialDesign.includes(materialType.trim()) ||
//               remarks.includes(materialType.trim()))
//           ) {
//             verifyWeldQuals(userInfo, oqeCollections, joint);
//           }
//           else if (
//             materialType &&
//             currentRouting === "FIT" &&
//             (materialType.trim() === specification ||
//               materialType.trim() === materialDesign ||
//               materialType.trim() === remarks)) {
//             joint.executeSign();
//           }
//           else {
//             // ADD WARNING MESSAGE THAT MATERIAL DOES NOT MATCH
//             warningMessages.current.push(
//               "The material " +
//               materialType +
//               " for the MIC Number: " +
//               micNumber +
//               " does not match the material in MQS"
//             );
//             if (currentRouting === "FIT") {
//               joint.executeSign();
//             } else if (currentRouting === P2_WELDINT_OR_FINAL) {
//               verifyWeldQuals(userInfo, oqeCollections, joint);
//             }
//           }
//         } else if (res.data.status.status === "Failed") {
//           // ADD WARNING MESSAGE THAT MIC NUMBER DOES NOT EXIST
//           warningMessages.current.push(
//             "The MIC Number: " + micNumber + " does not exist in MQS"
//           );
//           if (currentRouting === "FIT") {
//             joint.executeSign();
//           } else if (currentRouting === P2_WELDINT_OR_FINAL) {
//             verifyWeldQuals(userInfo, oqeCollections, joint);
//           }
//         }
//       })
//       .catch(e => {
//         // NOTIFY THAT AN ERROR OCCURRED
//         notify(
//           "An error occured while attempting to verify the MIC number: " +
//           micNumber +
//           " in MQS",
//           ERROR
//         );
//         setDisableButton(false)
//         console.log(e);
//       });
//   };
