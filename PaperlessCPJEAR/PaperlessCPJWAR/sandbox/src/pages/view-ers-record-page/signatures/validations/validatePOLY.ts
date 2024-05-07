import {NQCE, NQCI, P2_FIT, POLY_LAYER, POLY_PRE} from "../../../../constants/Strings";
import {ErsDetails, PolyInstallRequirements, RoutingTypeOqe, SignatureWithOQESAndFiller} from "../../../../model";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import {PolySummaryThicknessData, Totals} from "../../../../model/internal/Miscellaneous";


export const validatePolyServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings } = signValidationProps;

    //TODO: Add all Poly Service related validations here

}

export const validatePOLY = (ersDetails: ErsDetails, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, bayDesignReqs: PolyInstallRequirements | null, errorsAndWarnings: ErrorsAndWarnings, thicknessSummaryData: PolySummaryThicknessData | null, signatureNonStructuralForm: RoutingTypeOqe[]) => {

    if(currentRouting === POLY_PRE && (oqe.oqe === "AVAILABLE_POLY_DEPTH1" || oqe.oqe === "AVAILABLE_POLY_DEPTH2" || oqe.oqe === "AVAILABLE_POLY_DEPTH3")){
        const number = oqe.oqe.slice(-1)
        validatePolyDepth(oqe.oqe , oqe.value, number, bayDesignReqs, setErrors, setWarnings, isSuper, errorsAndWarnings)
    }
    if(currentRouting === POLY_LAYER){
        if((oqe.oqe === "LAYER_THICKNESS1" || oqe.oqe === "LAYER_THICKNESS2" || oqe.oqe === "LAYER_THICKNESS3")){
           // debugger
            const number = oqe.oqe.slice(-1)
            const overallTotalFloat = (number === "1" ? thicknessSummaryData?.overallTotal?.T1Float : number === "2" ? thicknessSummaryData?.overallTotal.T2Float : thicknessSummaryData?.overallTotal.T3Float) || 0
            const designSpace = (number === "1" ? bayDesignReqs?.polyInstallReq?.designSpace1 : number === "2" ? bayDesignReqs?.polyInstallReq?.designSpace2 : bayDesignReqs?.polyInstallReq?.designSpace3) || "0"
            validateLayerMaxThickness(overallTotalFloat, oqe.oqe, oqe.value, number, designSpace, setErrors, setWarnings, isSuper, errorsAndWarnings, bayDesignReqs?.polyInstallReq?.designSpace1)
        }
        if(oqe.oqe === "LAST_LAYER" && oqe.value === "YES"){
            const washerLayerOqeValue = signatureNonStructuralForm.find((oqe) => oqe.oqe === "WASHER_LAYER")?.value
            validateNumberOfWasherLayers(washerLayerOqeValue, bayDesignReqs, thicknessSummaryData, setErrors, setWarnings, isSuper, errorsAndWarnings)
        }

    }
    if(currentRouting === NQCI){
        validateNQCIYesNo(signatures, oqe, setErrors, setWarnings, errorsAndWarnings, isSuper)
    }

}

export function validateNumberOfWasherLayers(washerLayerOqeValue: string, bayDesignReqs: PolyInstallRequirements | null, thicknessSummaryData: PolySummaryThicknessData | null, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings) {
    if (bayDesignReqs?.polyInstallReq?.washerLayers1) {
        const layers = thicknessSummaryData?.layers || []

        let numberOfWasherLayers = 0
        for (let i = 0; i < layers.length; i++) {
            if (layers[i].washer === "YES") {
                numberOfWasherLayers++
            }
        }
        if (washerLayerOqeValue === "YES") {
            numberOfWasherLayers++
        }

        const washerLayers1 = convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers1) === undefined ? 0 : convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers1)
        const washerLayers2 = convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers2) === undefined ? 0 : convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers2)
        const washerLayers3 = convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers3) === undefined ? 0 : convertStringToNumber(bayDesignReqs?.polyInstallReq?.washerLayers3)

        const maxWasherLayers = Math.max(washerLayers1, washerLayers2, washerLayers3)

        if (numberOfWasherLayers > maxWasherLayers) {
            if(isSuper){
                setWarnings((prev) => ({ ...prev, ["LAST_LAYER"]: `Too many washer layers have been added. The maximum number of washer layers is ${maxWasherLayers}.` }));
                errorsAndWarnings.warnings = true
            }
            else{
                setErrors((prev) => ({ ...prev, ["LAST_LAYER"]: `Too many washer layers have been added. The maximum number of washer layers is ${maxWasherLayers}.` }));
                errorsAndWarnings.errors = true
            }
        }
        else if (numberOfWasherLayers < maxWasherLayers) {
            if(isSuper){
                setWarnings((prev) => ({ ...prev, ["LAST_LAYER"]: `Not enough washer layers have been added. The minimum number of washer layers is ${maxWasherLayers}.` }));
                errorsAndWarnings.warnings = true
            }
            else{
                setErrors((prev) => ({ ...prev, ["LAST_LAYER"]: `Not enough washer layers have been added. The minimum number of washer layers is ${maxWasherLayers}.` }));
                errorsAndWarnings.errors = true
            }
        }

    }
    else {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, ["BAY DESIGN NOT LOADED"]: "The Bay Design Data has not loaded properly. Sign unavailable at this time." }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, ["LAST_LAYER"]: "The Bay Design Data has not loaded properly. Sign unavailable at this time." }));
            errorsAndWarnings.errors = true
        }
    }
}

export function validateLayerMaxThickness(overallTotalFloat: number, oqeName: string, value: string, layerNumber: string, designSpace: string,  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings, designSpace1: string | undefined) {
    if (designSpace1) { //old code was checking only on bayDesignReqs?.polyInstallReq?.designSpace1, replicated it that way in new code
        const oqeValueAsNumber = convertStringToNumber(value)
        const maxThickness = convertStringToNumber(designSpace)
        const overallThickness = overallTotalFloat + oqeValueAsNumber

        if (overallThickness > maxThickness) {
            if(isSuper){
                setWarnings((prev) => ({ ...prev, [oqeName]: `The maximum thickness for T${layerNumber} has been exceeded. The maximum design space is ${maxThickness}` }));
                errorsAndWarnings.warnings = true
            }
            else{
                setErrors((prev) => ({ ...prev, [oqeName]: `The maximum thickness for T${layerNumber} has been exceeded. The maximum design space is ${maxThickness}` }));
                errorsAndWarnings.errors = true
            }

        }
    }
    else {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, ["BAY DESIGN NOT LOADED"]: "The Bay Design Data has not loaded properly. Sign unavailable at this time." }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, [oqeName]: "The Bay Design Data has not loaded properly. Sign unavailable at this time." }));
            errorsAndWarnings.errors = true
        }

    }
}

export function validateTotalThickness (thicknessSummary: PolySummaryThicknessData | null, polyBayReqData: PolyInstallRequirements | null, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, errorsAndWarnings: ErrorsAndWarnings, isSuper: boolean ){
    let errorMessages: string[] = []

    if (thicknessSummary?.overallTotal && polyBayReqData?.polyInstallReq?.minNeutronShieldThickness1) {
            const minThicknessT1 = convertStringToNumber(convertStringToNumber(polyBayReqData.polyInstallReq.minNeutronShieldThickness1).toFixed(4))
            const minThicknessT2 = convertStringToNumber(convertStringToNumber(polyBayReqData.polyInstallReq.minNeutronShieldThickness2).toFixed(4))
            const minThicknessT3 = convertStringToNumber(convertStringToNumber(polyBayReqData.polyInstallReq.minNeutronShieldThickness3).toFixed(4))

            const overallThicknessT1 = convertStringToNumber((thicknessSummary.overallTotal.T1Float).toFixed(4))
            const overallThicknessT2 = convertStringToNumber((thicknessSummary.overallTotal.T2Float).toFixed(4))
            const overallThicknessT3 = convertStringToNumber((thicknessSummary.overallTotal.T3Float).toFixed(4))

            if (overallThicknessT1 < minThicknessT1) {
                if(isSuper){
                    setWarnings((prev) => ({ ...prev, ["THICKNESS 1 WARNING"]: "The Minimum Neutron Shield Thickness has not been met for T1" }));
                    errorsAndWarnings.warnings = true
                }
                else{
                    errorMessages.push("The Minimum Neutron Shield Thickness has not been met for T1")
                }
            }
            if (overallThicknessT2 < minThicknessT2) {
                if(isSuper){
                    setWarnings((prev) => ({ ...prev, ["THICKNESS 2 WARNING"]: "The Minimum Neutron Shield Thickness has not been met for T2" }));
                    errorsAndWarnings.warnings = true
                }
                else{
                    errorMessages.push("The Minimum Neutron Shield Thickness has not been met for T2")
                }
            }
            if (overallThicknessT3 < minThicknessT3) {
                if(isSuper){
                    setWarnings((prev) => ({ ...prev, ["THICKNESS 3 WARNING"]: "The Minimum Neutron Shield Thickness has not been met for T3" }));
                    errorsAndWarnings.warnings = true
                }
                else{
                    errorMessages.push("The Minimum Neutron Shield Thickness has not been met for T3")
                }
            }
        }
        else {
            if(isSuper){
                setWarnings((prev) => ({ ...prev, ["BAY DESIGN NOT LOADED"]: "The Bay Design Data has not loaded properly. Sign unavailable at this time." }));
                errorsAndWarnings.warnings = true
            }
            else{
                errorMessages.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
            }

        }

    return errorMessages
}

function validateNQCIYesNo(signatures: SignatureWithOQESAndFiller[], oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, errorsAndWarnings: ErrorsAndWarnings, isSuper: boolean) {

    const firstPlyLayerSign = signatures.find((sig) => sig.signature.routingType === "PLY LAYER" && (sig.signature.signType === "S" || sig.signature.signType === "P")  && !sig.signature.kicked && sig.signature.subRoute === 1)

    const typeOqeValue = firstPlyLayerSign?.oqesCollection?.find((oqe) => oqe.name === "POLY_TYPE")?.value

    let checkLastLayer = false

    if (oqe.oqe === "BACKING_BAR_INSTALLED" && (typeOqeValue === "HDPE" || typeOqeValue === "V") && oqe.value !== "YES") {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, [oqe.oqe]: "Backing Bar Installed required when Layer Type is HDPE or V" }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, [oqe.oqe]: "Backing Bar Installed required when Layer Type is HDPE or V" }));
            errorsAndWarnings.errors = true
        }
    }
    else if (oqe.oqe === "BACKING_BAR_INSTALLED" && typeOqeValue === "BEAD" && oqe.value !== "YES") {
        checkLastLayer = true
    }
    if (oqe.oqe === "RIGID_BOARD_INSTALLED" && typeOqeValue === "BEAD" && oqe.value !== "YES") {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, [oqe.oqe]: "Rigid Board Installed required when Layer Type is Bead" }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, [oqe.oqe]: "Rigid Board Installed required when Layer Type is Bead" }));
            errorsAndWarnings.errors = true
        }
    }
    if (oqe.oqe === "PANEL_SURVEILLANCE_PERFORMED" && typeOqeValue === "BEAD" && oqe.value !== "YES") {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, [oqe.oqe]: "Panel Surveillance Performed required when Layer Type is Bead" }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, [oqe.oqe]: "Panel Surveillance Performed required when Layer Type is Bead" }));
            errorsAndWarnings.errors = true
        }
    }

    if (oqe.oqe === "LAST_LAYER_CHAMFERED" && checkLastLayer && oqe.value === "NO") {
        if(isSuper){
            setWarnings((prev) => ({ ...prev, [oqe.oqe]: "Verify Last Layer Chamfered" }));
            errorsAndWarnings.warnings = true
        }
        else{
            setErrors((prev) => ({ ...prev, [oqe.oqe]: "Verify Last Layer Chamfered" }));
            errorsAndWarnings.errors = true
        }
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
        return 0
    }

    if (inputString) {
        const trimedString = inputString.trim()
        if (trimedString.includes("/")) {
            if (trimedString.includes(".")) {
                //create an error
                console.log("Fraction number input can not include decimal.")
                return 0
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
                return 0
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
                return 0
            }
        }
    }
    else {
        return 0
    }

}


