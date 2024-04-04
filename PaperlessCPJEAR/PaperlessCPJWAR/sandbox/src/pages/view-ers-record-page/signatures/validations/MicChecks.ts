import {DispatchType} from "../../../../redux/store";
import {ErsDetails, RoutingTypeOqe, User} from "../../../../model";
import {ErrorType, WarningType} from "../SignRoutingStepDrawer";
import {getCpjMic} from "../../../../redux/actions";
import {RequiredValidations} from "../../../../model/internal/Miscellaneous";
import {AUTHORIZATION_TABLE_MIC_VALIDATION, WARNING_KEYS} from "../../../../constants/Strings";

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

export const validateMicsP2 = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, signatureNonStructuralForm: RoutingTypeOqe[]) => {

    let foundWarnings = false
    const micNumber = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MIC")
    const micMaterialType = signatureNonStructuralForm.find((oqe) => oqe.oqe === "INSERT_MATERIAL_TYPE")

    try{
        if(micNumber?.value && micMaterialType?.value){
            const response = await dispatch(getCpjMic({ cancelTokenSource: null, forceRefresh: true }, micNumber.value))

            const materialDesign = response.data.materialnamedata.materialdesign;

            const specification = response.data.materialnamedata.specification;

            const remarks = response.data.materialnamedata.remarks;

            if(!(micMaterialType.value.trim() === specification ||
                micMaterialType.value.trim() === materialDesign ||
                micMaterialType.value.trim() === remarks)){

                const message = `The material ${micMaterialType.value.trim()} for the MIC Number: ${micNumber.value.trim()} does not match the material in MQS`
                foundWarnings = true
                setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC()]: message }));
            }
        }

    }
    catch{
        if(micNumber?.value) {
            const message = `The MIC Number: ${micNumber.value.trim()} does not exist in MQS`
            foundWarnings = true
            setWarnings((prev) => ({ ...prev, [WARNING_KEYS.MIC()]: message }));
        }
    }

    return {errors: false, warnings: foundWarnings, superUserStop: false}
}