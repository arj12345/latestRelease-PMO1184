import convertStringToNumber from "../../helpers/ConvertStringToNumber"

export default function validateTotalThickness(overallThickness, bayData, errorMessages,t1,t2,t3) {
    if (bayData && bayData !== undefined && bayData !== null && bayData.polyInstallReq && bayData.polyInstallReq.minNeutronShieldThickness1) {
        const minThicknessT1 = bayData.polyInstallReq.minNeutronShieldThickness1&&convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness1).toFixed(4)
        const minThicknessT2 = bayData.polyInstallReq.minNeutronShieldThickness2&&convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness2).toFixed(4)
        const minThicknessT3 = bayData.polyInstallReq.minNeutronShieldThickness2&&convertStringToNumber(bayData.polyInstallReq.minNeutronShieldThickness3).toFixed(4)

        const overallThicknessT1 = (overallThickness.T1Float+t1).toFixed(4)
        const overallThicknessT2 = (overallThickness.T2Float+t2).toFixed(4)
        const overallThicknessT3 = (overallThickness.T3Float+t3).toFixed(4)

        if (overallThicknessT1 < minThicknessT1) {
            errorMessages.current.push("The Minimum Neutron Shield Thickness has not been met for T1")
        }
        if (overallThicknessT2 < minThicknessT2) {
            errorMessages.current.push("The Minimum Neutron Shield Thickness has not been met for T2")
        }
        if (overallThicknessT3 < minThicknessT3) {
            errorMessages.current.push("The Minimum Neutron Shield Thickness has not been met for T3")
        }
    }
    else {
        errorMessages.current.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
    }
}