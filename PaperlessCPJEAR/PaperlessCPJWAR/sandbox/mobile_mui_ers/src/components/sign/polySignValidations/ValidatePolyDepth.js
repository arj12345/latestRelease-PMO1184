import convertStringToNumber from "../../helpers/ConvertStringToNumber"

export default function validatePolyDepth(depth, number, bayData, errorMessages) {
    // debugger
    if (bayData && bayData !== undefined && bayData !== null && bayData.polyInstallReq && bayData.polyInstallReq.minNeutronShieldThickness1) {
        const depthnumber = convertStringToNumber(depth)
        if (depthnumber && depthnumber !== 0) {
            let designSpace = 0
            let minThickness = 0
            switch (convertStringToNumber(number)) {
                case 1:
                    designSpace = bayData.polyInstallReq.designSpace1
                    minThickness = bayData.polyInstallReq.minNeutronShieldThickness1
                    break
                case 2:
                    designSpace = bayData.polyInstallReq.designSpace2
                    minThickness = bayData.polyInstallReq.minNeutronShieldThickness2
                    break
                case 3:
                    designSpace = bayData.polyInstallReq.designSpace3
                    minThickness = bayData.polyInstallReq.minNeutronShieldThickness3
                    break
            }
            if (depthnumber < convertStringToNumber(minThickness)) {
                errorMessages.current.push("The entered depth for depth " + number + " cannot be less than the minimum required thickness. The minimum required thickness is " + minThickness)
            }
            if (depthnumber > convertStringToNumber(designSpace)) {
                errorMessages.current.push("The entered depth for depth " + number + " cannot be greater than the design space. The max design space is " + designSpace)
            }
        }

    }
    else {
        errorMessages.current.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
    }
}