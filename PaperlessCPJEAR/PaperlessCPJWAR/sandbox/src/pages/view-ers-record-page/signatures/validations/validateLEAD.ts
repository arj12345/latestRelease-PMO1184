import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";

export const validateLeadServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations } = signValidationProps;

    let anyErrors : boolean = false;

    //TODO: Add all Lead Type Service related validations here, return false for now


    return anyErrors;
}

export const validateLEAD = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {

    let anyErrors = false;

    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors)&&(anyErrors = true)

    }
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


