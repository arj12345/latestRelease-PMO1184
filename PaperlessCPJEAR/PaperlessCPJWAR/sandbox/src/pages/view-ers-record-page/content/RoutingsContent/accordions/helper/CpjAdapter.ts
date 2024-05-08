import {ErsDetails, Routing, RoutingsSummary, SignatureWithOQESAndFiller} from "../../../../../../model";
import {AccordionAdapterProps} from "./AccordionAdapter";


export function CpjAdapter(ersDetails: ErsDetails, desktopRoutings: Routing[]): AccordionAdapterProps {
    const newSigs: SignatureWithOQESAndFiller[] = [];
    const newRoutings: RoutingsSummary[] = [];
    const {xref, sequence} = ersDetails;
    // Business Logic, 1st open is current routing for desktop
    let foundOpenStatus = false;
    let trackingStatus = false;

    if (desktopRoutings.length) {
        desktopRoutings.forEach((desktopRouting) => {
            if ((desktopRouting.status === "O" || desktopRouting.status === "K") && !foundOpenStatus) {
                foundOpenStatus = true;
                trackingStatus = true
            }
            const isFirstOpen = foundOpenStatus && trackingStatus;

            desktopRouting.signatures?.forEach((signature) => newSigs.push({
                signature: {
                    id: 0,
                    badge: signature.badge,
                    comments: "", // Set to "" for structural because there are no comments tied to signatures, only additional info
                    additionalInfo: signature.additionalInfo,
                    dateTime: signature.date,
                    routingType: desktopRouting.operation,
                    xrefSeq: sequence,
                    signType: signature.sigStatus,
                    username: "",
                    xrefId: xref,
                    changeNumber: 0,
                    modifiedTime: "",
                    adminSignType: signature.reasonForKick,
                    pending: "",
                    correctiveSignerId: "",
                    correctiveSignerBadge: "",
                    kicked: "",
                    subRoute: 0
                },
                oqesCollection: signature.oqeFieldData?.map((oqe) => ({
                    id: {
                        xrefId: xref,
                        xrefSeq: sequence,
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
                })) || []
            }));
            newRoutings.push({
                xrefId: xref,
                xrefSeq: sequence,
                processType: "Other",
                routingType: desktopRouting.operation,
                status: desktopRouting.status,
                currentRouting: isFirstOpen ? "Y" : "N",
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
        cpjSignatures: newSigs,
    }
}