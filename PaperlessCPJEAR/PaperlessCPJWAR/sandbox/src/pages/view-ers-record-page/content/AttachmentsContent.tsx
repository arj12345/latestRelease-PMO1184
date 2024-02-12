import {
    Alert,
    Avatar,
    AvatarGroup,
    Button,
    Card,
    CardContent,
    CardHeader,
    Divider,
    Grid,
    IconButton,
    Link,
    Menu,
    MenuItem,
    Paper,
    styled,
    TextField,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {AttachmentMetaData} from "../../../model/internal/Miscellaneous";
import {ContentProps} from "./ContentProps";
import React, {useEffect} from "react";
import DoNotStepIcon from '@mui/icons-material/DoNotStep';
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {DropzoneIcon} from "../../../svg/DropzoneIcon";
import AttachFileIcon from '@mui/icons-material/AttachFile';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import {isValidFileType, mapFileTypeToIcon, mapFileTypeToString} from "../../../utils/attachments";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../../../redux/store";
import {selectAttachments} from "../../../redux/selectors";
import {getAttachments} from "../../../redux/actions";
import {DEFAULT_ERROR_ALERT_MESSAGE} from "../../../constants/Strings";

const AvatarRed = styled(Avatar)(({theme}) => ({
    backgroundColor: theme.palette.error.main
}));

const AvatarBlue = styled(Avatar)(({theme}) => ({
    backgroundColor: theme.palette.primary.main
}));

const AlertWrapper = styled(Alert)(({theme}) => ({
    backgroundColor: theme.palette.background.default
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

const BlankCanvas = styled("div")(({theme}) => ({
    border: `.125rem dashed ${theme.palette.text.disabled}`,
    height: '4.5rem',
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    color: theme.palette.text.disabled,
    borderRadius: '1rem',
}));

const DropContainer = styled('div')(({theme}) => ({
    transition: 'background-color .2s ease-in-out',
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem 1.5rem',
    border: '.125rem dashed',
    borderColor: theme.palette.primary.main,
    borderRadius: '1rem',
    textAlign: 'center',
    alignItems: 'center',
}));


export function AttachmentsContent({ersDetails, processType = "", addAlert, selectedSequence}: ContentProps) {
    const {xref} = ersDetails
    const dispatch = useDispatch()
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"));
    const attachments: AttachmentMetaData[] = useSelector((state: RootState) => selectAttachments(state, xref, processType))?.data || []

    useEffect(() => {
        (async () => {

            try {
                await dispatch(getAttachments({cancelTokenSource: null}, xref.toUpperCase(), processType));
            } catch (error) {

                const title = "Attachments failed to load!"
                addAlert({
                    key: title,
                    severity: "error",
                    title: title,
                    message: DEFAULT_ERROR_ALERT_MESSAGE
                })
            }
        })()
    }, [])

    const currentSeqAttachments = attachments.filter((att) => att.xrefSeq === selectedSequence)

    return <React.Fragment>
        <Grid
            container
            columnSpacing={3}
        >
            <Grid item xs={12} md={12} lg={8} xl={8}>
                <TypographyWithMargin children={`Current Sequence(${currentSeqAttachments.length})`}
                                      variant="subtitle1"/>
                <div style={{display: 'flex', flexDirection: 'column', gap: '.5rem'}}>
                    {currentSeqAttachments.length ? currentSeqAttachments.map((att) => (<AttachmentListItem
                        key={att.id.attachmentId} attachmentMetaData={att} onAttachmentDelete={() => {
                        //TODO
                    }}
                        onAttachmentKick={() => {
                            //TODO
                        }} onAttachmentDownload={() => {
                        //TO DO
                    }}/>)) : <BlankCanvas>No Attachments yet!</BlankCanvas>}
                </div>

                <TypographyWithMargin style={{marginTop: '1.5rem'}} children={`All Attachments(${attachments.length})`}
                                      variant="subtitle1"/>

                <div style={{display: 'flex', flexDirection: 'column', gap: '.5rem'}}>
                    {currentSeqAttachments.length ? attachments?.map((att: AttachmentMetaData) => {
                        return <AttachmentListItem key={att.id.attachmentId}
                                                   attachmentMetaData={att} onAttachmentDelete={() => {
                            //TODO
                        }}
                                                   onAttachmentKick={() => {
                                                       //TODO
                                                   }} onAttachmentDownload={() => {
                            //TO DO
                        }}/>
                    }) : <BlankCanvas>No Attachments yet!</BlankCanvas>}
                </div>
            </Grid>
            <Grid xs={12} md={12} lg={4} xl={4} item>
                {isMobile ? <div style={{height: '1rem'}}/> : undefined}
                <AddAttachmentCard/>
            </Grid>

        </Grid>

    </React.Fragment>
}

interface AddAttachmentCardProps {
    onAttachmentAdd?: Function
}

function AddAttachmentCard({onAttachmentAdd}: AddAttachmentCardProps) {
    const drop = React.useRef<any>();
    const [dragging, setDragging] = React.useState(false);
    const [file, setFile] = React.useState<File | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [name, setName] = React.useState('');
    const [description, setDescription] = React.useState('');
    const theme = useTheme();

    const uploadDisabled = !file || !name || !description;

    const handleClearFileSelection = () => setFile(null);

    function handleDragOver(e: any) {
        e.preventDefault();
        e.stopPropagation();
    };

    function handleDrop(e: any) {
        e.preventDefault();
        e.stopPropagation();

        const {files} = e.dataTransfer as DataTransfer;

        if (files?.length) {
            const fileType = files[0].type.toLowerCase();

            setDragging(false);
            if (isValidFileType(fileType)) {
                setFile(files[0]);
            }
        }
    };

    function handleDragEnter(e: any) {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
    };

    function handleDragLeave(e: any) {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
    };

    function handleBrowseClick(event: React.MouseEvent<HTMLElement>) {
        event.stopPropagation();
        inputRef?.current?.click();
    }

    function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
        const fileList = event.target.files;
        if (fileList?.length) {
            const fileType = fileList[0].type.toLowerCase();
            if (isValidFileType(fileType)) {
                setFile(fileList[0]);
            }
        }
    }

    function onInputClick(event: React.MouseEvent<HTMLInputElement>) {
        (event?.target as HTMLInputElement).value = '';
    }

    function handleUploadClick() {
        //TODO update this function to dispatch the action thunk to upload file and iis matadata via rest call
        const formData: any = new FormData();
        formData.append('file', file);

        //This might be different depending on what service takes as the body
        //dispatch(uploadAttachment({}, {
        // name: name,
        // description: description,
        // content: file    
        //}))
    }


    React.useEffect(() => {
        drop?.current?.addEventListener('dragover', handleDragOver);
        drop?.current?.addEventListener('drop', handleDrop);
        drop?.current?.addEventListener('dragenter', handleDragEnter);
        drop?.current?.addEventListener('dragleave', handleDragLeave);

        return () => {
            drop?.current?.removeEventListener('dragover', handleDragOver);
            drop?.current?.removeEventListener('drop', handleDrop);
            drop?.current?.removeEventListener('dragenter', handleDragEnter);
            drop?.current?.removeEventListener('dragleave', handleDragLeave);
        };
    }, [drop]);


    return <Card style={{width: '100%',}}>
        <CardHeader title='Add Attachments'/>
        <CardContent>
            <input
                hidden
                onChange={handleFileChange}
                onClick={onInputClick}
                id='filePickerComponentWrapper'
                accept={'image/png, image/jpeg, application/pdf, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/xls'}
                type="file"
                ref={inputRef}/>

            <Grid
                container
                direction="column"
                rowSpacing={4}
                justifyContent="flex-start"
                alignItems="stretch"
            >
                <Grid item>
                    <DropContainer
                        style={{backgroundColor: dragging ? 'rgba(51, 102, 255, .16)' : 'rgba(51, 102, 255, .04)'}}
                        ref={drop}>
                        <DropzoneIcon style={{marginBottom: '1rem', pointerEvents: 'none'}}/>
                        <Typography
                            style={{display: 'flex', fontWeight: 'bold', textWrap: 'nowrap', pointerEvents: 'none'}}
                            component={'div'}>
                            Drop your file here, or&nbsp;
                            <Link
                                onClick={handleBrowseClick}
                                underline="hover"
                                style={{fontWeight: 'bold', cursor: 'pointer', pointerEvents: 'fill'}}
                                color={'primary'}>browse</Link>
                        </Typography>
                        <Typography style={{pointerEvents: 'none'}} variant="body2" color={'textSecondary'}>Supports
                            PDF</Typography>
                    </DropContainer>
                </Grid>
                {file ? <Grid item> <AlertWrapper
                    icon={<AttachFileIconWrapper fontSize="inherit"/>}
                    action={<IconButton size="small"
                                        onClick={handleClearFileSelection}><HighlightOffIconWrapper/></IconButton>}>
                    <Typography variant="body1" style={{fontWeight: '500'}}
                                color={'textPrimary'}>{file.name} </Typography>
                </AlertWrapper>
                </Grid> : undefined}

                <Grid item>
                    <TextField
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        required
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
    attachmentMetaData: AttachmentMetaData
    onAttachmentDelete: (id: number) => void
    onAttachmentKick: (id: number) => void
    onAttachmentDownload: (id: number) => void
}


function AttachmentListItem({attachmentMetaData, onAttachmentDelete, onAttachmentKick, onAttachmentDownload}: AttachmentListItem) {

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"));

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const currentTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    function handleDelete(event: React.MouseEvent<HTMLElement>) {
        //TODO
        onAttachmentDelete(attachmentMetaData.id.attachmentId);
        handleClose();
    }

    function handleKick(event: React.MouseEvent<HTMLElement>) {
        //TODO
        onAttachmentKick(attachmentMetaData.id.attachmentId);
        handleClose();
    }

    function handleDownload(event: React.MouseEvent<HTMLElement>) {
        //TODO
        onAttachmentDownload(attachmentMetaData.id.attachmentId);
        handleClose();

    }

    return <Paper style={{width: '100%', padding: '1rem 1.5rem'}}>
        <Grid container columnSpacing={1} rowSpacing={isMobile ? 2 : undefined}>
            <Grid item xs={12} md={4} justifyContent={'center'}>
                <div style={{display: 'flex', justifyItems: 'center', alignItems: 'center', gap: '1rem'}}>
                    <div style={{
                        minWidth: '1rem',
                        display: 'flex',
                        justifyItems: 'center',
                        alignItems: 'center'
                    }}>{mapFileTypeToIcon(attachmentMetaData.attachmentType || "")}  </div>
                    <div>
                        <Typography
                            variant="subtitle2">{`${attachmentMetaData.attachmentTitle} (${mapFileTypeToString(attachmentMetaData.attachmentType || "")})`}</Typography>
                        <Typography variant="body2"
                                    color={'textSecondary'}>{attachmentMetaData.attachmentComment} </Typography>
                    </div>
                </div>
            </Grid>
            <Grid item xs={12} md={6}
                  container
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center">
                <Typography variant="caption" color='textSecondary'
                            style={{alignSelf: 'center', marginLeft: isMobile ? '2.25rem' : undefined}}>
                    {`Uploaded ${new Date(attachmentMetaData.createdTime).toLocaleString('en-US', {
                        timeZone: currentTimeZone,
                        timeZoneName: 'short'
                    })} by ${attachmentMetaData.username}`}
                </Typography>

            </Grid>
            <Grid container item xs={12} md={2} justifyContent="flex-end" alignItems={'center'}>
                {(attachmentMetaData.routingType !== "O") ?
                    <Grid item>
                        <AvatarGroup size='small'>
                            {attachmentMetaData.routingType === "K" ?
                                <AvatarRed><DoNotStepIcon fontSize="small"/></AvatarRed> : undefined}
                            {attachmentMetaData.routingType !== "O" && attachmentMetaData.routingType !== "K" ?
                                <AvatarBlue><DriveFileRenameOutlineIcon fontSize="small"/></AvatarBlue> : undefined}
                        </AvatarGroup>
                    </Grid>
                    : undefined}
                <Grid item>
                    <IconButton onClick={handleClick} size="medium"> <MoreVertIcon fontSize="medium"/></IconButton>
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
            <MenuItem onClick={handleDelete}>Download Attachment</MenuItem>
            <MenuItem onClick={handleKick}>Kick Attachment</MenuItem>
            <Divider sx={{my: 0.5}}/>
            <MenuItem onClick={handleDownload}>Delete Attachment</MenuItem>
        </Menu>
    </Paper>
}