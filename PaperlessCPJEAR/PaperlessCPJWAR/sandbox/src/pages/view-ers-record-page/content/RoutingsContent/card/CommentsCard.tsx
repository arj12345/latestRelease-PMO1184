import {Card, CardContent, CardHeader, TextField, Typography} from "@mui/material";
import {CommentsCardProps} from "./CommentsCardProps";
import {CommentsBlankCanvasIcon} from "../../../../../svg/CommentsBlankCanvasIcon";


export function CommentsCard(props: CommentsCardProps) {

    const comments = []

    return <Card>
        <CardHeader>
            Comments
        </CardHeader>
        <CardContent>
            {comments.length ?
                <></>
                :
                <>
                    <CommentsBlankCanvasIcon/>
                    <Typography>
                        No Comments!
                    </Typography>
                </>

            }
            <TextField
                style={{width: '100%'}}
                variant={"filled"}
                label="Write a comment..."
                multiline
                maxRows={4}
            />
        </CardContent>
    </Card>

}