import {DispatchType} from "../../../../redux/store";
import {ErsDetails, RoutingTypeOqe, User} from "../../../../model";
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer";
import {getCpjMic, getMakeFromNN} from "../../../../redux/actions";
import {Override, RequiredValidations} from "../../../../model/internal/Miscellaneous";
import {AUTHORIZATION_TABLE_MIC_VALIDATION, P1_FIT, WARNING_KEYS} from "../../../../constants/Strings";
import {checkForMicPart1Override, checkForMicPart2Override} from "../../../../utils/overrides";
import {getFillersName} from "../../../../utils/signatures";
import {isSuperUser} from "../utils";
import ts from "typescript/lib/tsserverlibrary";
import Errors = ts.server.Errors;

interface MicNumMicType {
    micNumber: string,
    micType: string
}

interface MicNumMicTypeRMR extends MicNumMicType{
    rmrNum: string
    gfeNavyValue: string
    oqeName: string
    dypn?: string
}

export const micValidationRequired = (requiredValidations: RequiredValidations[]) => {

    let micValidationRequired = false;

    requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

        if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

            const validationsList = JSON.parse(rv.validationChecks).validations

            validationsList && validationsList.forEach((vdl: string) => {
                console.log(vdl)
                if (vdl === AUTHORIZATION_TABLE_MIC_VALIDATION.MIC) {
                    micValidationRequired = true
                }
            })
        }
    })

    return micValidationRequired;
};

export async function micService (dispatch: DispatchType, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, micArray: MicNumMicType[], errorsAndWarnings: ErrorsAndWarnings){

    for(let i = 0; i<micArray.length; i++){
        const micNumber = micArray[i].micNumber
        const micMaterialType = micArray[i].micType

        try{
            if(micNumber && micMaterialType){
                const response = await dispatch(getCpjMic({ cancelTokenSource: null, forceRefresh: true }, micNumber))

                const materialDesign = response?.data?.materialnamedata?.materialdesign;

                const specification = response?.data?.materialnamedata?.specification;

                const remarks = response?.data?.materialnamedata?.remarks;

                if(!(micMaterialType.trim() === specification ||
                    micMaterialType.trim() === materialDesign ||
                    micMaterialType.trim() === remarks)){

                    const message = `The material ${micMaterialType.trim()} for the MIC Number: ${micNumber.trim()} does not match the material in MQS`
                    errorsAndWarnings.warnings = true
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
                }
            }

        }
        catch{
            if(micNumber) {
                const message = `The MIC Number: ${micNumber.trim()} does not exist in MQS`
                errorsAndWarnings.warnings = true
                setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
            }
        }
    }
}

export async function micServiceRMR (dispatch: DispatchType, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,  micArray: MicNumMicTypeRMR[], hull: string, currentRouting: string, isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings){
    for(let i = 0; i<micArray.length; i++){
        const micNumber = micArray[i].micNumber
        const micMaterialType = micArray[i].micType
        const rmrNum = micArray[i].rmrNum
        const gfeNavyValue = micArray[i].gfeNavyValue
        const oqeName = micArray[i].oqeName
        const dypn = micArray[i].dypn
        let mfnnResponse
        let mfnnError: any

        if(currentRouting === P1_FIT && dypn){
            try{
                mfnnResponse = await dispatch(getMakeFromNN({ cancelTokenSource: null, forceRefresh: true }, hull, dypn))
            }
            catch (error: any){
                mfnnError = error
            }
        }

        try{
            if(micNumber){
                const response = await dispatch(getCpjMic({ cancelTokenSource: null, forceRefresh: true }, micNumber))

                const materialDesign = response?.data?.materialnamedata?.materialdesign;

                const specification = response?.data?.materialnamedata?.specification;

                const remarks = response?.data?.materialnamedata?.remarks;

                const holdStatus = response?.data?.materialnamedata?.holdStatus;


                // if the hold status is H or R and there is no RMR number
                if((holdStatus?.trim() === "H" || holdStatus?.trim() === "R") && !rmrNum){
                    setErrors((prev) => ({ ...prev, [oqeName]: `MIC Number ${micNumber} has the status of ${holdStatus?.trim() === "H" ? "ON HOLD" : holdStatus?.trim() === "R" ? "REJECTED" : ""}. Please enter an RMR Number to proceed.`}));
                    errorsAndWarnings.errors = true
                    errorsAndWarnings.superUserStop = true
                    continue
                }
                // if there is no hold status, OR the hold status is not H and the user entered an RMR Num
                else if((!holdStatus || (holdStatus?.trim() !== "H") || (holdStatus?.trim() !== "R")) && rmrNum){
                    setErrors((prev) => ({ ...prev, [oqeName]: `Mic Number ${micNumber} is not on hold or rejected. Please remove the RMR number to proceed.`}));
                    errorsAndWarnings.errors = true
                    errorsAndWarnings.superUserStop = true
                    continue
                }

                if(gfeNavyValue && gfeNavyValue === "YES"){
                    setErrors((prev) => ({ ...prev, [oqeName]: `MIC Number ${micNumber} exists in MQS, you won't be able to proceed while the GFE/NAVY/VENDOR OQE is set to Yes.`}));
                    errorsAndWarnings.errors = true
                    errorsAndWarnings.superUserStop = true
                    continue
                }


                if(currentRouting === P1_FIT){
                    if(mfnnResponse){
                        const makeFromPartNum = mfnnResponse?.data?.nounnamedata?.part?.toUpperCase();
                        const mqsPartNum = response?.data?.materialnamedata?.partnumber?.toUpperCase();

                        if(makeFromPartNum !== mqsPartNum){
                            if(isSuper) {
                                setWarnings((prev) => ({ ...prev, [oqeName]: `MQS part number ${mqsPartNum} does not match Make From part number ${makeFromPartNum}`}));
                                errorsAndWarnings.warnings = true
                            }
                            else{
                                setErrors((prev) => ({ ...prev, [oqeName]: `MQS part number ${mqsPartNum} does not match Make From part number ${makeFromPartNum}`}));
                                errorsAndWarnings.errors = true
                            }

                            continue
                        }
                    }
                    else{
                        const statusCode = mfnnError?.status
                        //MFNN service call succeeded, but did not return a "Success" status, we map 200 "Failed" to 400 in jankServiceAdapter
                        if(statusCode == 400){
                            if(isSuper) {
                                setWarnings((prev) => ({ ...prev, [oqeName]: `The MIC Number: ${micNumber} for Part ${dypn} does not exist in MQS`}));
                                errorsAndWarnings.warnings = true
                            }
                            else{
                                setErrors((prev) => ({ ...prev, [oqeName]: `The MIC Number: ${micNumber} for Part ${dypn} does not exist in MQS`}));
                                errorsAndWarnings.errors = true
                            }

                            continue
                        }
                        //MFNN service call failed
                        else{
                            if(isSuper){
                                setWarnings((prev) => ({ ...prev, [oqeName]: `Number validation with MQS and DYPN Make From failed for part ${dypn} with network or server error: ${mfnnError?.response?.data?.message || mfnnError?.message || "Unknown Error"}`}));
                                errorsAndWarnings.warnings = true
                            }
                            else{
                                setErrors((prev) => ({ ...prev, [oqeName]: `Number validation with MQS and DYPN Make From failed for part ${dypn} with network or server error: ${mfnnError?.response?.data?.message || mfnnError?.message || "Unknown Error"}`}));
                                errorsAndWarnings.errors = true
                            }
                            continue
                        }
                    }
                }
                else{
                   if(micMaterialType && !(micMaterialType.trim() === specification ||
                        micMaterialType.trim() === materialDesign ||
                        micMaterialType.trim() === remarks)){

                        const message = `The material ${micMaterialType.trim()} for the MIC Number: ${micNumber.trim()} does not match the material in MQS`
                        errorsAndWarnings.warnings = true
                        setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
                    }
                }
            }

        }
        catch{
            if(micNumber) {
                if(gfeNavyValue && gfeNavyValue === "NO"){
                    setErrors((prev) => ({ ...prev, [oqeName]: `MIC Number ${micNumber} doesn't exist in MQS, you won't be able to proceed unless the GFE/NAVY/VENDOR OQE is set to Yes.
`}));
                    errorsAndWarnings.errors = true
                    errorsAndWarnings.superUserStop = true
                    continue
                }
                else{
                    const message = `The MIC Number: ${micNumber.trim()} does not exist in MQS`
                    errorsAndWarnings.warnings = true
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
                }

                // if the mic was not found and the user entered an RMR Num
                if(rmrNum){
                    setErrors((prev) => ({ ...prev, [oqeName]: `Mic Number ${micNumber} doesn't exists in MQS and therefore can't be On Hold or Rejected. Please remove RMR Number to proceed.`}));
                    errorsAndWarnings.errors = true
                    errorsAndWarnings.superUserStop = true
                    continue
                }


            }
        }
    }
}

export const validateMicsP1 = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], currentRouting: string, overrides: Override[], isSuper: boolean, errorsAndWarnings: ErrorsAndWarnings) => {

    const hull = ersDetails.hull
    const part1 = ersDetails.Info?.part1
    const part2 = ersDetails.Info?.part2

    const fillersCollection = signatureNonStructuralForm.find((oqe) => oqe.oqe === "FILLERS_COLLECTION")

    const micNumber = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MIC" || oqe.oqe === "PART_1_MIC")
    const micMaterialType = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MATERIAL_TYPE")
    const micRmr = signatureNonStructuralForm.find((oqe) => oqe.oqe === "RMR_NUM" || oqe.oqe === "PART_1_RMR_NUM")
    const micNotRecorded = signatureNonStructuralForm.find((oqe) => oqe.oqe === "NOT_RECORDED_MQS" || oqe.oqe === "PART_1_NOT_RECORDED_MQS")

    const micNumber2 = signatureNonStructuralForm.find((oqe) => oqe.oqe === "PART_2_MIC")
    const micRmr2 = signatureNonStructuralForm.find((oqe) => oqe.oqe === "PART_2_RMR_NUM")
    const micNotRecorded2 = signatureNonStructuralForm.find((oqe) => oqe.oqe === "PART_2_NOT_RECORDED_MQS")


    const micArray: MicNumMicTypeRMR[] = []

    if(fillersCollection?.value){
        const fillersCollectionValues = Object.values(fillersCollection?.value)

        fillersCollectionValues.forEach((filler: any) => {
            const micNumberValue = filler.FillerMic
            const micMaterialTypeValue = filler.FillerMatType
            const micRmrValue = filler.FillerRmrNum
            const micNotRecordedValue = filler.FillerNotRecordedMQS

            if(micNumberValue && micMaterialTypeValue){
                micArray.push({micNumber: micNumberValue, micType: micMaterialTypeValue, rmrNum: micRmrValue, gfeNavyValue: micNotRecordedValue, oqeName: getFillersName(filler.Counter)})
            }
        })

    }
    if(micNumber && micMaterialType || (currentRouting === P1_FIT && micNumber)){
        const micNumberValue = micNumber?.value
        const micMaterialTypeValue = micMaterialType?.value || ""
        const micRmrValue = micRmr?.value
        const micNotRecordedValue = micNotRecorded?.value

        if(micNumberValue && micMaterialTypeValue || (currentRouting === P1_FIT && micNumberValue)){
            if(currentRouting !== P1_FIT || (currentRouting === P1_FIT && !checkForMicPart1Override(userInfo.badge, overrides))){
                micArray.push({micNumber: micNumberValue, micType: micMaterialTypeValue, rmrNum: micRmrValue, gfeNavyValue: micNotRecordedValue, oqeName: micNumber.oqe, dypn: part1})
            }

        }
    }
    if(micNumber2){
        const micNumberValue = micNumber2?.value
        const micRmrValue = micRmr2?.value
        const micNotRecordedValue = micNotRecorded2?.value

        if(micNumberValue){
            if(!checkForMicPart2Override(userInfo.badge, overrides)) {
                micArray.push({
                    micNumber: micNumberValue,
                    micType: "",
                    rmrNum: micRmrValue,
                    gfeNavyValue: micNotRecordedValue,
                    oqeName: micNumber2.oqe,
                    dypn: part2
                })
            }
        }
    }

    await micServiceRMR(dispatch,setWarnings, setErrors, micArray, hull, currentRouting, isSuper, errorsAndWarnings)

}

export const validateMicsP2 = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, signatureNonStructuralForm: RoutingTypeOqe[], errorsAndWarnings: ErrorsAndWarnings) => {

    let foundWarnings = false

    const fillersCollection = signatureNonStructuralForm.find((oqe) => oqe.oqe === "FILLERS_COLLECTION")

    const micNumber = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MIC")
    const micMaterialType = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MATERIAL_TYPE")

    const micArray: MicNumMicType[] = []

    if(fillersCollection?.value){
        const fillersCollectionValues = Object.values(fillersCollection?.value)

        fillersCollectionValues.forEach((filler: any) => {
            const micNumberValue = filler.FillerMic
            const micMaterialTypeValue = filler.FillerMatType

            if(micNumberValue && micMaterialTypeValue){
                micArray.push({micNumber: micNumberValue, micType: micMaterialTypeValue})
            }
        })

    }
    if(micNumber && micMaterialType){
        const micNumberValue = micNumber?.value
        const micMaterialTypeValue = micMaterialType?.value

        if(micNumberValue && micMaterialTypeValue){
            micArray.push({micNumber: micNumberValue, micType: micMaterialTypeValue})
        }

    }


    await micService(dispatch,setWarnings, micArray, errorsAndWarnings)
}

