import {
    Alert,
    AlertProps,
    Avatar,
    AvatarGroup,
    Button,
    Card,
    CardContent,
    CardHeader,
    Chip,
    Divider,
    Grid,
    IconButton,
    Link,
    Menu,
    MenuItem,
    Paper,
    styled,
    TextField,
    Tooltip,
    Typography,
    useTheme
} from "@mui/material";
import {
    AttachmentMetaData,
    AttachmentParams,
    DeleteOrDeactivateAttachmentParams,
    InsertAttachmentState
} from "../../../model/internal/Miscellaneous";
import {ContentProps} from "./ContentProps";
import React, {useCallback, useContext, useEffect, useState} from "react";
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {DropzoneIcon} from "../../../svg/DropzoneIcon";
import AttachFileIcon from '@mui/icons-material/AttachFile';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import {isValidFileType, mapFileTypeToIcon, mapFileTypeToString} from "../../../utils/attachments";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../redux/store";
import {
    selectAttachments,
    selectCPJSignatures,
    selectInsertAttachmentRequest,
    selectMyInfo,
    selectPermissions,
    selectUserProfileRequests
} from "../../../redux/selectors";
import {
    deleteAttachment,
    getAttachments,
    getUserProfile,
    insertAttachment,
    kickAttachment,
    openAlertSnackbar,
    setAlertDialogProps
} from "../../../redux/actions";
import {
    AttachmentStatuses,
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    DELETE_ATTACHMENT_MESSAGE,
    DELETE_ATTACHMENT_TITLE,
    KICK_ATTACHMENT_MESSAGE,
    KICK_ATTACHMENT_TITLE, PROCESS_TYPES
} from "../../../constants/Strings";
import {D604DateFormat} from "../../../utils/DateFormatter";
import {
    CPJSignaturesState,
    ErsDetails,
    Permissions,
    SignaturesOQES,
    SignatureWithOQESAndFiller,
    UserProfile,
    UserProfileState,
    UserState
} from "../../../model";
import {Options} from "../../../redux/common";
import {AlertDialogProps} from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import axios from "axios";
import {GET_ATTACHMENT_BLOB} from "../../../constants/Urls";
import {ThisMayTakeFewMinutes} from "../../../utils/ThisMayTakeFewMinutes";
import {ThemeProviderContext} from "@d604/origin-ui";

const AvatarRed = styled(Avatar)(({theme}) => ({
    backgroundColor: theme.palette.error.main
}));

const AvatarBlue = styled(Avatar)(({theme}) => ({
    backgroundColor: theme.palette.primary.main
}));

const AlertWrapper = styled(Alert)(({theme}) => ({
    backgroundColor: theme.palette.background.default,
    marginBottom:'1.5rem'
}));

const AttachFileIconWrapper = styled(AttachFileIcon)(({theme}) => ({
    rotate: '45deg',
    color: theme.palette.text.primary
}));

const HighlightOffIconWrapper = styled(HighlightOffIcon)(({theme}) => ({
    color: theme.palette.error.main
}));


const TypographyWithMargin = styled(Typography)(({theme}) => ({
    marginBottom: '1rem'
}));

export const BlankCanvas = styled("div")(({theme}) => ({
    border: `2px dashed ${theme.palette.grey[300]}`,
    height: '4.5rem',
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    textAlign:'center',
    color: theme.palette.text.disabled,
    borderRadius: '1rem',
}));

export const DropContainer = styled('div')(({theme}) => ({
    transition: 'background-color .2s ease-in-out',
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem 1.5rem',
    border: '2px dashed',
    borderRadius: '1rem',
    textAlign: 'center',
    alignItems: 'center',
    marginBottom:'1.5rem',
}));


export function AttachmentsContent({ersDetails, processType = "", selectedSequence}: ContentProps) {
    const {xref} = ersDetails;
    const dispatch: DispatchType = useDispatch();
    const theme = useTheme();
    const [badges, setBadges] = useState<string[]>([]);
    const attachments: AttachmentMetaData[] = useSelector(
        (state: RootState) => selectAttachments(state, xref, processType)
    )?.data?.filter((attachment: AttachmentMetaData) => attachment.status !== AttachmentStatuses.DELETED) || [];
    const userInfoRequest = useSelector((state: RootState) => selectMyInfo(state));
    const userInfo = userInfoRequest?.data;
    const permissionsRequest = useSelector((state: RootState) => selectPermissions(state, processType));
    const permissions = permissionsRequest?.data;
    const currentSeqAttachments = attachments.filter((att) => att.xrefSeq === selectedSequence);
    const userProfileRequests = useSelector((state: RootState) => selectUserProfileRequests(state, badges));
    const userProfiles = userProfileRequests.map((userProfileRequest: UserProfileState) => userProfileRequest.data);

    const fetchAttachments = useCallback((forceRefresh: boolean = false) => {
        const options: Options = {
            cancelTokenSource: null,
            forceRefresh: forceRefresh
        };


            dispatch(getAttachments(options, xref, processType)).then((attachments) => {
                const userBadges = attachments.map((attachment: AttachmentMetaData) => attachment.badge);
                setBadges(userBadges);
                userBadges.forEach((userBadge: string) => {
                    dispatch(getUserProfile(options, userBadge)).catch(Error);
                });
            });

    }, [xref, processType]);

    useEffect(() => {
        if (processType !== PROCESS_TYPES.OTHER) {
            fetchAttachments()
        }
    }, [fetchAttachments]);

    function handleCloseDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleDialogKick(attachmentId: number) {
        if (userInfo) {
            const options: Options = {
                cancelTokenSource: null
            };
            const kickParams: DeleteOrDeactivateAttachmentParams = {
                xrefId: xref,
                modifiedBadge: userInfo.badge,
                modifiedComment: "",
                attachmentId: attachmentId,
                processType: processType
            };
            dispatch(kickAttachment(options, kickParams)).then(() => {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar("Attachment kicked!", alertProps));
                fetchAttachments(true);
            }).catch((error: any) => {
                const errorMessage = error?.response?.data?.message;
                const is403or409 = error?.response?.status === 403 || error?.response?.status === 409;
                const alertDialogProps: AlertDialogProps = {
                    open: true,
                    onClose: handleCloseDialog,
                    variant: "error",
                    title: DEFAULT_ERROR_ALERT_TITLE,
                    message: is403or409? errorMessage : DEFAULT_ERROR_ALERT_MESSAGE,
                    action: 'Close'
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            });
        }
    }

    function handleDialogDelete(attachmentId: number) {
        if (userInfo) {
            const options: Options = {
                cancelTokenSource: null
            };
            const deleteParams: DeleteOrDeactivateAttachmentParams = {
                xrefId: xref,
                modifiedBadge: userInfo.badge,
                modifiedComment: "",
                attachmentId: attachmentId,
                processType: processType
            };
            dispatch(deleteAttachment(options, deleteParams)).then(() => {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar("Attachment deleted!", alertProps));
                fetchAttachments(true);
            }).catch(() => {
                const alertDialogProps: AlertDialogProps = {
                    open: true,
                    onClose: handleCloseDialog,
                    variant: "error",
                    message: DEFAULT_ERROR_ALERT_MESSAGE,
                    title: DEFAULT_ERROR_ALERT_TITLE
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            });
        }
    }

    function handleKickAttachment(attachmentId: number) {
        const alertDialogProps: AlertDialogProps = {
            open: true,
            onClose: handleCloseDialog,
            variant: "warning",
            message: KICK_ATTACHMENT_MESSAGE,
            title: KICK_ATTACHMENT_TITLE,
            action: "Cancel",
            secondaryAction: "Disable",
            onAction: handleCloseDialog,
            onSecondaryAction: () => handleDialogKick(attachmentId)
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleDeleteAttachment(attachmentId: number) {
        const alertDialogProps: AlertDialogProps = {
            open: true,
            onClose: handleCloseDialog,
            variant: "warning",
            message: DELETE_ATTACHMENT_MESSAGE,
            title: DELETE_ATTACHMENT_TITLE,
            action: "Cancel",
            secondaryAction: "Delete",
            onAction: handleCloseDialog,
            onSecondaryAction: () => handleDialogDelete(attachmentId)
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleDownloadAttachment(attachment: AttachmentMetaData) {
        (async () => {
            const {id, attachmentTitle, attachmentType} = attachment;
            const {xrefId, attachmentId} = id;
            try {
                const payload = {
                    xrefId: xrefId,
                    attachmentIds: [attachmentId],
                };

                const responseData = (await axios.post(GET_ATTACHMENT_BLOB, payload)).data.data;

                const binaryString = Array.from(new Uint8Array(responseData.blobAndInfoList[0].attachment), byte =>
                    String.fromCharCode(byte)).join("");

                // replace spaces with underscores for download
                const formattedFileName = attachmentTitle.replace(/ /g, "_") +
                    `.${attachmentType}`;

                const a = document.createElement("a"); //Create <a>
                a.href = binaryString; //Base64 Goes here
                a.download = formattedFileName; //File name Here
                a.click();

            } catch (error) {

                function handleCloseAlertDialog() {
                    const alertDialogProps: AlertDialogProps = {
                        open: false,
                        onClose: () => {
                        }
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }

                const alertDialogProps: AlertDialogProps = {
                    title: DEFAULT_ERROR_ALERT_TITLE,
                    message: DEFAULT_ERROR_ALERT_MESSAGE,
                    open: true,
                    onClose: handleCloseAlertDialog,
                    variant: "error",
                    action: "Close"
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            }
        })()
    }

    return <React.Fragment>
        <Grid
            container
            columnSpacing={3}
            spacing={3}
        >
            <Grid item xs={12} lg={8}>
                <TypographyWithMargin children={`Current Sequence (${currentSeqAttachments.length})`}
                                      variant="subtitle1"/>
                <div style={{display: 'flex', flexDirection: 'column', gap: '.5rem'}}>
                    {currentSeqAttachments.length ? currentSeqAttachments.map((att) => {
                        const userProfile: UserProfile | null | undefined = userProfiles.find((userProfile: UserProfile | null) => {
                            return userProfile?.badgeNumber === att.badge;
                        });
                        return (
                            <AttachmentListItem
                                key={att.id.attachmentId}
                                attachmentMetaData={att}
                                onAttachmentDelete={handleDeleteAttachment}
                                onAttachmentKick={handleKickAttachment}
                                onAttachmentDownload={handleDownloadAttachment}
                                permissions={permissions}
                                userProfile={userProfile}
                            />
                        );
                    }) : <BlankCanvas><Typography variant='body2'> No Attachments yet!</Typography></BlankCanvas>}

                </div>

                <TypographyWithMargin style={{marginTop: '1.5rem'}} children={`All Attachments (${attachments.length})`}
                                      variant="subtitle1"/>

                <div style={{display: 'flex', flexDirection: 'column', gap: '.5rem'}}>
                    {attachments.length ? attachments?.map((att: AttachmentMetaData) => {
                        const userProfile: UserProfile | null | undefined = userProfiles.find((userProfile: UserProfile | null) => {
                            return userProfile?.badgeNumber === att.badge;
                        });
                        return <AttachmentListItem
                            key={att.id.attachmentId}
                            attachmentMetaData={att}
                            onAttachmentDelete={handleDeleteAttachment}
                            onAttachmentKick={handleKickAttachment}
                            onAttachmentDownload={handleDownloadAttachment}
                            permissions={permissions}
                            userProfile={userProfile}
                        />
                    }) : <BlankCanvas><Typography variant='body2'> No Attachments yet!</Typography></BlankCanvas>}
                </div>
            </Grid>
            <Grid xs={12} lg={4} item>
                <AddAttachmentCard ersDetails={ersDetails} processType={processType} permissions={permissions}/>
            </Grid>

        </Grid>

    </React.Fragment>
}

interface AddAttachmentCardProps {
    permissions: Permissions | null
    onAttachmentAdd?: Function,
    ersDetails: ErsDetails,
    processType: string
}

function AddAttachmentCard(props: AddAttachmentCardProps) {
    const {onAttachmentAdd, ersDetails, processType, permissions} = props;
    const dispatch: DispatchType = useDispatch();
    const [dragging, setDragging] = React.useState(false);
    const [file, setFile] = React.useState<File | null>(null);
    const [open, setOpen] = React.useState<boolean>(false);
    const [uploadError, setUploadError] = React.useState<boolean>(false);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [name, setName] = React.useState('');
    const [description, setDescription] = React.useState('');
    const userInfoRequest = useSelector<RootState, UserState>(
        (state: RootState) => selectMyInfo(state)
    );
    const userInfo = userInfoRequest?.data;
    const insertAttachmentRequest = useSelector<RootState, InsertAttachmentState>(
        (state: RootState) => selectInsertAttachmentRequest(state, ersDetails.xref, processType)
    );
    const theme = useTheme();
    const hasUploadPermissions = permissions?.isAuthorizedForAttAdd === "Y";
    const uploadDisabled = !file || !name || !description || !hasUploadPermissions;

    const handleClearFileSelection = () => setFile(null);

    function handleDragOver(e: any) {
        e.preventDefault();
        e.stopPropagation();
    }

    function handleDrop(e: any) {
        e.preventDefault();
        e.stopPropagation();

        const {files} = e.dataTransfer as DataTransfer;

        if (files?.length) {
            const fileType = files[0].type.toLowerCase();

            setDragging(false);
            if (isValidFileType(fileType)) {
                setFile(files[0]);
                setUploadError(false);
            } else {
                setUploadError(true);
            }
        }
    }

    function handleDragEnter(e: any) {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
    }

    function handleDragLeave(e: any) {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
    }

    function handleBrowseClick(event: React.MouseEvent<HTMLElement>) {
        event.stopPropagation();
        if (hasUploadPermissions) {
            inputRef?.current?.click();
        }
    }

    function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
        const fileList = event.target.files;
        if (fileList?.length) {
            const fileType = fileList[0].type.toLowerCase();
            if (isValidFileType(fileType)) {
                setFile(fileList[0]);
                setUploadError(false);
            }
        }
    }

    function onInputClick(event: React.MouseEvent<HTMLInputElement>) {
        (event?.target as HTMLInputElement).value = '';
    }

    function closeAlertDialog() {
        const alertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleUploadClick() {
        if (userInfo && file) {
            const options: Options = {
                cancelTokenSource: null,
                forceRefresh: true
            };
            const fileReader = new FileReader();
            const {xref, sequence} = ersDetails;
            const {badge, userid} = userInfo;
            const {name: filename} = file;
            const [_, fileType] = filename.split(".");
            fileReader.onloadend = ((event: ProgressEvent<FileReader>) => {
                const attachmentSourceB64 = event.target?.result;
                if (attachmentSourceB64 && typeof attachmentSourceB64 === "string") {
                    const attachmentSource = btoa(attachmentSourceB64);
                    const attachment: AttachmentParams = {
                        id: {
                            xrefId: xref,
                            attachmentId: 0
                        },
                        attachment: attachmentSource,
                        attachmentComment: description,
                        attachmentFilename: filename,
                        attachmentTitle: name,
                        attachmentType: fileType,
                        badge: badge,
                        createdTime: null,
                        modifiedBadge: null,
                        modifiedComment: null,
                        modifiedTime: null,
                        processType: processType,
                        routingType: null,
                        securityType: null,
                        status: AttachmentStatuses.ACTIVE,
                        username: userid,
                        xrefSeq: sequence
                    };
                    dispatch(insertAttachment(options, attachment)).then(() => {
                        dispatch(getAttachments(options, xref, processType));
                        const alertProps: AlertProps = {
                            severity: "success"
                        };
                        dispatch(openAlertSnackbar("Attachment Uploaded!", alertProps));
                        setName("");
                        setDescription("");
                        setFile(null);
                    }).catch((error: any) => {
                        const errorMessage = error?.response?.data?.message;
                        const is403or409 = error?.response?.status === 403 || error?.response?.status === 409;
                        const alertDialogProps: AlertDialogProps = {
                            open: true,
                            onClose: closeAlertDialog,
                            variant: "error",
                            title: DEFAULT_ERROR_ALERT_TITLE,
                            message: is403or409? errorMessage : DEFAULT_ERROR_ALERT_MESSAGE,
                            action: 'Close'
                        };
                        dispatch(setAlertDialogProps(alertDialogProps));
                    });
                }
            });
            fileReader.readAsDataURL(file);
        }
    }

    React.useEffect(() => {
        if (insertAttachmentRequest) {
            const isOpen = insertAttachmentRequest.isFetching.valueOf();
            setOpen(isOpen);
        }
    }, [insertAttachmentRequest]);


    function getBackgroundColorForDropZone() {
        if (uploadError) {
            return dragging ? 'rgba(51, 102, 255, .16)' : 'rgba(255, 72, 66, .04)';
        } else {
            return dragging ? 'rgba(51, 102, 255, .16)' : 'rgba(51, 102, 255, .04)';
        }
    }

    return <Card style={{width: '100%',}}>
        <ThisMayTakeFewMinutes open={open} message={"Uploading Attachment..."}/>
        <CardHeader title='Add Attachments'/>
        <CardContent>
            <input
                hidden
                onChange={handleFileChange}
                onClick={onInputClick}
                id='filePickerComponentWrapper'
                accept={'application/pdf'}
                type="file"
                ref={inputRef}/>

            <Grid
                container
                direction="column"
                rowSpacing={1}
                justifyContent="flex-start"
                alignItems="stretch"
            >
                <Grid item>
                    <DropContainer
                        onDragEnter={hasUploadPermissions?handleDragEnter:undefined}
                        onDragOver={hasUploadPermissions?handleDragOver:undefined}
                        onDragLeave={hasUploadPermissions?handleDragLeave:undefined}
                        onDrop={hasUploadPermissions?handleDrop:undefined}
                        style={{
                            backgroundColor: getBackgroundColorForDropZone(),
                            borderColor: uploadError ? theme.palette.error.main : theme.palette.primary.main
                        }}
                    >
                        <DropzoneIcon style={{marginBottom: '1rem', pointerEvents: 'none'}}/>
                        <Typography
                            style={{display: 'flex', fontWeight: 'bold', textWrap: 'nowrap', pointerEvents: 'none'}}
                            component={'div'}
                            color={hasUploadPermissions ? theme.palette.text.primary : theme.palette.text.disabled}
                        >
                            Drop your file here, or&nbsp;
                            <Link
                                onClick={handleBrowseClick}
                                underline={hasUploadPermissions ? "hover" : "none"}
                                style={{fontWeight: 'bold', cursor: 'pointer', pointerEvents: 'fill'}}
                                color={hasUploadPermissions ? 'primary' : theme.palette.text.disabled}
                            >
                                browse
                            </Link>
                        </Typography>
                        <Typography style={{pointerEvents: 'none'}} variant="body2" color={'textSecondary'}>Supports
                            PDF</Typography>
                    </DropContainer>
                </Grid>
                {file ? <Grid item> <AlertWrapper
                    icon={<AttachFileIconWrapper fontSize="inherit"/>}
                    action={<IconButton size="small"
                                        onClick={handleClearFileSelection}><HighlightOffIconWrapper/></IconButton>}>
                    <Typography variant='subtitle2' style={{fontWeight: '500'}}
                                color={'textPrimary'}>{file.name} </Typography>
                </AlertWrapper>
                </Grid> : undefined}

                <Grid item>
                    <TextField
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        required
                        inputProps={{maxLength: 50}}
                        helperText={`${name.length}/50`}
                        autoComplete='off'
                        variant="filled"
                        label='Name'/>
                </Grid>
                <Grid item>
                    <TextField
                        onChange={(e) => setDescription(e.target.value)}
                        value={description}
                        inputProps={{maxLength: 44}}
                        helperText={`${description.length}/44`}
                        autoComplete='off'
                        fullWidth
                        required
                        variant="filled"
                        label='Description'/>
                </Grid>
                <Grid
                    item
                    container
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center">
                    <Grid item>
                        <Typography variant="body2" color='textSecondary'>* Indicates required fields</Typography>
                    </Grid>
                    <Grid item>
                        <Button onClick={handleUploadClick} disabled={uploadDisabled} size='small' variant='contained'
                                color='primary'>Upload Attachment</Button>
                    </Grid>
                </Grid>
            </Grid>
        </CardContent>

    </Card>

}

interface AttachmentListItem {
    permissions: Permissions | null,
    userProfile?: UserProfile | null,
    attachmentMetaData: AttachmentMetaData
    onAttachmentDelete: (id: number) => void
    onAttachmentKick: (id: number) => void
    onAttachmentDownload: (attachment: AttachmentMetaData) => void
}


function AttachmentListItem(props: AttachmentListItem) {

    const {
        attachmentMetaData, onAttachmentDelete, onAttachmentKick, onAttachmentDownload,
        permissions, userProfile
    } = props;
    const {xrefId, attachmentId} = attachmentMetaData.id;
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const theme = useTheme();
    const {isMobile} = useContext(ThemeProviderContext)
    const {isAuthorizedForAttAdd, isAuthorizedForAttDelete} = {...permissions};
    const isAttachmentDisabled = attachmentMetaData.routingType === "K" ||
        attachmentMetaData.status === AttachmentStatuses.KICKED || attachmentMetaData.status === AttachmentStatuses.DEACTIVATED;
    const userProfileName = userProfile && (
        userProfile.middleInitial !== "!!NOT_SET!!" ? `${userProfile.firstName} ${userProfile.middleInitial}. ${userProfile.lastName}` :
            `${userProfile.firstName} ${userProfile.lastName}`
    );
    const uploadUser = userProfile ? userProfileName : attachmentMetaData.username;
    const cpjSignaturesRequest = useSelector<RootState, CPJSignaturesState | undefined>(
        (state: RootState) => selectCPJSignatures(state, xrefId)
    );
    const cpjSignatures = cpjSignaturesRequest?.data;

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    function handleDelete() {
        onAttachmentDelete(attachmentMetaData.id.attachmentId);
        handleClose();
    }

    function handleKick() {
        onAttachmentKick(attachmentMetaData.id.attachmentId);
        handleClose();
    }

    function handleDownload() {
        onAttachmentDownload(attachmentMetaData);
        handleClose();
    }

    function wasAttachmentUploadedBySignature() {
        let isSignatureAttachment = false;

        if (cpjSignatures) {
            cpjSignatures.forEach((cpjSignature: SignatureWithOQESAndFiller) => {
               const {routingType} = cpjSignature.signature;
               cpjSignature.oqesCollection.forEach((oqe: SignaturesOQES) => {
                   const {collectionName} = oqe;
                   const isAttachmentFound = parseInt(oqe.value) === attachmentId &&
                                             routingType === attachmentMetaData.routingType;
                   if (collectionName === "ATTACHMENT_COLLECTION" && isAttachmentFound) {
                       isSignatureAttachment = true;
                   }
               });
            });
        }

        return isSignatureAttachment;
    }

    return <Paper style={{width: '100%', padding: '1rem 1.5rem'}}>
        <Grid
            container
            columnSpacing={1}
            rowSpacing={isMobile ? 2 : undefined}
        >
            <Grid item xs={12} sm={6} justifyContent={'center'}>
                <div style={{display: 'flex', justifyItems: 'center', alignItems: 'center', gap: '1rem'}}>
                    <div style={{
                        minWidth: '1rem',
                        display: 'flex',
                        justifyItems: 'center',
                        alignItems: 'center'
                    }}>{mapFileTypeToIcon(attachmentMetaData.attachmentType || "")}  </div>
                    <div>
                        <Typography variant="subtitle2">
                            {`${attachmentMetaData.attachmentTitle} (${mapFileTypeToString(attachmentMetaData.attachmentType || "")})`}
                        </Typography>
                        <Typography
                            variant="caption"
                            color='textSecondary'
                            style={{alignSelf: 'center'}}
                        >
                            {`Uploaded ${D604DateFormat(attachmentMetaData.createdTime)} by ${uploadUser}`}
                        </Typography>
                    </div>
                </div>
                {isMobile && <div style={{marginLeft: '2rem', marginTop: '.5rem'}}>
                    <Typography variant="caption" color={theme.palette.text.disabled}>
                        {attachmentMetaData.attachmentComment}
                    </Typography>
                </div>
                }
            </Grid>
            {!isMobile &&
            <Grid
                item
                sm={2}
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
            >
                <Typography variant="caption" color={theme.palette.text.disabled}>
                    {attachmentMetaData.attachmentComment}
                </Typography>
            </Grid>
            }
            <Grid container item xs={12} md={4} justifyContent="flex-end" alignItems={'center'}>
                {(attachmentMetaData.routingType !== "O") ?
                    <Grid item>
                        <AvatarGroup size='small'>
                            <Chip
                                sx={{
                                    alignSelf: "center",
                                    marginRight: isAttachmentDisabled || wasAttachmentUploadedBySignature()? "1rem" : "0"
                                }}
                                size={"small"}
                                label={`Seq ${attachmentMetaData.xrefSeq}`}
                            />
                            {isAttachmentDisabled ? <Tooltip title={"Disabled"}>
                                <AvatarRed>
                                    <ReportGmailerrorredIcon fontSize="small"/>
                                </AvatarRed>
                            </Tooltip> : undefined}
                            {wasAttachmentUploadedBySignature() ?
                                <Tooltip title={"Signature Attachment"}>
                                    <AvatarBlue>
                                        <DriveFileRenameOutlineIcon fontSize="small"/>
                                    </AvatarBlue>
                                </Tooltip> : undefined}

                        </AvatarGroup>
                    </Grid>
                    : undefined}
                <Grid item>
                    <Tooltip title={"More"}>
                        <span>
                            <IconButton onClick={handleClick} size="medium">
                                <MoreVertIcon fontSize="medium"/>
                            </IconButton>
                        </span>
                    </Tooltip>
                </Grid>
            </Grid>

        </Grid>
        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}>
            <MenuItem onClick={handleDownload}>Download Attachment</MenuItem>
            {isAuthorizedForAttAdd === "Y" &&
            <MenuItem onClick={handleKick} disabled={isAttachmentDisabled}>Disable Attachment</MenuItem>
            }
            {isAuthorizedForAttDelete === "Y" && <Divider sx={{my: 0.5}}/>}
            {isAuthorizedForAttDelete === "Y" && <MenuItem onClick={handleDelete}>Delete Attachment</MenuItem>}
        </Menu>
    </Paper>
}