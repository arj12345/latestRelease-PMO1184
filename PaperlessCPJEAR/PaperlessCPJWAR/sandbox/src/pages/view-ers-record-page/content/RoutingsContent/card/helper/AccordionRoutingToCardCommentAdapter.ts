import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {CardComment} from "../../../../../../model/general/CardComment";

export function AccordionRoutingToCardCommentAdapter(routings: AccordionRouting[]): CardComment[] {
    const comments: CardComment[] = []

    routings.forEach((routing) => {
        routing.signatures.forEach((signature) => {

            if (signature.comments) {
                comments.push({
                    createdTime: signature.dateTime,
                    seq: routing.xrefSeq,
                    comment: signature.comments,
                    badge: signature.badge,
                    routingType: routing.routingType
                })
            }
        })
    })
    return comments
}