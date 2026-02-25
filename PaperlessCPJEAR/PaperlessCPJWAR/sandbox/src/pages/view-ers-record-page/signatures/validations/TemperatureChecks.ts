import { ErsInfo, RoutingTypeOqe, User } from "../../../../model"
import { getCpjTemperatures } from "../../../../redux/actions"
import { DispatchType } from "../../../../redux/store"
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer"
import {WARNING_KEYS} from "../../../../constants/Strings";


//Reference CGOLDM-2001 for mor detailed requirements
export const validatePreHeatInterpass = async (dispatch: DispatchType, userInfo: User, ersInfo: ErsInfo, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings) => {

    let warningMessage: string = ""

    try {
        const techSheetAndRev = signatureNonStructuralForm.find(oqe => oqe.oqe === "TECH_SHEET_USED")?.value
        const preHeat1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_1")?.value
        const preHeat2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_2")?.value
        const interpass1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_1")?.value
        const interpass2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_2")?.value

        //techSheetAndRev is formatted "Y09A02 - Rev A" so we will split these grab the value at the first index and that will give us just the tech sheet
        const techSheet = techSheetAndRev ? techSheetAndRev.split("-").at(0).trim() : ""

        const thickness2 = ersInfo?.thickness2;

        //Below is a force test for edge case where string vs number interpassMax":"UNLI"
        // /rest/cpj/temperatures/S01A08/00.147/
        // const response = await dispatch(getCpjTemperatures({ cancelTokenSource: null, forceRefresh: true }, "S01A08", "00.147"))

        const response = await dispatch(getCpjTemperatures({ cancelTokenSource: null, forceRefresh: true }, techSheet, thickness2))

        const tempsToCheckAgainst = response.temperatures;

        if (tempsToCheckAgainst) {
            if (preHeat1) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(t.preheatMin) === parseInt(preHeat1))) {
                    warningMessage = `Pre-Heat 1 Temperature of ${preHeat1} is invalid`
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.TEMPERATURE_WARNING("PRE_HEAT_1")]: warningMessage }));
                }
            }

            if (preHeat2) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(t.preheatMin) === parseInt(preHeat2))) {
                    warningMessage = `Pre-Heat 2 Temperature of ${preHeat2} is invalid`
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.TEMPERATURE_WARNING("PRE_HEAT_2")]: warningMessage }));
                }
            }

            if (interpass1) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(t.interpassMax) === parseInt(interpass1))) {
                    warningMessage = `Interpass 1 Temperature of ${interpass1} is invalid`
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.TEMPERATURE_WARNING("INTERPASS_1")]:  warningMessage}));
                }
            }

            if (interpass2) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(t.interpassMax) === parseInt(interpass2))) {
                    warningMessage = `Interpass 2 Temperature of ${interpass2} is invalid`
                    setWarnings((prev) => ({ ...prev, [WARNING_KEYS.TEMPERATURE_WARNING("INTERPASS_2")]: warningMessage }));
                }
            }
        }
        else {
            warningMessage = `No valid preheat/interpass temperatures were found for Technique Sheet: ${techSheet}`
            setWarnings((prev) => ({ ...prev, [WARNING_KEYS.TEMPERATURE_WARNING("No Valid Preheat or Interpass")]: warningMessage }));

        }
    }
    catch {
        warningMessage = "Errors validating Preheat and Interpass temperatures."
    }

    errorsAndWarnings.warnings = !!warningMessage
}
