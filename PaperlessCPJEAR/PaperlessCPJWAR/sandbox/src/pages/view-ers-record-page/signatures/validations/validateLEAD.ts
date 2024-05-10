import {
    BURN_JS_VT_INSP,
    CAULK_JS_VT_INSP_C4_F4,
    P2_FIT,
    PIP_VT_INSP_P1, PROCESS_TYPES,
    SHEET_FAB_VT_INSP_F1,
    SHT_LAND_VT_INSP_L3
} from "../../../../constants/Strings";
import {ErsDetails, LeadInstallRequirements, RelatedXref, Routing, RoutingTypeOqe} from "../../../../model";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import convertStringToNumber from "./validatePOLY";
import {getRelatedXREFAndSeqAtStatusLevel} from "../helpers";

export const validateLeadServices = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings } = signValidationProps;

    //TODO: Add all Lead Type Service related validations here

}

export const validateLEAD = (ersDetails: ErsDetails, currentRouting: string, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, processType: string, relatedXrefs: RelatedXref[], bayDesignReqs: LeadInstallRequirements, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {

    const leadRoutingsWithThickness = [PIP_VT_INSP_P1, BURN_JS_VT_INSP, CAULK_JS_VT_INSP_C4_F4]

    if(leadRoutingsWithThickness.includes(currentRouting)){
        thicknessValidation(oqe, processType, relatedXrefs, bayDesignReqs, setErrors, errorsAndWarnings, setWarnings, isSuper)
    }

}


export function validateTotalThicknessLeadLayers (oqeCollections: RoutingTypeOqe[], oqes: RoutingTypeOqe[], processType: string, relatedXrefs: RelatedXref[],  bayDesignReqs: LeadInstallRequirements, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings){
    let totalThickness = 0
    let errorMessages = []
    let collectionIndex = 1
    let collectionComparitor = "THICKNESS_" + collectionIndex
    let numberOfLayers = oqes.find((oqe)=>(oqe.oqe === "NUMBER_OF_LAYERS"))?.value || "0"


    for (let j = 0; j < oqeCollections.length; j++) {
        if (oqeCollections[j].oqe === "THICKNESS" || oqeCollections[j].oqe === collectionComparitor) {
            totalThickness += convertStringToNumber(oqeCollections[j].value)
            collectionIndex++
            collectionComparitor = "THICKNESS_" + collectionIndex
        }
    }


    let tolerance = 0.0625
    if (parseInt(numberOfLayers) > 1) {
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

        //TODO some of this needs to be moved to payload generation area and collections check needs to be handled elsewhere
        // let totalFound = false
        //
        // if(oqe.oqe === "THICKNESS"){
        //     totalThickness = convertStringToNumber(oqe.value)
        //     totalFound = true
        // }
        //
        // let collectionIndex = 1
        // let collectionComparitor = "THICKNESS_" + collectionIndex
        //
        // if (!totalFound) {
        //     for (let j = 0; j < oqeCollections.length; j++) {
        //         if (oqeCollections[j].name === "THICKNESS" || oqeCollections[j].name === collectionComparitor) {
        //             totalThickness += convertStringToNumber(oqeCollections[j].value)
        //             collectionIndex++
        //             collectionComparitor = "THICKNESS_" + collectionIndex
        //         }
        //     }
        //
        //     const oqeRecord = {
        //         id: {
        //             signatureId: 0,
        //             counter1: thicknessIndex,
        //             xrefSeq: xrefSequence,
        //             xrefId: xref,
        //         },
        //         collectionName: currentRouting,
        //         displayName: "Total Thickness",
        //         name: "TOTAL_THICKNESS",
        //         value: totalThickness,
        //         oqeType: NORMAL_OQE
        //     };
        //
        //     oqeCollections.push(oqeRecord);
        //     thicknessIndex++
        // }

        // let tolerance = 0.0625
        // if (numberOfLayers && numberOfLayers > 1) {
        //     tolerance = 0.125
        // }


    let totalThickness = 0

    if(oqe.oqe === "THICKNESS") {
        totalThickness = convertStringToNumber(oqe.value)

        let leadThickness = 0
        const relatedP1 = getRelatedXREFAndSeqAtStatusLevel("P1", relatedXrefs)
        const relatedF1 = getRelatedXREFAndSeqAtStatusLevel("F1", relatedXrefs)
        if (relatedP1.length > 0 || processType === PROCESS_TYPES.LEADP1) {
            if (bayDesignReqs.leadInstallReq.castLeadThickness) {
                leadThickness = convertStringToNumber(bayDesignReqs.leadInstallReq.castLeadThickness)
            } else {
                if (isSuper) {
                    setWarnings((prev) => ({
                        ...prev,
                        [oqe.oqe]: "Cast Lead Thickness not found in bay data for xref."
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
                        [oqe.oqe]: "TE Alloy Lead Thickness not found in bay data for xref."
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

        let tolerance = 0.0625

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
                    [oqe.oqe]: `Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${(leadThickness + tolerance)}`
                }));
                errorsAndWarnings.warnings = true
            } else {
                setErrors((prev) => ({
                    ...prev,
                    [oqe.oqe]: `Total entered lead thickness is greater than the required lead thickness and tolerance for this bay. Total entered thickness is ${totalThickness} and the max thickness is ${(leadThickness + tolerance)}`
                }));
                errorsAndWarnings.errors = true
            }
        }
    }


}


