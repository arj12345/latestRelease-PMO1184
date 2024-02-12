import {Button, Card, CardContent, CardHeader, CircularProgress, styled, TextField, Typography} from "@mui/material";
import {CommentsCardProps} from "./CommentsCardProps";
import {CommentsBlankCanvasIcon} from "../../../../../svg/CommentsBlankCanvasIcon";
import React, {useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../../redux/store";
import {HullAndJointSearchResultsState} from "../../../../../model/ers/ErsSearch";
import {selectHullAndJointSearchRequest, selectMyInfo} from "../../../../../redux/selectors";
import {addCommentToErs, addCommentToErsCpj} from "../../../../../redux/actions";
import {User} from "../../../../../model";
import {DEFAULT_ERROR_ALERT_MESSAGE} from "../../../../../constants/Strings";


const BlankCanvasContainer = styled('div')({
    display: "flex",
    flexDirection: 'column',
    justifyContent: "center",
    alignItems: 'center',
    margin: '3.75rem auto'
})

const MAX_LENGTH = 44

export function CommentsCard(props: CommentsCardProps) {

    const dispatch: DispatchType = useDispatch()

    const {isStructural, comments = [], ersDetails, isCurrentSequence, addAlert} = props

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
                        }));
                } else {
                    await dispatch(addCommentToErsCpj({cancelTokenSource: null, forceRefresh: true},
                        {
                            xrefId: xref,
                            xrefSeq: sequence,
                            createdTime: "",
                            badge: userInfo?.badge || "",
                            dateTime: "",
                            comments: inputValue,
                            department: userInfo?.departmentnumber || "",
                            username: userInfo?.surname,
                            processCode: "",
                            deficiencyCode: "",
                            processDescription: "",
                            deficiencyDescription: "",
                            commentType: ""
                        }));
                }

            } catch (err) {
                const title = "Comment failed to post!"
                addAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
            } finally {
                setIsCommentUploading(false)
            }
        })()
    }

    return <Card>
        <CardHeader title={'Comments'}/>
        <CardContent>
            {comments.length ?
                <></>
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
                style={{width: '100%'}}
                variant={"filled"}
                onChange={(s) => setInputValue(s.target.value)}
                label="Write a comment..."
                inputProps={{maxLength: MAX_LENGTH,}}
                helperText={`${inputValue.length}/${MAX_LENGTH}`}
                multiline
            />
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                <Button disabled={!inputValue.length || !isCurrentSequence} variant='contained' onClick={handleButtonClick}>
                    Post Comment {isCommentUploading ? <CircularProgress sx={{marginLeft: '.25rem'}} size={25}/> : ""}
                </Button>
            </div>
        </CardContent>
    </Card>

}