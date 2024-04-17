import {P2_TACK, P2_WELDROOT, P2_FIT, P2_PRETACK, WELDINT_OR_FINAL} from "../../../../constants/Strings";
import { ErsDetails, ErsInfo, RoutingTypeOqe, SignatureWithOQESAndFiller, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { DispatchType } from "../../../../redux/store";
import {ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import { validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";
import {micValidationRequired, validateMicsP2} from "./MicChecks";
import {validatePreHeatInterpass} from "./TemperatureChecks";

export interface ErrorsAndWarnings {
  errors: boolean,
  warnings: boolean,
    superUserStop: boolean
}

export const validateP2Services = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper } = signValidationProps;

    const anyErrorsOrWarnings: ErrorsAndWarnings = {errors:false, warnings: false, superUserStop: false}

    let errorsAndWarningsPQS: ErrorsAndWarnings = {errors:false, warnings: false, superUserStop: false}
    let errorsAndWarningsWeldProcs: ErrorsAndWarnings = {errors:false, warnings: false, superUserStop: false}
    let errorsAndWarningsMic: ErrorsAndWarnings = {errors:false, warnings: false, superUserStop: false}
    let errorsPreHeatInterpass: ErrorsAndWarnings = {errors:false, warnings: false, superUserStop: false}

    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {
        errorsAndWarningsPQS = await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm)
    }

    if (welderQualValidationRequired(requiredValidations)) {
        errorsAndWarningsWeldProcs= await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
    }

    if (micValidationRequired(requiredValidations)){
        errorsAndWarningsMic  = await validateMicsP2(dispatch, userInfo, ersDetails, setWarnings, signatureNonStructuralForm)
    }

    if (currentRouting === P2_WELDROOT || currentRouting === P2_TACK || currentRouting === WELDINT_OR_FINAL) {
        errorsPreHeatInterpass = await validatePreHeatInterpass(dispatch, userInfo, ersInfo, setWarnings, signatureNonStructuralForm, true)
    }

    if (errorsAndWarningsMic.errors || (errorsAndWarningsWeldProcs.errors) || (errorsAndWarningsPQS.errors) || (errorsPreHeatInterpass.errors)) {
        anyErrorsOrWarnings.errors = true
    }
    if (errorsAndWarningsMic.warnings || (errorsAndWarningsWeldProcs.warnings) || (errorsAndWarningsPQS.warnings) || (errorsPreHeatInterpass.warnings)) {
        anyErrorsOrWarnings.warnings = true
    }
    if (errorsAndWarningsMic.superUserStop || (errorsAndWarningsWeldProcs.superUserStop) || (errorsAndWarningsPQS.superUserStop) || (errorsPreHeatInterpass.superUserStop)) {
        anyErrorsOrWarnings.superUserStop = true
    }

    return anyErrorsOrWarnings;
}

export const validateP2 = (ersDetails: ErsDetails, ersInfo: ErsInfo, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string,
    oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
    requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[],
    userInfo: User) => {

    let anyErrors = false;

    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors) && (anyErrors = true)
    }
    if (currentRouting === P2_PRETACK) {
        plugSerialNumberCheck(ersDetails, signatures, signatureType, oqe, setErrors) && (anyErrors = true)
    }

    return anyErrors;

}

const plugSerialNumberCheck = (ersDetails: ErsDetails, signatures: SignatureWithOQESAndFiller[], signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && (oqe.oqe === "PLUG_REMOVED" || oqe.oqe === 'PLUG_SERIAL_NUMBER')) {

        //Check on FIT signatures for this sequence for Plug Serial Number entered by FIT signer, note that it can be No and blank
        const fitSign = signatures.find((s) => s.signature.routingType === P2_FIT && s.signature.signType === "S" && s.signature.kicked === null)

        //There should only be one valid fit Sign signature
        const fitPlugSerialOQE = fitSign?.oqesCollection.find((o) => o.name === "PLUG_SERIAL_NUMBER")
        const fitPlugSerialValue = fitPlugSerialOQE?.value?.trim()

        //First we need to make sure that a plug serial was entered in FIT since it is optional and can be empty. Also need to check if user entered in a plug serial on this routing
        if (fitPlugSerialValue) {
            if(oqe?.value === "NO"){  //User did not input a plug value but there was one found on FIT sign
                errors = true;
                setErrors((prev) => ({ ...prev, ["PLUG_SERIAL_NUMBER"]: 'A Plug was used on FIT' }));
            }
            else if ((oqe.oqe !== "PLUG_REMOVED") && fitPlugSerialValue.toUpperCase() !== oqe.value.toUpperCase()) { //Since this is conditional YES/NO on parent we only want to error on the child
                errors = true;
                setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Entered value not match FIT Plug Serial' }));
            }
        }
    }

    return errors;
};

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

