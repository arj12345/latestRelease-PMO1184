import {Routing, RoutingsSummary, SignatureWithOQESAndFiller} from "../../../../../../model";
import {AccordionAdapterProps} from "./AccordionAdapter";


export function CpjAdapter(desktopRoutings: Routing[]): AccordionAdapterProps {
    const newSigs: SignatureWithOQESAndFiller[] = [];
    const newRoutings: RoutingsSummary[] = [];
    // Business Logic, 1st open is current routing for desktop
    let foundOpenStatus = false;
    let trackingStatus = false;

    if (desktopRoutings.length) {
        desktopRoutings.forEach((desktopRouting) => {
            if (desktopRouting.status === "O" && !foundOpenStatus) {
                foundOpenStatus = true;
                trackingStatus = true
            }
            const isFirstOpen = foundOpenStatus && trackingStatus;

            desktopRouting.signatures?.forEach((signature) => newSigs.push({
                signature: {
                    id: 0,
                    badge: signature.badge,
                    comments: signature.additionalInfo,
                    dateTime: signature.date,
                    routingType: desktopRouting.operation,
                    xrefSeq: "",
                    signType: signature.sigStatus,
                    username: "",
                    xrefId: "",
                    changeNumber: 0,
                    modifiedTime: "",
                    adminSignType: "",
                    pending: "",
                    correctiveSignerId: "",
                    correctiveSignerBadge: "",
                    kicked: "",
                    subRoute: 0
                },
                oqesCollection: signature.oqeFieldData?.map((oqe) => ({
                    id: {
                        xrefId: "",
                        xrefSeq: "",
                        signatureId: 0,
                        counter1: 0,
                        counter2: 0,
                        attachmentId: 0,
                        _persistence_fetchGroup: null
                    },
                    collectionName: desktopRouting.operation,
                    displayName: oqe.labelName,
                    name: oqe.labelName,
                    value: oqe.value,
                    oqeType: ""
                }))
            }));
            newRoutings.push({
                xrefId: "",
                xrefSeq: "",
                processType: "",
                routingType: desktopRouting.operation,
                status: desktopRouting.status,
                currentRouting: (desktopRoutings.length === 1) || (isFirstOpen) ? "Y" : "N",
                displayOrder: desktopRouting.screenNum,
                details: "",
                creationDate: desktopRouting.dateCompleted,
                hull: "",
                activated: "Y"
            });
            trackingStatus = false
        })
    }
    return {
        routingsSummary: newRoutings,
        cpjSignatures: newSigs
    }
}