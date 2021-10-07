export default function validateTotalThickness(overallThickness, bayData, errorMessages) {
    debugger
    const minThicknessT1 = bayData.polyInstallReq.minNeutronShieldThickness1
    const minThicknessT2 = bayData.polyInstallReq.minNeutronShieldThickness2
    const minThicknessT3 = bayData.polyInstallReq.minNeutronShieldThickness3

    const overallThicknessT1 = overallThickness.T1Total
    const overallThicknessT2 = overallThickness.T2Total
    const overallThicknessT3 = overallThickness.T3Total

    if (overallThicknessT1 < minThicknessT1 && overallThicknessT2 < minThicknessT2 && overallThicknessT3 < minThicknessT3) {
        errorMessages.current.push("The Minimum Neutron Shield Thickness has not been met for T1, T2, or T3")
    }
}