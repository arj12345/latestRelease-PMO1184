import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import {ErrorsAndWarnings} from "./validateP2";


export const validatePolyServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper } = signValidationProps;

    let anyErrors : ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false};
    //TODO: Add all Poly Service related validations here, return false for now


    return anyErrors;
}

export const validatePOLY = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {

    let anyErrors : ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false};

    return anyErrors;

}



