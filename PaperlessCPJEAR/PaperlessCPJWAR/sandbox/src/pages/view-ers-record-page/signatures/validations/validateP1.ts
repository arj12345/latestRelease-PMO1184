import {
    P1_FIT,
    P1_RT_KICK_CORRECTED,
    P1_TACK,
    P1_WELD_ENG_REQ_OQE,
    P1_WELDROOT,
    WELDINT_OR_FINAL
} from "../../../../constants/Strings";
import {ErsDetails, ErsInfo, RoutingTypeOqe, User} from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import { validatePreHeatInterpass } from "./TemperatureChecks";
import { selectedTechSheetQualifiedRefit, validateRefitWelderQuals, validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";
import { ErrorsAndWarnings } from "./validateP2";
import {micValidationRequired, validateMicsP1, validateMicsP2} from "./MicChecks";
import {checkForWeldEngOverride} from "../../../../utils/overrides";
import {Override} from "../../../../model/internal/Miscellaneous";
import {UserInfo} from "os";

export const validateP1Services = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper } = signValidationProps;

    let anyErrorsOrWarnings = { errors: false, warnings: false, superUserStop: false };

    let errorsPQS: ErrorsAndWarnings = { errors: false, warnings: false, superUserStop: false };
    let errorsWeldProcs: ErrorsAndWarnings = { errors: false, warnings: false, superUserStop: false };  //This can be a boolean but for now return string in case we need to debug the error messages
    let errorsRefitWeldProcs: ErrorsAndWarnings = { errors: false, warnings: false, superUserStop: false }; //This can be a boolean but for now return string in case we need to debug the error messages
    let errorsPreHeatInterpass: ErrorsAndWarnings = { errors: false, warnings: false, superUserStop: false }; //This can be a boolean but for now return string in case we need to debug the error messages
    let errorsAndWarningsMic: ErrorsAndWarnings = { errors: false, warnings: false, superUserStop: false };

    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {
        errorsPQS = await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm)
    }

    if (welderQualValidationRequired(requiredValidations)) {
        errorsWeldProcs = await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
    }

    if (micValidationRequired(requiredValidations)){
        errorsAndWarningsMic  = await validateMicsP1(dispatch, userInfo, ersDetails, setWarnings, setErrors, signatureNonStructuralForm, currentRouting, overrides, isSuper)
    }

    //Needed on REFIT where NEW_MATERIAL_MEMBER1 or NEW_MATERIAL_MEMBER answer equals NO
    if (selectedTechSheetQualifiedRefit(requiredValidations)) {
        errorsRefitWeldProcs = await validateRefitWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
    }

    if (currentRouting === P1_WELDROOT || currentRouting === P1_TACK || currentRouting === WELDINT_OR_FINAL) {
        errorsPreHeatInterpass = await validatePreHeatInterpass(dispatch, userInfo, ersInfo, setWarnings, signatureNonStructuralForm, true)
    }

    if (errorsPQS.errors || (errorsWeldProcs.errors) || (errorsRefitWeldProcs.errors) || (errorsPreHeatInterpass.errors) || (errorsAndWarningsMic.errors)) {
        anyErrorsOrWarnings.errors = true
    }
    if (errorsPQS.warnings || (errorsWeldProcs.warnings) || (errorsRefitWeldProcs.warnings) || (errorsPreHeatInterpass.warnings) || (errorsAndWarningsMic.warnings)) {
        anyErrorsOrWarnings.warnings = true
    }
    if (errorsPQS.superUserStop || (errorsWeldProcs.superUserStop) || (errorsRefitWeldProcs.superUserStop) || (errorsPreHeatInterpass.superUserStop) || (errorsAndWarningsMic.superUserStop)) {
        anyErrorsOrWarnings.superUserStop = true
    }

    return anyErrorsOrWarnings;
}

export const validateP1 = (ersDetails: ErsDetails, ersInfo: ErsInfo, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, overrides: Override[], userInfo: User) => {

    let anyErrors = false;

    if (currentRouting === P1_FIT) {
        anyErrors = fitErrors(ersDetails, signatureType, oqe, setErrors);
    }

    if (currentRouting === P1_TACK || currentRouting === P1_WELDROOT || currentRouting === WELDINT_OR_FINAL) {
        anyErrors = preHeat2andInterpass2Required(ersInfo, signatureType, oqe, setErrors);
    }

    if(currentRouting === P1_RT_KICK_CORRECTED){
        anyErrors = weldEngineeringErrors(currentRouting, oqe, overrides, userInfo, setErrors)
    }

    return anyErrors;

}

export const weldEngineeringErrors = (currentRouting: string, oqe: RoutingTypeOqe, overrides: Override[], userInfo: User, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false

    if(oqe.oqe === P1_WELD_ENG_REQ_OQE){
        if(oqe.value === "YES"){
            //Engineering override required
            if(!checkForWeldEngOverride(userInfo.badge, currentRouting, overrides)){
                //No Welding Engineering authorization exists
                setErrors((prev) => ({ ...prev, [oqe.oqe]: 'A Welding Engineering authorization override is required' }));
                errors = true
                //setSuperuserStop(true); this error is a super user stop, seems to be being handle at the higher level, if validateP1 returns any errors super user stop gets set to true
            }
        }
    }

    return errors
}

export const fitErrors = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && oqe.oqe === 'DRAWING_REV') {
        if (ersDetails.rev.trim().toUpperCase() !== oqe.value.toUpperCase())
            errors = true;
        setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
    }

    return errors;
};

export const preHeat2andInterpass2Required = (ersInfo: ErsInfo, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;

    if (signatureType === 'Sign' && (oqe.oqe === 'PRE_HEAT_2' || oqe.oqe === "INTERPASS_2")) {
        const materialType1 = ersInfo?.ufMatlType1;
        const materialType2 = ersInfo?.ufMatlType2;

        if (materialType1.startsWith("HY") || materialType2.startsWith("HY")) {
            setErrors((prev) => ({ ...prev, "PRE_HEAT_2": "Pre-Heat 2 required when material is HY" }));
            setErrors((prev) => ({ ...prev, "INTERPASS_2": "Interpass 2 required when material is HY" }));
            errors = true;
        }
    }

    return errors;
};
