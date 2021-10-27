import { POLY_LAYER } from "../../../Constants";

export default function nqciChecks(signatures, signOQEData, errors, warnings) {
    let HDPE = false
    let V = false
    let Bead = false
    let allowProgression = true

    if (signatures) {
        for (let i = 0; i < signatures.length; i++) {
            const signature = signatures[i].signature
            if (signature.signType === "S" && signature.kicked !== "K" && signature.routingType === POLY_LAYER) {
                const oqes = signatures[i].oqes
                for (let j = 0; j < oqes.length; j++) {
                    if (oqes[j].id.name === "POLY_TYPE") {
                        switch (oqes[j].value) {
                            case "HDPE":
                                HDPE = true
                                break
                            case "V":
                                V = true
                                break
                            case "BEAD":
                                Bead = true
                                break
                        }
                    }
                }
            }
        }
    }

    let checkLastLayer = false

    signOQEData.map(oqeRecord => {
        if (oqeRecord.id.name === "BACKING_BAR_INSTALLED" && (HDPE || V) && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Backing Bar Installed required when Layer Type is HDPE or V")
        }
        else if (oqeRecord.id.name === "BACKING_BAR_INSTALLED" && Bead && oqeRecord.value !== "YES") {
            checkLastLayer = true
        }
        if (oqeRecord.id.name === "RIGID_BOARD_INSTALLED" && Bead && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Rigid Board Installed required when Layer Type is Bead")
        }
        if (oqeRecord.id.name === "PANEL_SURVEILLANCE_PERFORMED" && Bead && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Panel Surveillance Performed required when Layer Type is Bead")
        }

    })

    signOQEData.map(oqeRecord => {
        if (oqeRecord.id.name === "LAST_LAYER_CHAMFERED" && checkLastLayer && oqeRecord.value === "NO") {
            allowProgression = false;
            errors.current.push("Verify Last Layer Chamfered.")
        }
    })

    return allowProgression
}
