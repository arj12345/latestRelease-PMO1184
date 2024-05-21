import {P2_TACK, P2_WELDROOT, P2_FIT, P2_PRETACK, WELDINT_OR_FINAL} from "../../../../constants/Strings";
import { ErsDetails, ErsInfo, RoutingTypeOqe, SignatureWithOQESAndFiller, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { DispatchType } from "../../../../redux/store";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import { validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";
import {micValidationRequired, validateMicsP2} from "./MicChecks";
import {validatePreHeatInterpass} from "./TemperatureChecks";
import {isGoodSign} from "../utils";

export const validateP2Services = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings} = signValidationProps;


    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {
        await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm, errorsAndWarnings)
    }

    if (welderQualValidationRequired(requiredValidations)) {
        await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true, errorsAndWarnings)
    }

    if (micValidationRequired(requiredValidations)){
        await validateMicsP2(dispatch, userInfo, ersDetails, setWarnings, signatureNonStructuralForm, errorsAndWarnings)
    }

    if (currentRouting === P2_WELDROOT || currentRouting === P2_TACK || currentRouting === WELDINT_OR_FINAL) {
        await validatePreHeatInterpass(dispatch, userInfo, ersInfo, setWarnings, signatureNonStructuralForm, true, errorsAndWarnings)
    }

}

export const validateP2 = (ersDetails: ErsDetails, ersInfo: ErsInfo, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string,
    oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean,
    requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[], errorsAndWarnings: ErrorsAndWarnings,
    userInfo: User) => {

    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors, setWarnings, isSuper, errorsAndWarnings)
    }
    if (currentRouting === P2_PRETACK) {
        plugSerialNumberCheck(ersDetails, signatures, signatureType, oqe, setErrors, setWarnings, isSuper, errorsAndWarnings)
    }

}

const plugSerialNumberCheck = (ersDetails: ErsDetails, signatures: SignatureWithOQESAndFiller[], signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings) => {

    if (signatureType === 'Sign' && (oqe.oqe === "PLUG_REMOVED" || oqe.oqe === 'PLUG_SERIAL_NUMBER')) {

        //Check on FIT signatures for this sequence for Plug Serial Number entered by FIT signer, note that it can be No and blank
        const fitSign = signatures.find((s) => s.signature.routingType === P2_FIT && isGoodSign(s.signature))

        //There should only be one valid fit Sign signature
        const fitPlugSerialOQE = fitSign?.oqesCollection.find((o) => o.name === "PLUG_SERIAL_NUMBER")
        const fitPlugSerialValue = fitPlugSerialOQE?.value?.trim()

        //First we need to make sure that a plug serial was entered in FIT since it is optional and can be empty. Also need to check if user entered in a plug serial on this routing
        if (fitPlugSerialValue) {
            if(oqe?.value === "NO"){  //User did not input a plug value but there was one found on FIT sign
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["PLUG_SERIAL_NUMBER"]: 'A Plug was used on Fit. Normally a Plug Serial Number would be required in this scenario.' }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["PLUG_SERIAL_NUMBER"]: 'A Plug was used on Fit' }));
                }

            }
            else if ((oqe.oqe !== "PLUG_REMOVED") && fitPlugSerialValue.toUpperCase() !== oqe.value.toUpperCase()) { //Since this is conditional YES/NO on parent we only want to error on the child
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, [oqe.oqe]: `Entered value for ${oqe.oqeDisplayname} does not match Fit Plug Serial` }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Entered value does not match Fit Plug Serial' }));
                }

            }
        }
    }
};

const fitDrawingRevCheck = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings) => {

    if (signatureType === 'Sign' && oqe.oqe === 'DRAWING_REV') {
        if (ersDetails.rev.trim().toUpperCase() !== oqe.value.toUpperCase()) {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
            }

        }
    }
};

