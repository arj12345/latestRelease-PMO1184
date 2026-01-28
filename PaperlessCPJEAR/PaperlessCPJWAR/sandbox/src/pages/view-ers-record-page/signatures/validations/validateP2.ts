import {
    P2_TACK,
    P2_WELD_ROOT_LAYER,
    P2_FIT,
    P2_PRETACK,
    WELDINT_OR_FINAL,
    P2_REFIT,
    P2_FINAL_LAYER_VT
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
import {validatePreHeatInterpass} from "./TemperatureChecks";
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
    //commented out for now, in old code this check was P1 Only
    // if (currentRouting === P2_WELDROOT || currentRouting === P2_TACK || currentRouting === WELDINT_OR_FINAL) {
    //     await validatePreHeatInterpass(dispatch, userInfo, ersInfo, setWarnings, signatureNonStructuralForm, true, errorsAndWarnings)
    // }

}

export const validateP2 = (ersDetails: ErsDetails, ersInfo: ErsInfo, signatures: SignatureWithOQESAndFiller[], currentRouting: string, signatureType: string,
    oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean,
    requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[], errorsAndWarnings: ErrorsAndWarnings,
    userInfo: User, currentLayer: string) => {

    if(oqe.oqe === "FILLERS_COLLECTION" || oqe.oqe === "FILLER_MATERIAL_TYPE"){
        fillerMaterialChecks(ersDetails, oqe, errorsAndWarnings, setErrors, setWarnings, isSuper)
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


export const refitChecks = (signatureNonStructuralForm: RoutingTypeOqe[],  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {
    let isRefit = "";
    let newMaterialMemb1 = "";
    let newMaterialMemb2 = "";
    let vtMember1 = "";
    let vtMember2 = "";

    let oqe

    for (oqe of signatureNonStructuralForm) {
        if (oqe.oqe === "IS_THIS_REFIT") {
            isRefit = oqe.value;
        }
        else if (oqe.oqe === "NEW_MATERIAL_MEMBER1") {
            newMaterialMemb1 = oqe.value;
        }
        else if (oqe.oqe === "NEW_MATERIAL_MEMBER2") {
            newMaterialMemb2 = oqe.value;
        }
        else if (oqe.oqe === "5X_VT_PERF_MEMBER1") {
            vtMember1 = oqe.value;
        }
        else if (oqe.oqe === "5X_VT_PERF_MEMBER2") {
            vtMember2 = oqe.value;
        }
    }

    if (isRefit === "NO") {
        //Fitter Validation

        if (newMaterialMemb1 === "YES" || newMaterialMemb1 === "NO") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER1"]: `New material member 1 must be set to N/A if the joint was not previously tacked or welded` }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER1"]: `New material member 1 must be set to N/A if the joint was not previously tacked or welded` }));
            }
        }
        if (newMaterialMemb2 === "YES" || newMaterialMemb2 === "NO") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER2"]: "New material member 2 must be set to N/A if the joint was not previously tacked or welded" }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER2"]: "New material member 2 must be set to N/A if the joint was not previously tacked or welded" }));
            }
        }

        if (vtMember1 === "YES" || vtMember1 === "NO") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be set to N/A if the joint was not previously tacked or welded" }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be set to N/A if the joint was not previously tacked or welded" }));
            }
        }
        if (vtMember2 === "YES" || vtMember2 === "NO") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be set to N/A if the joint was not previously tacked or welded" }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be set to N/A if the joint was not previously tacked or welded" }));
            }
        }
    }
    else if (isRefit === "YES") {
        if (newMaterialMemb1 === "NO") {
            if (vtMember1 === "NO" || vtMember1 === "N/A") {
                //ERROR for having no 5xvt check with old material
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be performed before signing" }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be performed before signing" }));
                }
            }
        }
        if (newMaterialMemb2 === "NO") {
            if (vtMember2 === "NO" || vtMember2 === "N/A") {
                //ERROR for having no 5xvt check with old material
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be performed before signing" }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be performed before signing" }));
                }
            }
        }
        if (newMaterialMemb1 === "YES") {
            if (vtMember1 === "YES") {
                //ERROR for saying 5xvt check done with old material
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be set to N/A if it is new material" }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER1"]: "5XVT of member 1 must be set to N/A if it is new material" }));
                }
            }
        }
        if (newMaterialMemb2 === "YES") {
            if (vtMember2 === "YES") {
                //ERROR for saying 5xvt check done with old material
                if(isSuper){
                    errorsAndWarnings.warnings = true;
                    setWarnings((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be set to N/A if it is new material" }));
                }
                else{
                    errorsAndWarnings.errors = true;
                    setErrors((prev) => ({ ...prev, ["5X_VT_PERF_MEMBER2"]: "5XVT of member 2 must be set to N/A if it is new material" }));
                }
            }
        }
        if (newMaterialMemb1 === "N/A") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER1"]: "If the joint was previously tacked or welded you must answer if new material for member 1" }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER1"]: "If the joint was previously tacked or welded you must answer if new material for member 1" }));
            }
        }
        if (newMaterialMemb2 === "N/A") {
            if(isSuper){
                errorsAndWarnings.warnings = true;
                setWarnings((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER2"]: "If the joint was previously tacked or welded you must answer if new material for member 2" }));
            }
            else{
                errorsAndWarnings.errors = true;
                setErrors((prev) => ({ ...prev, ["NEW_MATERIAL_MEMBER2"]: "If the joint was previously tacked or welded you must answer if new material for member 2" }));
            }
        }
    }



}

//PMO1184 - Drop 3 this check is no longer needed since there is no longer a plug serial number oqe on FIT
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

//PMO1184 - Drop 3 this check is no longer needed since there is no longer a drawing rev oqe on FIT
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

