import { P1_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { DispatchType } from "../../../../redux/store";
import { ErrorType } from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { selectedTechSheetQualifiedRefit, validateRefitWelderQuals, validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";

export const validateP1Services = async (dispatch: DispatchType, ersDetails: ErsDetails, currentRouting: string, signatureType: string,
    setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[], userInfo: User) => {

    let anyErrors = false;

    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {

        const errorsPQS = await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm)
        if (errorsPQS) {
            anyErrors = true;
        }
    }

    if (welderQualValidationRequired(requiredValidations)) {
        const errorsWeldProcs = await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
        if (errorsWeldProcs) {
            anyErrors = true;
        }
    }

    //Needed on REFIT where NEW_MATERIAL_MEMBER1 or NEW_MATERIAL_MEMBER answer equals NO
    if (selectedTechSheetQualifiedRefit(requiredValidations)) {  
        const errorsRefitWeldProcs = await validateRefitWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
        if (errorsRefitWeldProcs?.length > 0) {
            anyErrors = true;
        }
    }

    return anyErrors;
}

export const validateP1 = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {

    let anyErrors = false;

    if (currentRouting === P1_FIT) {
        anyErrors = fitErrors(ersDetails, currentRouting, signatureType, oqe, setErrors);
    }

    return anyErrors;

}

export const fitErrors = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (currentRouting === 'FIT') {
        if (signatureType === 'Sign' && oqe.oqe === 'DRAWING_REV') {
            if (ersDetails.rev.trim().toUpperCase() !== oqe.value.toUpperCase())
                //   superUserStop = true;
                errors = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
        }
    }

    return errors;
};
