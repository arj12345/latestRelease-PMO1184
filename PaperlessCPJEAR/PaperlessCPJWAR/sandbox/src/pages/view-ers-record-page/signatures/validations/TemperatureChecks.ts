import { ErsInfo, RoutingTypeOqe, User } from "../../../../model"
import {biMetallicValidation, getCpjTemperatures} from "../../../../redux/actions"
import { DispatchType } from "../../../../redux/store"
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer"
import {WARNING_KEYS} from "../../../../constants/Strings";


//Reference CGOLDM-2001 for mor detailed requirements
export const validatePreHeatInterpass = async (dispatch: DispatchType, ersInfo: ErsInfo, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, techSheet: string) => {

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

//PMO-1184 Drop 3 New check for when a bi-metallic tech sheet is selected. We then verify using our new web service we created rather than calling the dxc temperature service
export const validateBiMetallicPreHeat = async (dispatch: DispatchType, ersInfo: ErsInfo, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, techSheet: string) => {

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
            const preHeat1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_1")?.value;

            const preHeat2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_2")?.value;

            const jiMaterial1 = ersInfo?.ufMatlType1

            const jiMaterial2 = ersInfo?.ufMatlType2;

            // Whichever thickest dim oqe is filled out is the one that gets used, does not matter if we are validate pre heat part 1 or part 2
            const thickestDim = thickestDim1 || thickestDim2

            const jointType = ersInfo?.jointType

            // call the service to validate against pre-heat 1
            await biMetallicServiceCall(dispatch, setErrors, errorsAndWarnings, techSheet, thickestDim, preHeat1, jiMaterial1, jointType, 1)

            // if we have pre-heat 2 call the service again to validate against that value
            if(preHeat2){
                await biMetallicServiceCall(dispatch, setErrors, errorsAndWarnings, techSheet, thickestDim, preHeat2, jiMaterial2, jointType, 2)
            }


        }
    }
    catch {
        setErrors((prev) => ({...prev, ["PRE_HEAT_1"]: "Errors validating Preheat temperatures."}));
        errorsAndWarnings.errors = true
    }
}

export const biMetallicServiceCall = async (dispatch: DispatchType, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, errorsAndWarnings: ErrorsAndWarnings, techSheet: string, thickestDim: string, preHeat: string, jiMaterial: string, jointType: string, preHeatNumber: number) => {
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

    if (isValid.startsWith("Validation Failed")) {
        if (preHeatNumber === 1) {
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

