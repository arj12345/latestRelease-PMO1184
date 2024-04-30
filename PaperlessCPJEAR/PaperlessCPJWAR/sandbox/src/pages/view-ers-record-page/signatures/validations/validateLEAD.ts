import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe } from "../../../../model";
import {ErrorsAndWarnings, ErrorType} from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";

export const validateLeadServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings } = signValidationProps;

    //TODO: Add all Lead Type Service related validations here

}

export const validateLEAD = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings) => {

}



