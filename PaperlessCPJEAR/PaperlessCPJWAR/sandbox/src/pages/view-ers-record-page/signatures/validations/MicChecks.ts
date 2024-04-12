import {DispatchType} from "../../../../redux/store";
import {ErsDetails, RoutingTypeOqe, User} from "../../../../model";
import {ErrorType, WarningType} from "../SignRoutingStepDrawer";
import {getCpjMic} from "../../../../redux/actions";
import {RequiredValidations} from "../../../../model/internal/Miscellaneous";
import {AUTHORIZATION_TABLE_MIC_VALIDATION, WARNING_KEYS} from "../../../../constants/Strings";

interface MicNumMicType {
    micNumber: string,
    micType: string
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

export async function micService (dispatch: DispatchType, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, micArray: MicNumMicType[]){
    let foundWarnings = false

    for(let i = 0; i<micArray.length; i++){
        const micNumber = micArray[i].micNumber
        const micMaterialType = micArray[i].micType

        try{
            if(micNumber && micMaterialType){
                const response = await dispatch(getCpjMic({ cancelTokenSource: null, forceRefresh: true }, micNumber))

                const materialDesign = response.data.materialnamedata.materialdesign;

                const specification = response.data.materialnamedata.specification;

                const remarks = response.data.materialnamedata.remarks;

                if(!(micMaterialType.trim() === specification ||
                    micMaterialType.trim() === materialDesign ||
                    micMaterialType.trim() === remarks)){

                    const message = `The material ${micMaterialType.trim()} for the MIC Number: ${micNumber.trim()} does not match the material in MQS`
                    foundWarnings = true
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
                }
            }

        }
        catch{
            if(micNumber) {
                const message = `The MIC Number: ${micNumber.trim()} does not exist in MQS`
                foundWarnings = true
                setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC(micNumber.trim())]: message }));
            }
        }
    }

    return foundWarnings
}

export const validateMicsP2 = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, signatureNonStructuralForm: RoutingTypeOqe[]) => {

    console.log("TESTING SIG FORM", signatureNonStructuralForm)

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

    foundWarnings = await micService(dispatch,setWarnings, micArray)

    return {errors: false, warnings: foundWarnings, superUserStop: false}
}

