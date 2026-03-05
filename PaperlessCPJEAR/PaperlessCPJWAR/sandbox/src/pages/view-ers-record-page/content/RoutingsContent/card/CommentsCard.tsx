import { AlertDialog } from "@d604/origin-ui";
import { Autocomplete, Button, Card, CardContent, CardHeader, CircularProgress, styled, TextField, Typography } from "@mui/material";
import { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DEFAULT_ERROR_ALERT_MESSAGE } from "../../../../../constants/Strings";
import { addCommentToErs, addCommentToErsCpj, gatherAllProcessData, getERSDetails } from "../../../../../redux/actions";
import { selectMyInfo } from "../../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../../redux/store";
import { CommentsBlankCanvasIcon } from "../../../../../svg/CommentsBlankCanvasIcon";
import { AppContext } from "../../../../../utils/LayoutWrapper";
import { allCPJ } from "../../../../../utils/processTypeChecks";
import { UserFullNameAndBadge } from "../../../../../components/user/UserFullNameAndBadge";
import { CommentsCardProps } from "./CommentsCardProps";
import { CommentsList } from "./list/CommentsList";


const BlankCanvasContainer = styled('div')({
    display: "flex",
    flexDirection: 'column',
    justifyContent: "center",
    alignItems: 'center',
    margin: '3.75rem auto'
})

const MAX_LENGTH = 44

const READ_FOR_VOLUMETRIC = "READY FOR VOLUMETRIC, INITIAL 2552 # "

const predefinedComments = [{ title: "READY FOR BKGMT" }, { title: READ_FOR_VOLUMETRIC }]

const options = predefinedComments.map((option) => {
    const firstLetter = option.title[0].toUpperCase();
    return {
        firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
        ...option,
    };
});

export function CommentsCard(props: CommentsCardProps) {
    const { handleAddAlert } = useContext(AppContext)
    const dispatch: DispatchType = useDispatch()

    const { isStructural, comments = [], ersDetails, isCurrentSequence, processType } = props
    const { xref, sequence } = ersDetails

    const [inputValue, setInputValue] = useState('')
    const [isCommentUploading, setIsCommentUploading] = useState(false)
    const [openBackGougeDialog, setOpenBackGougeDialog] = useState<boolean>(false);
    const [openVolumetricDialog, setOpenVolumetricDialog] = useState<boolean>(false);
    const [openSignConfirmDialog, setOpenSignConfirmDialog] = useState<boolean>(false);

    const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data;

    function handleButtonClick() {
        setIsCommentUploading(true);
        (async () => {
            try {
                if (isStructural) {
                    await dispatch(addCommentToErs({ cancelTokenSource: null, forceRefresh: true }, xref,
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
                    await dispatch(addCommentToErsCpj({ cancelTokenSource: null, forceRefresh: true },
                        {
                            id: {
                                xrefId: xref,
                                xrefSeq: sequence,
                            },
                            badge: userInfo?.badge || "",
                            comments: inputValue,
                            department: userInfo?.departmentnumber || "",
                            username: userInfo?.surname || "",
                        })).then(await dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true },
                            xref,
                            sequence,
                            processType)));
                }

            } catch (err) {
                const title = "Comment failed to post!"
                handleAddAlert({ key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE })
            } finally {
                dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
                dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true },
                    xref,
                    sequence,
                    processType));
                setIsCommentUploading(false)
                setInputValue("")
            }
        })()
    }

    function handleCommentInputChange(comment: string) {
        setInputValue(comment)

        if (comment?.toUpperCase() === "READY FOR BKGMT") {
            handleBackGougeOpenClick()
        }
        // else if (comment?.toUpperCase() === READ_FOR_VOLUMETRIC) {
        //     // handleVolumetricOpenClick()
        // }
    }

    function handleBackGougeOpenClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
        if (reason !== 'backdropClick') {
            setOpenBackGougeDialog(true)
        }
    }

    function handleBackGougeCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
        if (reason !== 'backdropClick') {
            setOpenBackGougeDialog(false)
        }
    }

    function handleVolumetricOpenClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
        if (reason !== 'backdropClick') {
            setOpenVolumetricDialog(true)
        }
    }

    function handleVolumetricCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
        if (reason !== 'backdropClick') {
            setOpenVolumetricDialog(false)
        }
    }

    function handleBackGougeClose(event?: {}) {

    }

    function handlePostClick() {
        if (allCPJ(processType)) {
            setOpenSignConfirmDialog(true);
        } else {
            handleButtonClick();
        }
    }

    function handleSignConfirmCancel() {
        setOpenSignConfirmDialog(false);
    }

    function handleSignConfirmSign() {
        setOpenSignConfirmDialog(false);
        handleButtonClick();
    }

    function handleBackGougeButtonClick() {
        setIsCommentUploading(true);

        const commentToWrite = "READY FOR BKGMT";

        (async () => {
            try {
                if (isStructural) {
                    await dispatch(addCommentToErs({ cancelTokenSource: null, forceRefresh: true }, xref,
                        {
                            sequence: sequence,
                            comment: commentToWrite,
                            date: "",
                            name: "",
                            badge: userInfo?.badge || "",
                            dept: userInfo?.departmentnumber || "",
                        })).then(await dispatch(getERSDetails({
                            cancelTokenSource: null,
                            forceRefresh: true
                        }, xref)));
                }
            } catch (err) {
                const title = "Comment failed to post!"
                handleAddAlert({ key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE })
            } finally {
                dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
                setIsCommentUploading(false)
                setInputValue("")
            }
        })()
    }

    // function handleVolumetricCompleteButtonClick() {
    //     setIsCommentUploading(true);

    //     const commentToWrite = READ_FOR_VOLUMETRIC;

    //     (async () => {
    //         try {
    //             if (isStructural) {
    //                 await dispatch(addCommentToErs({ cancelTokenSource: null, forceRefresh: true }, xref,
    //                     {
    //                         sequence: sequence,
    //                         comment: commentToWrite,
    //                         date: "",
    //                         name: "",
    //                         badge: userInfo?.badge || "",
    //                         dept: userInfo?.departmentnumber || "",
    //                     })).then(await dispatch(getERSDetails({
    //                         cancelTokenSource: null,
    //                         forceRefresh: true
    //                     }, xref)));
    //             }
    //         } catch (err) {
    //             const title = "Comment failed to post!"
    //             handleAddAlert({ key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE })
    //         } finally {
    //             dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    //             setIsCommentUploading(false)
    //             setInputValue("")
    //         }
    //     })()
    // }

    return <Card sx={{
        "&.MuiCardContent-root": {
            overflow: "auto",
        }
    }}>
        <CardHeader title={`Comments (${comments.length})`} />
        <CardContent>

            {/* <ThisMayTakeFewMinutes open={isConverting} message={"Converting record..."} /> */}
            {/* <AlertDialog
                variant="warning"
                title={`Post "VOLUMETRIC COMPLETE"?`}
                message={`This will post a Comment in your name stating that the record is "VOLUMETRIC COMPLETE".  This action can't be undone.`}
                open={openVolumetricDialog}
                onClose={handleBackGougeClose}
                action="CANCEL"
                secondaryAction="POST"
                onAction={handleVolumetricCancelClick}
                onSecondaryAction={handleVolumetricCompleteButtonClick}
            /> */}
            <AlertDialog
                variant="warning"
                title={`Post "READY FOR BKGMT"?`}
                message={`This will post a Comment in your name stating that the record is "READY FOR BKGMT".  This action can't be undone.`}
                open={openBackGougeDialog}
                onClose={handleBackGougeClose}
                action="CANCEL"
                secondaryAction="POST"
                onAction={handleBackGougeCancelClick}
                onSecondaryAction={handleBackGougeButtonClick}
            />
            <AlertDialog
                variant="warning"
                title="XREF Comment Signature Confirmation"
                message={
                    <div>
                        Signatures on this ERS Record are required to be accomplished in accordance with the following statement:
                        <Typography component={'span'} variant={"body2"} color={"error"}>
                            <br/>
                            <i>
                                The person designated to sign for an action verifies, based on personal observation or certified record,
                                and certifies by their signature that the action has been performed in accordance with the specific requirements.
                            </i>
                        </Typography>
                        <br/><br/>
                        The user profile indicates that you are <b><UserFullNameAndBadge badge={userInfo?.badge || ""}/></b>
                        <br/><br/>
                        Select "SIGN" below if you have read, understood, and complied with this confirmation statement for this routing.
                        Select "CANCEL" if not.
                    </div>
                }
                open={openSignConfirmDialog}
                onClose={handleSignConfirmCancel}
                action="CANCEL"
                secondaryAction="SIGN"
                onAction={handleSignConfirmCancel}
                onSecondaryAction={handleSignConfirmSign}
            />
            {comments.length ?
                <CommentsList
                    comments={comments.sort((a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime())}
                />
                :
                <BlankCanvasContainer>
                    <CommentsBlankCanvasIcon />
                    <Typography variant={'h6'}>
                        No Comments!
                    </Typography>
                    <Typography variant={'caption'} color={'text.secondary'} textAlign={'center'}>
                        There are no Comments associated with this record yet.
                    </Typography>
                </BlankCanvasContainer>
            }
            {isStructural ? <Autocomplete
                freeSolo
                autoHighlight
                clearOnEscape
                fullWidth
                color={'text.secondary'}
                options={predefinedComments}
                groupBy={() => "or choose a predefined comment"}
                getOptionLabel={(option) => typeof option === "string" ? option : option.title}
                onInputChange={(e, newValue) =>
                    handleCommentInputChange(newValue)
                }

                renderInput={(params) => (
                    <TextField
                        style={{ width: '100%', marginTop: '1.5rem' }}

                        autoComplete='off'
                        helperText={`${inputValue.length}/${MAX_LENGTH}`}
                        variant='filled'
                        {...params}
                        // required={fieldObj.required === 'T'}
                        inputProps={{
                            ...params.inputProps,
                            maxLength: 44,
                            style: { ...params.inputProps.style, textTransform: 'uppercase' },
                        }}
                        label="Write a comment..."
                        onChange={(s) => setInputValue(s.target.value)}

                    />
                )}
            /> :
                <TextField
                    style={{ width: '100%', marginTop: '1.5rem' }}
                    variant={"filled"}
                    value={inputValue}
                    onChange={(s) => setInputValue(s.target.value)}
                    label="Write a comment..."
                    inputProps={{ maxLength: MAX_LENGTH, }}
                    helperText={`${inputValue.length}/${MAX_LENGTH}`}
                    multiline
                />}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {/* {isStructural && <Button disabled={!isCurrentSequence} variant='outlined'
                    onClick={handleVolumetricOpenClick}
                    sx={{ marginRight: '.5rem' }}>
                    VOLUMETRIC COMPLETE{isCommentUploading ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""}
                </Button>}
                {isStructural && <Button disabled={!isCurrentSequence} variant='outlined'
                    onClick={handleBackGougeOpenClick}
                    sx={{ marginRight: '.5rem' }}>
                    READY FOR BKGMT{isCommentUploading ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""}
                </Button>} */}
                <Button disabled={!inputValue.length || !isCurrentSequence} variant='contained'
                    onClick={handlePostClick}>
                    POST{isCommentUploading ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""}
                </Button>
            </div>
        </CardContent>
    </Card>

}