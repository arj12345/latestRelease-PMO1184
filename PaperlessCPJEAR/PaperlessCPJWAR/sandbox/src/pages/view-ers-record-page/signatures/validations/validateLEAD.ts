import {
    BURN_JS_RTI_B4,
    BURN_JS_VT_INSP, CAULK_JS_RTI_C4,
    CAULK_JS_VT_INSP_C4_F4, FINAL_DMG_VT_INSP_L6,
    P2_FIT, PIP_TRADE_RTI_P1,
    PIP_VT_INSP_P1, PROCESS_TYPES, ROASSIGN,
    SHEET_FAB_VT_INSP_F1,
    SHT_LAND_VT_INSP_L3
} from "../../../../constants/Strings";
import {ErsDetails, LeadInstallRequirements, RelatedXref, Routing, RoutingTypeOqe} from "../../../../model";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import convertStringToNumber from "./validatePOLY";
import {getRelatedXREFAndSeqAtStatusLevel} from "../helpers";
import {validatePQSQualsByProcedureAndPositionLead} from "./PQSChecks";
import {DispatchType} from "../../../../redux/store";

export const validateLeadServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings, signatures } = signValidationProps;

    if(currentRouting === ROASSIGN || currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4){
        await validatePQSQualsByProcedureAndPositionLead(dispatch, setErrors, setWarnings, signatureNonStructuralForm, errorsAndWarnings, isSuper, signatures, currentRouting, userInfo?.badge)
    }

}

export const validateLEAD = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, processType: string, relatedXrefs: RelatedXref[], bayDesignReqs: LeadInstallRequirements, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {

    const leadRoutingsWithThickness = [PIP_VT_INSP_P1, BURN_JS_VT_INSP, CAULK_JS_VT_INSP_C4_F4]

    if(leadRoutingsWithThickness.includes(currentRouting)){
        thicknessValidation(oqe, processType, relatedXrefs, bayDesignReqs, setErrors, errorsAndWarnings, setWarnings, isSuper)
    }


}


//Check percent value on this OQE to make sure it is <= 10%
//CGOLDM-1872
export const validatePercentUnbound = (oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {

    const maxPercentAllowed = 10

    if(oqe?.oqe?.startsWith("PERCENT_UNBD")){
        if (parseInt(oqe?.value) > maxPercentAllowed) {
            if(isSuper){
                setWarnings((prev) => ({
                    ...prev,
                    [oqe.oqe]: `Percent Unbound for ${oqe.relatedJointTitle} cannot be greater than 10%`
                }));
                errorsAndWarnings.warnings = true
            }else{
                setErrors((prev) => ({
                    ...prev,
                    [oqe.oqe]: `Percent Unbound cannot be greater than 10%`
                }));
                errorsAndWarnings.errors = true
            }
        }
    }
}


// R/B (Y/N) – (only applicable for C4 from secondary id) only for retainer bar  R/B
// <.03 Gap (Y/N)  (only applicable for C4 from secondary id)  = GAP
// Fit Gap (Y/N) (only applicable for F4 from secondary id) = FIT_GAP
// Requirements updated 4/25/22 for special F4 scenario
// CGOLDM-1969.  Special Scenario for F4 Joint hide/show enable/disabling features
// 2. For Final Damage VT Inspection step of an L6 process:
// When Calk Joints on Three Sides (C4 on 3 joints) and then the Fourth joint is an F4:
// For the fourth joint, should show Less than 0.03 gap OQE to the F4 signoff (yes or no).
// If the answer to the 0.03 gap yes or no is No then the next question should be "Fit Gap Per Drawing?" (yes or no). If the answer to that question is Yes, then it is ok. (Need validation that the answer must be Yes for the per drawing question.)
export const validateGapOqes = (oqe: RoutingTypeOqe, signatureNonStructuralFormCollections: RoutingTypeOqe[],  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {

    if(oqe.oqe.startsWith("GAP")){
        if(oqe.value === "YES"){
            // get the collection number off of the oqe
            const collectionCount = oqe?.oqe?.substring(oqe?.oqe?.lastIndexOf("_") + 1, oqe?.oqe?.length);

            const fitGapOQE = signatureNonStructuralFormCollections.find((oqe) => oqe.oqe === (`FIT_GAP_PER_DRAWING_${collectionCount}`)) || null

            if (fitGapOQE && fitGapOQE.value === "NO") {

                if(isSuper){
                    setWarnings((prev) => ({
                        ...prev,
                        [fitGapOQE.oqe]: `For ${oqe.relatedJointTitle} if ${oqe.oqeDisplayname} is set to 'YES' ${fitGapOQE.oqeDisplayname} must be set to 'YES'`
                    }));
                    errorsAndWarnings.warnings = true
                }else{
                    setErrors((prev) => ({
                        ...prev,
                        [fitGapOQE.oqe]: `Must be set to 'YES' if ${oqe.oqeDisplayname} is 'YES'`
                    }));
                    errorsAndWarnings.errors = true
                }
            }
        }
    }

};

export function validateTotalThicknessLeadLayers (oqeCollections: RoutingTypeOqe[], oqes: RoutingTypeOqe[], processType: string, relatedXrefs: RelatedXref[],  bayDesignReqs: LeadInstallRequirements, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings, numberOfLayers: number){
    let totalThickness = 0
    let errorMessages = []
    let collectionIndex = 1
    let collectionComparitor = "THICKNESS_" + collectionIndex


    for (let j = 0; j < oqeCollections.length; j++) {
        if (oqeCollections[j].oqe === "THICKNESS" || oqeCollections[j].oqe === collectionComparitor) {
            totalThickness += convertStringToNumber(oqeCollections[j].value)
            collectionIndex++
            collectionComparitor = "THICKNESS_" + collectionIndex
        }
    }


    let tolerance = 0.0625
    if (numberOfLayers > 1) {
        tolerance = 0.125
    }

    let leadThickness = 0
    const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
    const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
    if (relatedP1.length > 0 || processType === PROCESS_TYPES.LEADP1) {
        if (bayDesignReqs.leadInstallReq.castLeadThickness) {
            leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.castLeadThickness)
        } else {
            if(isSuper){
                setWarnings((prev) => ({
                    ...prev,
                    ["CAST_LEAD_THICKNESS"]: "Cast Lead Thickness not found in bay data for xref."
                }));
                errorsAndWarnings.warnings = true
            }
            else{
                errorMessages.push("Cast Lead Thickness not found in bay data for xref.")
            }

        }
    } else if (relatedF1.length > 0 || processType === PROCESS_TYPES.LEADF1) {
        if (bayDesignReqs.leadInstallReq && bayDesignReqs.leadInstallReq.teAlloyLeadThickness) {
            leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.teAlloyLeadThickness)
        } else {
            if(isSuper){
                setWarnings((prev) => ({
                    ...prev,
                    ["TE_ALLOY_THICKNESS"]: "TE Alloy Lead Thickness not found in bay data for xref."
                }));
                errorsAndWarnings.warnings = true
            }
            else{
                errorMessages.push("TE Alloy Lead Thickness not found in bay data for xref.")
            }

        }
    }

    if (totalThickness < leadThickness) {
        //error lead is less than the required thickness
        if(isSuper){
            setWarnings((prev) => ({
                ...prev,
                ["TOTAL_THICK_LESS_THAN"]: `Total entered lead thickness is less than the required lead thickness for this bay. Total entered thickness is ${totalThickness} and the required thickness is ${leadThickness}`
            }));
            errorsAndWarnings.warnings = true
        }
        else{
            errorMessages.push(`Total entered lead thickness is less than the required lead thickness for this bay. Total entered thickness is ${totalThickness} and the required thickness is ${leadThickness}`)
        }

    } else if (totalThickness > leadThickness + tolerance) {
        if (isSuper) {
            setWarnings((prev) => ({
                ...prev,
                ["TOTAL_THICK_GREATER_THAN"]: `Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${(leadThickness + tolerance)}`
            }));
            errorsAndWarnings.warnings = true
        }else{
            errorMessages.push(`Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${(leadThickness + tolerance)}`)
        }
    }

    return errorMessages
}

function thicknessValidation (oqe: RoutingTypeOqe, processType: string, relatedXrefs: RelatedXref[], bayDesignReqs: LeadInstallRequirements,  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) {

    let totalThickness = 0

    if(oqe.oqe === "THICKNESS") {
        totalThickness = convertStringToNumber(oqe.value)

        let leadThickness: number | null = null
        const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
        const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
        if (relatedP1.length > 0 || processType === PROCESS_TYPES.LEADP1) {

            if (bayDesignReqs.leadInstallReq.castLeadThickness) {
                leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.castLeadThickness)
            } else {
                if (isSuper) {
                    setWarnings((prev) => ({
                        ...prev,
                        [oqe.oqe+"_warning"]: "Cast Lead Thickness not found in bay data for xref."
                    }));
                    errorsAndWarnings.warnings = true
                } else {
                    setErrors((prev) => ({...prev, [oqe.oqe]: "Cast Lead Thickness not found in bay data for xref."}));
                    errorsAndWarnings.errors = true
                }

            }
        } else if (relatedF1.length > 0 || processType === PROCESS_TYPES.LEADF1) {
            if (bayDesignReqs.leadInstallReq && bayDesignReqs.leadInstallReq.teAlloyLeadThickness) {
                leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.teAlloyLeadThickness)
            } else {
                if (isSuper) {
                    setWarnings((prev) => ({
                        ...prev,
                        [oqe.oqe+"_warning"]: "TE Alloy Lead Thickness not found in bay data for xref."
                    }));
                    errorsAndWarnings.warnings = true
                } else {
                    setErrors((prev) => ({
                        ...prev,
                        [oqe.oqe]: "TE Alloy Lead Thickness not found in bay data for xref."
                    }));
                    errorsAndWarnings.errors = true
                }

            }
        }
    else{
        if (isSuper) {
            setWarnings((prev) => ({
                ...prev,
                [oqe.oqe+"_warning"]: "Unable to retrieve thickness data for comparison."
            }));
            errorsAndWarnings.warnings = true
        } else {
            setErrors((prev) => ({
                ...prev,
                [oqe.oqe]: "Unable to retrieve thickness data for comparison."
            }));
            errorsAndWarnings.errors = true
        }

    }

        let tolerance = 0.0625

        if(leadThickness !== null) {
            if (totalThickness < leadThickness) {
                //error lead is less than the required thickness
                if (isSuper) {
                    setWarnings((prev) => ({
                        ...prev,
                        [oqe.oqe]: `Total entered lead thickness is less than the required lead thickness for this bay. Total entered thickness is ${totalThickness} and the required thickness is ${leadThickness}`
                    }));
                    errorsAndWarnings.warnings = true
                } else {
                    setErrors((prev) => ({
                        ...prev,
                        [oqe.oqe]: `Total entered lead thickness is less than the required lead thickness for this bay. Total entered thickness is ${totalThickness} and the required thickness is ${leadThickness}`
                    }));
                    errorsAndWarnings.errors = true
                }
            } else if (totalThickness > leadThickness + tolerance) {

                if (isSuper) {
                    setWarnings((prev) => ({
                        ...prev,
                        [oqe.oqe]: `Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${((leadThickness || 0) + tolerance)}`
                    }));
                    errorsAndWarnings.warnings = true
                } else {
                    setErrors((prev) => ({
                        ...prev,
                        [oqe.oqe]: `Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${((leadThickness || 0) + tolerance)}` // put or 0 here to avoid weird typescript bug
                    }));
                    errorsAndWarnings.errors = true
                }
            }
        }
    }


}


