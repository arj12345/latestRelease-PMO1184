import { POLY_LAYER } from "../../../Constants";

export default function nqciChecks(signatures, oqeCollections, errors, warnings) {
    let HDPE = false
    let V = false
    let Bead = false
    let allowProgression = true

    if (signatures) {
        for (let i = 0; i < signatures.length; i++) {
            const signature = signatures[i].signature
            if (signature.signType === "S" && signature.kicked !== "K" && signature.routingType === POLY_LAYER) {
                const oqes = signatures[i].oqesCollection
                for (let j = 0; j < oqes.length; j++) {
                    if (oqes[j].name === "POLY_TYPE") {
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

    oqeCollections.map(oqeRecord => {
        if (oqeRecord.name === "BACKING_BAR_INSTALLED" && (HDPE || V) && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Backing Bar Installed required when Layer Type is HDPE or V")
        }
        else if (oqeRecord.name === "BACKING_BAR_INSTALLED" && Bead && oqeRecord.value !== "YES") {
            checkLastLayer = true
        }
        if (oqeRecord.name === "RIGID_BOARD_INSTALLED" && Bead && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Rigid Board Installed required when Layer Type is Bead")
        }
        if (oqeRecord.name === "PANEL_SURVEILLANCE_PERFORMED" && Bead && oqeRecord.value !== "YES") {
            allowProgression = false;
            errors.current.push("Panel Surveillance Performed required when Layer Type is Bead")
        }

    })

    oqeCollections.map(oqeRecord => {
        if (oqeRecord.name === "LAST_LAYER_CHAMFERED" && checkLastLayer && oqeRecord.value === "NO") {
            allowProgression = false;
            errors.current.push("Verify Last Layer Chamfered.")
        }
    })

    return allowProgression
}
