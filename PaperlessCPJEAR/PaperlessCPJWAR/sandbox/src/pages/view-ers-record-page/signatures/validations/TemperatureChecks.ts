import { ErsInfo, RoutingTypeOqe, User } from "../../../../model"
import { getCpjTemperatures } from "../../../../redux/actions"
import { DispatchType } from "../../../../redux/store"
import { ErrorType } from "../SignRoutingStepDrawer"


//Reference CGOLDM-2001 for mor detailed requirements
export const validatePreHeatInterpass = async (dispatch: DispatchType, userInfo: User, ersInfo: ErsInfo, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean) => {

    let errorMessage: string = ""

    try {
        const techSheet = signatureNonStructuralForm.find(oqe => oqe.oqe === "TECH_SHEET")?.value
        const preHeat1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_1")?.value
        const preHeat2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "PRE_HEAT_2")?.value
        const interpass1 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_1")?.value
        const interpass2 = signatureNonStructuralForm.find(oqe => oqe.oqe === "INTERPASS_2")?.value

        const thickness2 = ersInfo?.thickness2;

        const response = await dispatch(getCpjTemperatures({ cancelTokenSource: null, forceRefresh: true }, techSheet, thickness2))

        const tempsToCheckAgainst = response.temperatures;

        if (tempsToCheckAgainst) {

            if (preHeat1) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(t.preheatMin) === parseInt(preHeat1))) {
                    setErrors((prev) => ({ ...prev, "PRE_HEAT_1": "Invalid Pre-Heat 1 Temperature" }));
                }
            }

            if (preHeat2) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { preheatMin: string }) => parseInt(t.preheatMin) === parseInt(preHeat2))) {
                    setErrors((prev) => ({ ...prev, "PRE_HEAT_2": "Invalid Pre-Heat 2 Temperature" }));
                }
            }

            if (interpass1) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(t.interpassMax) === parseInt(interpass1))) {
                    setErrors((prev) => ({ ...prev, "INTERPASS_1": "Invalid Interpass 1 Temperature" }));
                }
            }

            if (interpass2) {//If undefined then oqe is not required so no need to check for errors
                if (!tempsToCheckAgainst.find((t: { interpassMax: string }) => parseInt(t.interpassMax) === parseInt(interpass2))) {
                    setErrors((prev) => ({ ...prev, "INTERPASS_2": "Invalid Interpass 2 Temperature" }));
                }
            }
        }
        else {
            errorMessage = `No valid preheat/interpass temperatures were found for ${techSheet} (Technique Sheet)`
            setErrors((prev) => ({ ...prev, "PRE_HEAT_1": errorMessage }));
            setErrors((prev) => ({ ...prev, "INTERPASS_1": errorMessage }));
        }
    }
    catch {
        errorMessage = "Errors validating Preheat and Interpass temperatures."
    }

    return errorMessage;
}
