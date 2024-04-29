import {P2_FIT, POLY_PRE} from "../../../../constants/Strings";
import {ErsDetails, PolyInstallRequirements, RoutingTypeOqe} from "../../../../model";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";


export const validatePolyServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings } = signValidationProps;

    //TODO: Add all Poly Service related validations here

}

export const validatePOLY = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, bayDesignReqs: PolyInstallRequirements | null, errorsAndWarnings: ErrorsAndWarnings) => {

    if(currentRouting === POLY_PRE && (oqe.oqe === "AVAILABLE_POLY_DEPTH1" || oqe.oqe === "AVAILABLE_POLY_DEPTH2" || oqe.oqe === "AVAILABLE_POLY_DEPTH3")){
        const number = oqe.oqe.slice(-1)
        validatePolyDepth(oqe.oqe , oqe.value, number, bayDesignReqs, setErrors, setWarnings, isSuper, errorsAndWarnings)
    }


}

function validatePolyDepth (oqeName: string, depth: string, layerNumber: string, bayDesignReqs: PolyInstallRequirements | null ,  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings) {

    if (depth && bayDesignReqs?.polyInstallReq?.minNeutronShieldThickness1) {
        const depthnumber = convertStringToNumber(depth)
        if (depthnumber && depthnumber !== 0) {
            let designSpace = 0
            let minThickness = 0
            switch (convertStringToNumber(layerNumber)) {
                case 1:
                    designSpace = convertStringToNumber(bayDesignReqs.polyInstallReq.designSpace1) || 0
                    minThickness = convertStringToNumber(bayDesignReqs.polyInstallReq.minNeutronShieldThickness1) || 0
                    break
                case 2:
                    designSpace = convertStringToNumber(bayDesignReqs.polyInstallReq.designSpace2) || 0
                    minThickness = convertStringToNumber(bayDesignReqs.polyInstallReq.minNeutronShieldThickness2) || 0
                    break
                case 3:
                    designSpace = convertStringToNumber(bayDesignReqs.polyInstallReq.designSpace3) || 0
                    minThickness = convertStringToNumber(bayDesignReqs.polyInstallReq.minNeutronShieldThickness3) || 0
                    break
            }
            if (depthnumber < minThickness) {
                if(isSuper){
                    setWarnings((prev) => ({ ...prev, [oqeName]: `The entered depth for depth ${layerNumber} cannot be less than the minimum required thickness. The minimum required thickness is ${minThickness}` }));
                    errorsAndWarnings.warnings = true
                }
                else{
                    setErrors((prev) => ({ ...prev, [oqeName]: `The entered depth for depth ${layerNumber} cannot be less than the minimum required thickness. The minimum required thickness is ${minThickness}` }));
                    errorsAndWarnings.errors = true
                }
            }
            if (depthnumber > designSpace) {
                if(isSuper){
                    setWarnings((prev) => ({ ...prev, [oqeName]: `The entered depth for depth ${layerNumber} cannot be greater than the design space. The max design space is ${designSpace}` }));
                    errorsAndWarnings.warnings = true
                }
                else{
                    setErrors((prev) => ({ ...prev, [oqeName]: `The entered depth for depth ${layerNumber} cannot be greater than the design space. The max design space is ${designSpace}` }));
                    errorsAndWarnings.errors = true
                }
            }
        }

    }

}


export default function convertStringToNumber(input: string) {
    const regExp = /[a-zA-Z]/g;
    const inputString = String(input)

    if (!input) {
        return 0
    }
    if (inputString.trim() === "") {
        return 0
    }
    if (regExp.test(inputString)) {
        console.log("Number can not contain letters.")
        return undefined
    }

    if (inputString) {
        const trimedString = inputString.trim()
        if (trimedString.includes("/")) {
            if (trimedString.includes(".")) {
                //create an error
                console.log("Fraction number input can not include decimal.")
                return undefined
            }
            let number = 0
            let fraction
            if (trimedString.includes(" ")) {
                const splitString = trimedString.split(" ")
                number = parseInt(splitString[0], 10)
                fraction = splitString[1].split("/")
            }
            else if (trimedString.includes("-")) {
                const splitString = trimedString.split("-")
                number = parseInt(splitString[0], 10)
                fraction = splitString[1].split("/")
            }
            else {
                fraction = trimedString.split("/")
            }
            const top = parseInt(fraction[0], 10);
            const bottom = parseInt(fraction[1], 10)
            if (bottom !== undefined && top !== undefined && number !== undefined && !Number.isNaN(bottom) && !Number.isNaN(top) && !Number.isNaN(number) && bottom !== 0) {
                const result = number + top / bottom
                return result
            }
            else {
                console.log("Invalid number input.")
                return undefined
            }

        }
        else {
            const pattern = new RegExp(/[~`!#$%\^&*+=\-\[\]\\';,/{}|\\":<>\?]/)

            let number = parseFloat(inputString)
            if (number !== undefined && !Number.isNaN(number) && !pattern.test(inputString)) {
                return number
            }
            else {
                console.log("Invalid number input.")
                return undefined
            }
        }
    }
    else {
        return undefined
    }

}


