import {Comment, isComment} from "../../../../../../model/internal/Miscellaneous";
import {DesktopComment} from "../../../../../../model";
import {CardComment} from "../../../../../../model/general/CardComment";


export function CardCommentAdapter(comments?: DesktopComment[] | Comment[] | null): CardComment[] {
    if (comments?.length) {
        return comments.map((comment) => {
            if (isComment(comment)) {

                return {
                    createdTime: comment.dateTime,
                    processCode: comment.processCode,
                    deficiencyCode: comment.deficiencyCode,
                    processDescription: comment.processDescription,
                    deficiencyDescription: comment.deficiencyDescription,
                    seq: comment.xrefSeq,
                    comment: comment.comments,
                    badge: comment.badge,
                    dept: comment.department,
                }
            }

            return {
                createdTime: comment.date.replace(' ', 'T')+"Z",
                seq: comment.sequence,
                comment: comment.comment,
                badge: comment.badge,
                dept: comment.dept,
            }
        })
    }
    return []
}