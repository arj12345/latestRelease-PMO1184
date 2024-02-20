import {CommentsListProps} from "./CommentsListProps";
import {Avatar, Divider, List, ListItem, Typography} from "@mui/material";
import {PersonOutlineOutlined} from "@mui/icons-material";
import {CardComment} from "../../../../../../model/general/CardComment";
import {D604DateFormat} from "../../../../../../utils/DateFormatter";


export function CommentsList(props: CommentsListProps) {

    const {comments} = props

    const avatar = ((comment: CardComment) => {

        // if (userInfoProps?.firstName) {
        //
        //     const firstLetter = userInfoProps.firstName.charAt(0)
        //     const secondLetter = userInfoProps.lastName.charAt(0)
        //
        //     return firstLetter + secondLetter
        //
        // } else {

        return <PersonOutlineOutlined/>
        // }
    });

    const CommentListItem = ((comment: CardComment, last: boolean) => (
        <ListItem key={comment.badge + comment.comment + comment.createdTime} disableGutters
                  style={{flexDirection: 'column', padding: 0}}>
            <div style={{display: "flex", alignItems: 'center', width: '100%'}}>
                <Avatar style={{marginRight: '1rem'}}>
                    {avatar(comment)}
                </Avatar>
                <div>
                    <Typography variant={'subtitle1'}>{`${comment.badge} (${comment.badge})`}</Typography>
                    <Typography variant={"body2"} color={'text.secondary'}>
                        {D604DateFormat(comment.createdTime)}
                    </Typography>
                </div>
            </div>
            <div style={{display: "flex", width: '100%'}}>
                {!last ? <Divider orientation={"vertical"} flexItem
                                  style={{marginLeft: '1.25rem', marginRight: '2.25rem'}}/>
                    : <div style={{marginLeft: '1.25rem', marginRight: '2.25rem'}}/>
                }
                <div style={{marginBottom: last ? '' : '2.5rem'}}>
                    <Typography style={{margin: '0.5rem 0 0.25rem 0'}}>{comment.comment}</Typography>
                    <Typography variant={'caption'} color={'text.disabled'}>
                        {`
                                ${comment.routingType ? "Routing: " + comment.routingType + " • " : ""}
                                ${"Seq: " + comment.seq}
                                ${comment.dept ? " • Dept: " + comment.dept : ""}
                                ${comment.processCode ? " • Process Code: " + comment.processCode : ""}
                                ${comment.processDescription ? " • Process Description: " + comment.processDescription : ""}
                                ${comment.deficiencyCode ? " • Deficiency Code: " + comment.deficiencyCode : ""}
                                ${comment.deficiencyDescription ? " • Deficiency Description: " + comment.deficiencyDescription : ""}
                            `}
                    </Typography>
                </div>
            </div>
        </ListItem>
    ))

    return <List style={{maxHeight: '40rem', overflow: "auto"}}>
        {comments.map((comment, i) => CommentListItem(comment, i === comments.length - 1))}
    </List>
}