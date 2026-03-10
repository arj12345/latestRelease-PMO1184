import { ErsInfo, RoutingTypeOqe, User } from "../../../../model"
import {biMetallicValidation, getCpjTemperatures} from "../../../../redux/actions"
import { DispatchType } from "../../../../redux/store"
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer"
import {WARNING_KEYS} from "../../../../constants/Strings";


//Reference CGOLDM-2001 for mor detailed requirements
export const validatePreHeatInterpass = async (dispatch: DispatchType, userInfo: User, ersInfo: ErsInfo, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, techSheet: string) => {

    try {
        const preHeat1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_1")?.value
        const preHeat2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_2")?.value
        const interpass1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_1")?.value
        const interpass2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_2")?.value

        const thickness2 = ersInfo?.thickness2;

        //Below is a force test for edge case where string vs number interpassMax":"UNLI"
        // /rest/cpj/temperatures/S01A08/00.147/
        // const response = await dispatch(getCpjTemperatures({ cancelTokenSource: null, forceRefresh: true }, "S01A08", "00.147"))

        const response = await dispatch(getCpjTemperatures({ cancelTokenSource: null, forceRefresh: true }, techSheet, thickness2))

        const tempsToCheckAgainst = response.temperatures;

        if (tempsToCheckAgainst) {
            if (preHeat1) {//If undefined then oqe is not required so no need to check for errors
                if (tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(preHeat1) < parseInt(t.preheatMin))) {
                    setErrors((prev) => ({...prev, ["PRE_HEAT_1"]: "The pre-heat temperature entered for part 1 is less than allowable per the selected weld technique sheet. Please verify the pre-heat temperature and alert Supervision of the issue prior to proceeding."}));
                    errorsAndWarnings.errors = true
                }
            }

            if (preHeat2) {//If undefined then oqe is not required so no need to check for errors
                if (tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(preHeat2) < parseInt(t.preheatMin))) {
                    setErrors((prev) => ({...prev, ["PRE_HEAT_2"]: "The pre-heat temperature entered for part 2 is less than allowable per the selected weld technique sheet. Please verify the pre-heat temperature and alert Supervision of the issue prior to proceeding."}));
                    errorsAndWarnings.errors = true
                }
            }

            if (interpass1) {//If undefined then oqe is not required so no need to check for errors
                if (tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(interpass1) > parseInt(t.interpassMax))) {
                    setErrors((prev) => ({...prev, ["INTERPASS_1"]: "The interpass temperature entered for part 1 is greater than allowable per the selected weld technique sheet. Please verify the interpass temperature and alert Supervision of the issue prior to proceeding."}));
                    errorsAndWarnings.errors = true
                }
            }

            if (interpass2) {//If undefined then oqe is not required so no need to check for errors
                if (tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(interpass2) > parseInt(t.interpassMax))) {
                    setErrors((prev) => ({...prev, ["INTERPASS_2"]: "The interpass temperature entered for part 2 is greater than allowable per the selected weld technique sheet. Please verify the interpass temperature and alert Supervision of the issue prior to proceeding."}));
                    errorsAndWarnings.errors = true
                }
            }
        }
        else {
            setErrors((prev) => ({...prev, ["TECH_SHEET_USED"]: "No valid preheat/interpass temperatures were found for Technique Sheet: ${techSheet}"}));
            errorsAndWarnings.errors = true
        }
    }
    catch {
        setErrors((prev) => ({...prev, ["TECH_SHEET_USED"]: "Errors validating Preheat and Interpass temperatures."}));
        errorsAndWarnings.errors = true
    }
}

export const validateBiMetallicPreHeat = async (dispatch: DispatchType, userInfo: User, ersInfo: ErsInfo, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, techSheet: string) => {

    try {

        const thickestDim1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "THICKESS_MEM_1")?.value
        const thickestDim2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "THICKESS_MEM_2")?.value

        if (thickestDim1 && thickestDim2) {
            setErrors((prev) => ({
                ...prev,
                ["THICKESS_MEM_1"]: "Only 1 of the 'Thickest dim mem' oqes can be filled out."
            }));
            errorsAndWarnings.errors = true
        } else if (!thickestDim1 && !thickestDim2) {
            setErrors((prev) => ({
                ...prev,
                ["THICKESS_MEM_1"]: "You must fill out at least one of the 'Thickest dim mem' oqes."
            }));
            errorsAndWarnings.errors = true
        } else {
            const preHeat = thickestDim1 ? signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_1")?.value : signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_2")?.value;

            let jiMaterial = thickestDim1 ? ersInfo?.ufMatlType1 : ersInfo?.ufMatlType2;

            const thickestDim = thickestDim1 || thickestDim2

            let jointType = ersInfo?.jointType

            //This should never happen, but on the off chance joint type or jiMaterial are empty we will make them a space so the service will not crash
            if(!jointType){
                jointType = " "
            }
            if(!jiMaterial){
                jiMaterial = " "
            }

            const response = await dispatch(biMetallicValidation({
                cancelTokenSource: null,
                forceRefresh: true
            }, techSheet, thickestDim, preHeat, jiMaterial, jointType))

            const isValid = response

            if (isValid === "Validation Failed") {
                if (thickestDim1) {
                    setErrors((prev) => ({
                        ...prev,
                        ["PRE_HEAT_1"]: "The pre-heat temperature entered for part 1 is less than allowable per the selected weld technique sheet. Please verify the pre-heat temperature and alert Supervision of the issue prior to proceeding."
                    }));
                    errorsAndWarnings.errors = true
                } else {
                    setErrors((prev) => ({
                        ...prev,
                        ["PRE_HEAT_2"]: "The pre-heat temperature entered for part 2 is less than allowable per the selected weld technique sheet. Please verify the pre-heat temperature and alert Supervision of the issue prior to proceeding."
                    }));
                    errorsAndWarnings.errors = true
                }

            }
        }
    }
    catch {
        setErrors((prev) => ({...prev, ["PRE_HEAT_1"]: "Errors validating Preheat temperatures."}));
        errorsAndWarnings.errors = true
    }
}
