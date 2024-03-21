import axios from "axios";
import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";


export const validateP2 = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {

    let anyErrors = false;

    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors)&&(anyErrors = true)
        // weiCheck(ersDetails, signatureType, oqe, setErrors)&&(anyErrors = true)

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
