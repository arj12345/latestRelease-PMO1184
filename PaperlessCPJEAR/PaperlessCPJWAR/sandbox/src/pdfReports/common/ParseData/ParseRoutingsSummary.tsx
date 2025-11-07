import { D604DateFormat } from "../../../utils/DateFormatter";
import {RoutingsSummary} from "../../../model";


export default function parseRoutingsSummary(cpjRoutings: RoutingsSummary[], sequence: string) {
    // parse routings 

    const routings = [];
    //const cpjRoutings = cpjRoutings.routingsSummary
    for (let i = 0; i < cpjRoutings.length; i++) {
        const xrefSeq = cpjRoutings[i].xrefSeq;
        if (sequence.trim() === xrefSeq.trim()) {
            const activated = cpjRoutings[i].activated;
            const creationDate = D604DateFormat(cpjRoutings[i].creationDate);
            const currentRouting = cpjRoutings[i].currentRouting;
            const details = cpjRoutings[i].details;
            const displayOrder = cpjRoutings[i].displayOrder;
            const hull = cpjRoutings[i].hull;
            const processType = cpjRoutings[i].processType;
            const routingType = cpjRoutings[i].routingType;
            const status = cpjRoutings[i].status;
            const xrefId = cpjRoutings[i].xrefId;

            const newLine = [
                routingType,
                status,
                currentRouting
            ];
            routings.push(newLine);
        }

    }
    return routings
}