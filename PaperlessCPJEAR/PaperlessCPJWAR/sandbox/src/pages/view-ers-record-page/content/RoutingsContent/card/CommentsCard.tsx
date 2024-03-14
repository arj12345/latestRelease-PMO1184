import {Button, Card, CardContent, CardHeader, CircularProgress, styled, TextField, Typography} from "@mui/material";
import {CommentsCardProps} from "./CommentsCardProps";
import {CommentsBlankCanvasIcon} from "../../../../../svg/CommentsBlankCanvasIcon";
import React, {useContext, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../../redux/store";
import {selectMyInfo} from "../../../../../redux/selectors";
import {addCommentToErs, addCommentToErsCpj, gatherAllProcessData, getERSDetails} from "../../../../../redux/actions";
import {DEFAULT_ERROR_ALERT_MESSAGE} from "../../../../../constants/Strings";
import {CommentsList} from "./list/CommentsList";
import {AppContext} from "../../../../../utils/LayoutWrapper";


const BlankCanvasContainer = styled('div')({
    display: "flex",
    flexDirection: 'column',
    justifyContent: "center",
    alignItems: 'center',
    margin: '3.75rem auto'
})

const MAX_LENGTH = 44

export function CommentsCard(props: CommentsCardProps) {
    const {handleAddAlert} = useContext(AppContext)
    const dispatch: DispatchType = useDispatch()

    const {isStructural, comments = [], ersDetails, isCurrentSequence, processType} = props

    const {xref, sequence} = ersDetails

    const [inputValue, setInputValue] = useState('')
    const [isCommentUploading, setIsCommentUploading] = useState(false)
    const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data;

    function handleButtonClick() {
        setIsCommentUploading(true);
        (async () => {
            try {
                if (isStructural) {
                    await dispatch(addCommentToErs({cancelTokenSource: null, forceRefresh: true}, xref,
                        {
                            sequence: sequence,
                            comment: inputValue,
                            date: "",
                            name: "",
                            badge: userInfo?.badge || "",
                            dept: userInfo?.departmentnumber || "",
                        })).then(await dispatch(getERSDetails({
                        cancelTokenSource: null,
                        forceRefresh: true
                    }, xref)));
                } else {
                    await dispatch(addCommentToErsCpj({cancelTokenSource: null, forceRefresh: true},
                        {
                            id: {
                                xrefId: xref,
                                xrefSeq: sequence,
                            },
                            badge: userInfo?.badge || "",
                            comments: inputValue,
                            department: userInfo?.departmentnumber || "",
                            username: userInfo?.surname || "",
                        })).then(await dispatch(gatherAllProcessData({cancelTokenSource: null, forceRefresh: true},
                        xref,
                        sequence,
                        processType)));
                }

            } catch (err) {
                const title = "Comment failed to post!"
                handleAddAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
            } finally {
                setIsCommentUploading(false)
                setInputValue("")
            }
        })()
    }

    return <Card sx={{
                "&.MuiCardContent-root": {
                    overflow: "auto",
                }
            }}>
        <CardHeader title={`Comments (${comments.length})`}/>
        <CardContent>
            {comments.length ?
                <CommentsList
                    comments={comments.sort((a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime())}
                />
                :
                <BlankCanvasContainer>
                    <CommentsBlankCanvasIcon/>
                    <Typography variant={'h6'}>
                        No Comments!
                    </Typography>
                    <Typography variant={'caption'} color={'text.secondary'} textAlign={'center'}>
                        There are no Comments associated with this record yet.
                    </Typography>
                </BlankCanvasContainer>
            }
            <TextField
                style={{width: '100%', marginTop: '1.5rem'}}
                variant={"filled"}
                value={inputValue}
                onChange={(s) => setInputValue(s.target.value)}
                label="Write a comment..."
                inputProps={{maxLength: MAX_LENGTH,}}
                helperText={`${inputValue.length}/${MAX_LENGTH}`}
                multiline
            />
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                <Button disabled={!inputValue.length || !isCurrentSequence} variant='contained'
                        onClick={handleButtonClick}>
                    Post Comment {isCommentUploading ? <CircularProgress sx={{marginLeft: '.25rem'}} size={25}/> : ""}
                </Button>
            </div>
        </CardContent>
    </Card>

}