import { P1_FIT, P1_TACK, P1_WELDROOT, WELDINT_OR_FINAL } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import { validatePreHeatInterpass } from "./TemperatureChecks";
import { selectedTechSheetQualifiedRefit, validateRefitWelderQuals, validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";
import {ErrorsAndWarnings} from "./validateP2";

export const validateP1Services = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations } = signValidationProps;

    let anyErrorsOrWarnings =  {errors: false, warnings: false, superUserStop: false};

    let errorsPQS: ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false};
    let errorsWeldProcs: ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false};  //This can be a boolean but for now return string in case we need to debug the error messages
    let errorsRefitWeldProcs: ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false}; //This can be a boolean but for now return string in case we need to debug the error messages
    let errorsPreHeatInterpass: ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false}; //This can be a boolean but for now return string in case we need to debug the error messages

    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {
        errorsPQS = await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm)
    }

    if (welderQualValidationRequired(requiredValidations)) {
        errorsWeldProcs = await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
    }

    //Needed on REFIT where NEW_MATERIAL_MEMBER1 or NEW_MATERIAL_MEMBER answer equals NO
    if (selectedTechSheetQualifiedRefit(requiredValidations)) {
        errorsRefitWeldProcs = await validateRefitWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
    }

    if (currentRouting === P1_WELDROOT || currentRouting === P1_TACK || currentRouting === WELDINT_OR_FINAL) {
        errorsPreHeatInterpass = await validatePreHeatInterpass(dispatch, userInfo, ersInfo, setWarnings, signatureNonStructuralForm, true)
    }
    
    if (errorsPQS.errors || (errorsWeldProcs.errors) || (errorsRefitWeldProcs.errors) || (errorsPreHeatInterpass.errors)) {
        anyErrorsOrWarnings.errors = true
    }
    if (errorsPQS.warnings || (errorsWeldProcs.warnings) || (errorsRefitWeldProcs.warnings) || (errorsPreHeatInterpass.warnings)) {
        anyErrorsOrWarnings.warnings = true
    }
    if (errorsPQS.superUserStop || (errorsWeldProcs.superUserStop) || (errorsRefitWeldProcs.superUserStop) || (errorsPreHeatInterpass.superUserStop)) {
        anyErrorsOrWarnings.superUserStop = true
    }

    return anyErrorsOrWarnings;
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
