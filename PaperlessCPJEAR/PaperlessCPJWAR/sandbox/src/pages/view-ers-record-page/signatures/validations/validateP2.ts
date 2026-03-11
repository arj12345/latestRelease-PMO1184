import {
    P2_TACK,
    P2_WELD_ROOT_LAYER,
    P2_FIT,
    P2_PRETACK,
    WELDINT_OR_FINAL,
    P2_REFIT,
    P2_FINAL_LAYER_VT, P2_BASE_MAT_WELD_BUILD_UP, BI_METALLIC_TECH_SHEETS
} from "../../../../constants/Strings";
import { ErsDetails, ErsInfo, RoutingTypeOqe, SignatureWithOQESAndFiller, User } from "../../../../model";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import {DispatchType, RootState} from "../../../../redux/store";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import { pqsDynamicOQEValidationRequired, validateAllPQSQualifications } from "./PQSChecks";
import { SignDrawerValidationProps } from "./SignDrawerValidationProps";
import {
    selectableTechSheetQualifiedRootCorrected,
    selectedTechSheetQualifiedRefit, validateRefitOrCorrectedWelderQuals,
    validateWelderQuals,
    welderQualValidationRequired
} from "./WeldProcedureChecks";
import {micValidationRequired, validateMicsP2} from "./MicChecks";
import {validateBiMetallicPreHeat, validatePreHeatInterpass} from "./TemperatureChecks";
import {isGoodSign} from "../utils";
import {getFillersName} from "../../../../utils/signatures";
import {MapCollection} from "../../../../model/ers/Ers";
import {selectPreferences, selectUpdateCpjTestConsumable} from "../../../../redux/selectors";
import {useSelector} from "react-redux";

export const validateP2Services = async (signValidationProps: SignDrawerValidationProps) => {

    const { userInfo, currentRouting, setErrors, setWarnings, signatureNonStructuralForm, dispatch, ersDetails, ersInfo, requiredValidations, overrides = [], isSuper, errorsAndWarnings} = signValidationProps;


    const pqsOQEsToValidate: any = pqsDynamicOQEValidationRequired(requiredValidations)
    if (pqsDynamicOQEValidationRequired(requiredValidations)) {
        await validateAllPQSQualifications(userInfo, setErrors, pqsOQEsToValidate, signatureNonStructuralForm, setWarnings, isSuper,  errorsAndWarnings)
    }

    if (welderQualValidationRequired(requiredValidations)) {
        await validateWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true, errorsAndWarnings, setWarnings, isSuper)
    }

    if (micValidationRequired(requiredValidations)){
        await validateMicsP2(dispatch, userInfo, ersDetails, setWarnings, signatureNonStructuralForm, errorsAndWarnings)
    }

    //Needed on REFIT where NEW_MATERIAL_MEMBER1 or NEW_MATERIAL_MEMBER answer equals NO
    if (selectedTechSheetQualifiedRefit(requiredValidations)) {
        await validateRefitOrCorrectedWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, true, errorsAndWarnings, setWarnings, isSuper, currentRouting)
    }

    if(selectableTechSheetQualifiedRootCorrected(requiredValidations)){
        const moreWeldingRequired = signatureNonStructuralForm.find((oqe) => oqe.oqe === "WELDING_REQUIRED" && oqe.value === "YES")
        if(moreWeldingRequired){
            await validateRefitOrCorrectedWelderQuals(dispatch, userInfo, ersDetails, setErrors, signatureNonStructuralForm, false, errorsAndWarnings, setWarnings, isSuper, currentRouting)
        }
    }
    //PMO-1184 Drop 3 This now applies to P2 as well as P1
    if (currentRouting === P2_WELD_ROOT_LAYER || currentRouting === P2_TACK || currentRouting === WELDINT_OR_FINAL || currentRouting === P2_BASE_MAT_WELD_BUILD_UP) {
        const techSheetAndRev = signatureNonStructuralForm.find(oqe => oqe.oqe === "TECH_SHEET_USED")?.value
        //techSheetAndRev is formatted "Y09A02 - Rev A" so we will split these grab the value at the first index and that will give us just the tech sheet
        const techSheet = techSheetAndRev ? techSheetAndRev.split("-").at(0).trim() : ""
        if(BI_METALLIC_TECH_SHEETS.includes(techSheet) && currentRouting != P2_BASE_MAT_WELD_BUILD_UP){
            await validateBiMetallicPreHeat(dispatch, ersInfo, setErrors, signatureNonStructuralForm, true, errorsAndWarnings, techSheet)
        }
        else{
            await validatePreHeatInterpass(dispatch, ersInfo, setErrors, signatureNonStructuralForm, true, errorsAndWarnings, techSheet)
        }
    }

}

export const validateP2 = (ersDetails: ErsDetails, ersInfo: ErsInfo, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string,
    oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean,
    requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[], errorsAndWarnings: ErrorsAndWarnings,
    userInfo: User, currentLayer: string) => {

    if(oqe.oqe === "FILLERS_COLLECTION" || oqe.oqe === "FILLER_MATERIAL_TYPE"){
        fillerMaterialChecks(ersDetails, oqe, errorsAndWarnings, setErrors, setWarnings, isSuper)
    }
    if(oqe.oqe === "FILLERS_COLLECTION" && (currentRouting === P2_TACK || currentRouting === P2_WELD_ROOT_LAYER || currentRouting === WELDINT_OR_FINAL)){
        fillerMaterialSizeFormatCheck(oqe, errorsAndWarnings, setErrors, setWarnings, isSuper)
    }
    if(currentRouting === P2_FINAL_LAYER_VT){
        finalIdAccessibleCheck(oqe, errorsAndWarnings, setErrors, setWarnings, isSuper)
    }
    //PMO-1184 Drop 3 For weld int or final we now need to check to see that the FINAL_LAYER oqe question is consistently answered for every sign on a layer
    if(currentRouting === WELDINT_OR_FINAL && oqe.oqe === "FINAL_LAYER"){
        checkForFinalLayerConsistency(oqe, signatures, currentLayer, errorsAndWarnings, setErrors)
    }

}

export const checkForFinalLayerConsistency = (oqe: RoutingTypeOqe, signatures: SignatureWithOQESAndFiller[], currentLayer: string, errorsAndWarnings: ErrorsAndWarnings, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    // This will retrieve and previous signs from this layer that are valid and not kicked. That now includes partials for WELD I/F
    const previousSignsForLayer = signatures.filter((s) => s.signature.subRoute === parseInt(currentLayer) && isGoodSign(s.signature))

    for(let signature of previousSignsForLayer){
        const finalLayerOqe = signature.oqesCollection.find((o) => o.name === "FINAL_LAYER")

        if(finalLayerOqe?.value !== oqe.value){
            errorsAndWarnings.errors = true;
            setErrors((prev) => ({ ...prev, ["FINAL_LAYER"]: `Previous users on this layer did not have the same answer. Answers must be consistent throughout a layer` }));
        }
    }
}

export const finalIdAccessibleCheck = (oqe: RoutingTypeOqe, errorsAndWarnings: ErrorsAndWarnings, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {
    if(oqe.oqe === "FINAL_ID_PERCENTAGE"){
        if(oqe?.value){
            const oqeAsInt = parseInt(oqe.value)
            //Convert value to a number and see if it is between 0 and 100 percent.  Error if not true
            if (!(oqeAsInt >= 0 && oqeAsInt <= 100)) {
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["FINAL_ID_PERCENTAGE"]: `${oqe.value} is not an acceptable Final ID Accessible value between 0-100` }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["FINAL_ID_PERCENTAGE"]: `${oqe.value} is not an acceptable Final ID Accessible value between 0-100` }));
                }
            }
        }
    }
}

export const fillerMaterialChecks = (ersDetails: ErsDetails, oqe: RoutingTypeOqe, errorsAndWarnings: ErrorsAndWarnings, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {
    const weldProcs = ersDetails.weldProcs || []

    if(oqe.oqe === "FILLERS_COLLECTION" && oqe?.value){
        const value = oqe.value as MapCollection
        Object.values(value).forEach((oqeFillerSet)=> {
            const fillerMatType = oqeFillerSet.FillerMatType
            const collectionCount = oqeFillerSet.Counter

            const doAnyMatsMatch = weldProcs.some((proc) => proc?.wp_consum?.trim() === fillerMatType.trim())

            if(!doAnyMatsMatch){
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, [getFillersName(collectionCount.toString(), "Type")]: `Filler Material Type ${collectionCount} is invalid` }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, [getFillersName(collectionCount.toString(), "Type")]: `Filler Material Type ${collectionCount} is invalid` }));
                }
            }
        })
    }
    else if(oqe.oqe === "FILLER_MATERIAL_TYPE"){
        const fillerMatType = oqe?.value

        if(fillerMatType){
            const doAnyMatsMatch = weldProcs.some((proc) => proc?.wp_consum?.trim() === fillerMatType.trim())

            if(!doAnyMatsMatch){
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["FILLER_MATERIAL_TYPE"]: `Filler Material Type is invalid` }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["FILLER_MATERIAL_TYPE"]: `Filler Material Type is invalid` }));
                }
            }
        }


    }



}

interface OqeAndValue {
    oqeName: string,
    oqeValue: string
}

export function validateInsertTypesAndSizes(signatureNonStructuralForm: RoutingTypeOqe[], ersDetails: ErsDetails, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, currentRouting: string, consInsData: any[] ){

    let insertMaterials: OqeAndValue[] = []
    let insertSizes: OqeAndValue[] = []

    const insertMaterialsOqeValue = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MATERIAL_TYPE" && oqe.value)?.value

    if(insertMaterialsOqeValue){
        insertMaterials.push({oqeName: "INSERT_MATERIAL_TYPE", oqeValue: insertMaterialsOqeValue})
    }

    const insertSizesOqeValue = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_SIZE" && oqe.value)?.value

    if(insertSizesOqeValue){
        insertSizes.push({oqeName: "INSERT_SIZE", oqeValue: insertSizesOqeValue})
    }

    if (insertMaterials.length > 0 || insertSizes.length > 0) {

        let weldProcs = currentRouting === P2_TACK ? ersDetails?.weldProcs?.filter(weldProcedure => (weldProcedure.wp_selected === "S" || weldProcedure.wp_selected === "M")) : ersDetails.weldProcs

        if(weldProcs?.length && !(weldProcs.find((proc) => proc.wp_tech_sht.trim().toUpperCase() === "NO PROC"))){ // if there are weld procs and NONE of them are NO PROC
            const validConsumableInserts = new Set()
            const validInsertSizes = new Set()

            consInsData.forEach((cons) => {
                cons?.eb7hel3tabledata?.forEach((tableData: any) => {
                    if(tableData?.inserttype?.trim()){
                        validConsumableInserts.add(tableData?.inserttype?.trim())
                    }
                    if(tableData?.insertsize?.trim()){
                        validInsertSizes.add(tableData?.insertsize?.trim())
                    }
                })
            })

            if(!validConsumableInserts.has(insertMaterialsOqeValue?.trim())){
                if(isSuper){
                    errorsAndWarnings.warnings=true
                    insertMaterials.forEach((insert) => {
                        setWarnings((prev) => ({ ...prev, ["INSERT_TYPE_WARNING"]: `Consumable Insert Material Type ${insert.oqeValue} entered is invalid. Valid Consumable Insert Material Types: ${Array.from(validConsumableInserts).join(', ')}` }));
                    })
                }
                else{
                    errorsAndWarnings.errors=true
                    insertMaterials.forEach((insert) => {
                        setErrors((prev) => ({ ...prev, [insert.oqeName]: `Invalid entry. Valid Consumable Insert Material Types: ${Array.from(validConsumableInserts).join(', ')}` }));
                    })
                }
            }

            if(!validInsertSizes.has(insertSizesOqeValue?.trim())){
                if(isSuper){
                    errorsAndWarnings.warnings=true
                    insertSizes.forEach((insert) => {
                        setWarnings((prev) => ({ ...prev, ["INSERT_SIZE_WARNING"]: `Consumable Insert Size ${insert.oqeValue} entered is invalid. Valid Consumable Insert Sizes: ${Array.from(validInsertSizes).join(', ')}` }));
                    })
                }
                else{
                    errorsAndWarnings.errors=true
                    insertSizes.forEach((insert) => {
                        setErrors((prev) => ({ ...prev, [insert.oqeName]: `Invalid entry. Valid Consumable Insert Sizes: ${Array.from(validInsertSizes).join(', ')}` }));
                    })
                }
            }

        }
        else{
            if(isSuper){
                errorsAndWarnings.warnings=true
                setWarnings((prev) => ({ ...prev, ["INSERT_TYPE_SIZE_WARNING"]: "No Weld Procedures to validate Consumable Insert Material Type and Insert Size. Check to see if one was selected (ACT = 'S' or 'M')" }));
            }
            else{
                errorsAndWarnings.errors=true
                insertMaterials.forEach((insert) => {
                    setErrors((prev) => ({ ...prev, [insert.oqeName]: "No Weld Procedures to validate against. Check to see if one was selected (ACT = 'S' or 'M')" }));
                })
                insertSizes.forEach((insert) => {
                    setErrors((prev) => ({ ...prev, [insert.oqeName]: "No Weld Procedures to validate against. Check to see if one was selected (ACT = 'S' or 'M')" }));
                })

            }
        }


    }

}

export const correctedOqeChecks = (signatureNonStructuralForm: RoutingTypeOqe[],  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {
    let moreWeldingRequired = "";
    let excavation = "";

    let oqe

    for (oqe of signatureNonStructuralForm) {
        if (oqe.oqe === "WELDING_REQUIRED") {
            moreWeldingRequired = oqe.value;
        }
        else if (oqe.oqe === "5XVT_EXCAVATION") {
            excavation = oqe.value;
        }
    }

    if (moreWeldingRequired === "YES" && excavation === "NO") {
        if(isSuper){
            errorsAndWarnings.warnings = true;
            setWarnings((prev) => ({ ...prev, ["5XVT_EXCAVATION"]: "If more welding is required, 5XVT Excavation must be performed" }));
        }
        else{
            errorsAndWarnings.errors = true;
            setErrors((prev) => ({ ...prev, ["5XVT_EXCAVATION"]: "If more welding is required, 5XVT Excavation must be performed" }));
        }
    }
    else if (moreWeldingRequired === "NO" && excavation === "YES") {
        if(isSuper){
            errorsAndWarnings.warnings = true;
            setWarnings((prev) => ({ ...prev, ["5XVT_EXCAVATION"]: "5XVT Excavation can only be selected as 'Yes' if more welding is required" }));
        }
        else{
            errorsAndWarnings.errors = true;
            setErrors((prev) => ({ ...prev, ["5XVT_EXCAVATION"]: "5XVT Excavation can only be selected as 'Yes' if more welding is required" }));
        }
    }

}


export const fillerMaterialSizeFormatCheck = (oqe: RoutingTypeOqe, errorsAndWarnings: ErrorsAndWarnings, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {
    if(oqe.oqe === "FILLERS_COLLECTION" && oqe?.value){
        const value = oqe.value as MapCollection
        Object.values(value).forEach((oqeFillerSet)=> {
            const fillerMatSize = oqeFillerSet.FillerMatSize
            const collectionCount = oqeFillerSet.Counter

            if(fillerMatSize){
                const numValue = parseFloat(fillerMatSize)
                const isValidRange = !isNaN(numValue) && numValue >= 0.001 && numValue <= 9.999

                if(!isValidRange){
                    if(isSuper){
                        errorsAndWarnings.warnings = true;
                        setWarnings((prev) => ({ ...prev, [getFillersName(collectionCount.toString(), "Size")]: `Filler Material Size must be in format X.XXX (0.001 - 9.999)` }));
                    }
                    else{
                        errorsAndWarnings.errors = true;
                        setErrors((prev) => ({ ...prev, [getFillersName(collectionCount.toString(), "Size")]: `Filler Material Size must be in format X.XXX (0.001 - 9.999)` }));
                    }
                }
            }
        })
    }
}


