import {CommentsListProps} from "./CommentsListProps";
import {List} from "@mui/material";
import {CardComment} from "../../../../../../model/general/CardComment";
import { CommentListItem } from "./list-item/CommentListItem";


export function CommentsList(props: CommentsListProps) {

    const {comments} = props

    function uniqueKeyMapper(datum: CardComment) {
        return datum.badge + datum.comment + datum.createdTime
    }

    return <List style={{maxHeight: '40rem', overflow: "auto"}}>
        {comments.map((comment, i) => <CommentListItem
            key={uniqueKeyMapper(comment)}
            comment={comment}
            last={i === comments.length - 1}
        />)}
    </List>
}