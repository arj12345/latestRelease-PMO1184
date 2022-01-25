import convertStringToNumber from "../../helpers/ConvertStringToNumber"

export default function validateTotalThickness(overallThickness, bayData, errorMessages) {
    if (bayData && bayData !== undefined && bayData !== null && bayData.polyInstallReq && bayData.polyInstallReq.minNeutronShieldThickness1) {
        const minThicknessT1 = convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness1)
        const minThicknessT2 = convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness2)
        const minThicknessT3 = convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness3)

        const overallThicknessT1 = overallThickness.T1Float
        const overallThicknessT2 = overallThickness.T2Float
        const overallThicknessT3 = overallThickness.T3Float

        if (overallThicknessT1 < minThicknessT1 && overallThicknessT2 < minThicknessT2 && overallThicknessT3 < minThicknessT3) {
            errorMessages.current.push("The Minimum Neutron Shield Thickness has not been met for T1, T2, or T3")
        }
    }
    else {
        errorMessages.current.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
    }
}