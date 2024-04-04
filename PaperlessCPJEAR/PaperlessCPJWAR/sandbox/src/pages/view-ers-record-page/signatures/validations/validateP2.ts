import { P2_FIT, P2_PRETACK } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe, SignatureWithOQESAndFiller, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { DispatchType } from "../../../../redux/store";
import {ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import {
    validateWelderQuals,
    welderQualValidationRequired
} from "./WeldProcedureChecks";
import {micValidationRequired, validateMicsP2} from "./MicChecks";

export interface ErrorsAndWarnings {
  errors: boolean,
  warnings: boolean
}

export const validateP2Services = async (dispatch: DispatchType, ersDetails: ErsDetails, currentRouting: string, signatureType: string,
    setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[], userInfo: User) => {

    const errorsAndWarnings: ErrorsAndWarnings = {errors:false, warnings: false}

    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {

        const errorsAndWarningsPQS: ErrorsAndWarnings = await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm)
        if (errorsAndWarningsPQS.errors) {
            errorsAndWarnings.errors = true
        }
        if (errorsAndWarningsPQS.warnings) {
            errorsAndWarnings.warnings = true
        }
    }

    if (welderQualValidationRequired(requiredValidations)) {
        const errorsAndWarningsWeldProcs: ErrorsAndWarnings = await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true)
        if (errorsAndWarningsWeldProcs.errors) {
            errorsAndWarnings.errors = true
        }
        if (errorsAndWarningsWeldProcs.warnings) {
            errorsAndWarnings.warnings = true
        }
    }

    if (micValidationRequired(requiredValidations)){
        const errorsAndWarningsMic: ErrorsAndWarnings  = await validateMicsP2(dispatch, userInfo, ersDetails, setWarnings, signatureNonStructuralForm)
        if (errorsAndWarningsMic.errors) {
            errorsAndWarnings.errors = true
        }
        if (errorsAndWarningsMic.warnings) {
            errorsAndWarnings.warnings = true
        }
    }

    return errorsAndWarnings;
}

export const validateP2 = (ersDetails: ErsDetails, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string,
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
    if (signatureType === 'Sign' && oqe.oqe === 'PLUG_REMOVED') {

        //Check on FIT signatures for this sequence for Plug Serial Number entered by FIT signer, note that it can be No and blank
        const fitSigns = signatures.filter((s) => s.signature.routingType === P2_FIT && s.signature.signType === "S" && s.signature.kicked === null)

        //There should only be one valid fit Sign signature
        const fitPlugSerialOQE = fitSigns[0].oqesCollection.filter((o) => o.name === "PLUG_SERIAL_NUMBER")
        const fitPlugSerialValue = fitPlugSerialOQE[0].value

        //First we need to make sure that a plug serial was entered in FIT since it is optional and can be empty. Also need to check if user entered in a plug serial on this routing
        if (fitPlugSerialValue !== "" && !!oqe.value) {
            if (fitPlugSerialValue.toUpperCase() !== oqe.value.toUpperCase()) {
                errors = true;
                setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Plug Serial does not match FIT Plug Serial.' }));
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

