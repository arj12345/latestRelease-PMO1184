import convertStringToNumber from "../../helpers/ConvertStringToNumber"

export default function validateNumberOfWasherLayers(layers, washerLayer, bayData, errorMessages) {
    if (bayData && bayData !== undefined && bayData !== null && bayData.polyInstallReq && bayData.polyInstallReq.washerLayers1) {
        let numberOfWasherLayers = 0
        for (let i = 0; i < layers.length; i++) {
            if (layers[i].washer === "YES") {
                numberOfWasherLayers++
            }
        }
        if (washerLayer) {
            numberOfWasherLayers++
        }

        const washerLayers1 = convertStringToNumber(bayData.polyInstallReq.washerLayers1) === undefined ? 0 : convertStringToNumber(bayData.polyInstallReq.washerLayers1)
        const washerLayers2 = convertStringToNumber(bayData.polyInstallReq.washerLayers2) === undefined ? 0 : convertStringToNumber(bayData.polyInstallReq.washerLayers2)
        const washerLayers3 = convertStringToNumber(bayData.polyInstallReq.washerLayers3) === undefined ? 0 : convertStringToNumber(bayData.polyInstallReq.washerLayers3)

        const maxWasherLayers = Math.max(washerLayers1, washerLayers2, washerLayers3)

        if (numberOfWasherLayers > maxWasherLayers) {
            errorMessages.current.push("Too many washer layers have been added. The maximum number of washer layers is " + maxWasherLayers + ".")
        }
        else if (numberOfWasherLayers < maxWasherLayers) {
            errorMessages.current.push("Not enough washer layers have been added. The minimum number of washer layers is " + maxWasherLayers + ".")
        }

    }
    else {
        errorMessages.current.push("The Bay Design Data has not loaded properly. Sign unavailable at this time.")
    }
}