import convertStringToNumber from "../../helpers/ConvertStringToNumber"

export default function validateLayerMaxThickness(overallThickness,thickness1, thickness2, thickness3, bayData, errorMessages) {
    if (bayData && bayData !== undefined && bayData !== null && bayData.polyInstallReq && bayData.polyInstallReq.designSpace1) {
        const maxThicknessT1 = convertStringToNumber(bayData.polyInstallReq.designSpace1)
        const maxThicknessT2 = convertStringToNumber(bayData.polyInstallReq.designSpace2)
        const maxThicknessT3 = convertStringToNumber(bayData.polyInstallReq.designSpace3)

        const overallThicknessT1 = overallThickness.T1Float + thickness1
        const overallThicknessT2 = overallThickness.T2Float + thickness2
        const overallThicknessT3 = overallThickness.T3Float + thickness3

        if (overallThicknessT1 > maxThicknessT1) {
            errorMessages.current.push("The maximum thickness for T1 has been exceeded. The maximum design space is " + maxThicknessT1)
        }
        if (overallThicknessT2 > maxThicknessT2) {
            errorMessages.current.push("The maximum thickness for T2 has been exceeded. The maximum design space is " + maxThicknessT2)
        }
        if (overallThicknessT3 > maxThicknessT3) {
            errorMessages.current.push("The maximum thickness for T3 has been exceeded. The maximum design space is " + maxThicknessT3)
        }
    }
    else {
        errorMessages.current.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
    }
}