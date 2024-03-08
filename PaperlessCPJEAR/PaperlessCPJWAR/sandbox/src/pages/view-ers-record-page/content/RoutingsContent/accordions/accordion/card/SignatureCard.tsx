import {SignatureCardProps} from "./SignatureCardProps";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Avatar,
    Box,
    Chip,
    Grid,
    Icon,
    IconButton,
    Paper,
    Skeleton,
    styled,
    Tooltip,
    Typography,
    TypographyProps,
} from "@mui/material";
import {
    AttachFileOutlined,
    CommentOutlined,
    ExpandMore,
    ImportContactsOutlined,
    PersonOutlineOutlined
} from "@mui/icons-material";
import React, {useEffect} from "react";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";
import {AttachmentMetaData} from "../../../../../../../model/internal/Miscellaneous";
import {GET_ATTACHMENT_BLOB} from "../../../../../../../constants/Urls";
import axios from "axios";
import {DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE} from "../../../../../../../constants/Strings";
import {AlertDialogProps} from "@d604/origin-ui";
import {getUserProfile, setAlertDialogProps} from "../../../../../../../redux/actions";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../../../../redux/store";
import {selectUserProfileRequest} from "../../../../../../../redux/selectors";
import {UserProfile} from "../../../../../../../model";
import {UserFullNameAndBadge} from "../../../../../../../components/user/UserFullNameAndBadge";


const HeaderText = ((props: TypographyProps) => (
    <Typography
        variant={'subtitle2'}
        {...props}
    />
));

const BodyKeyText = ((props: TypographyProps) => (
    <Typography
        sx={{width: '50%', color: 'text.secondary'}}
        variant={'body2'}
        {...props}
    />
));

const BodyValueText = ((props: TypographyProps) => (
    <Typography
        style={{width: '50%'}}
        variant={'body2'}
        {...props}
    />
));

const SectionContainer = styled("div")({
    display: 'flex',
    flexDirection: 'column',
    gap: '.5rem'
});

const KeyValueContainer = styled("div")({
    display: "flex",
    gap: '1rem'
});

export function SignatureCard(props: SignatureCardProps) {

    const dispatch = useDispatch();

    const {
        badge, dateTime, signType, adminSignType, modifiedTime, kicked,
        oqesCollection, comments, id
    } = props.signature;

    const attachments = props.signature.attachments?.filter((attachment) => attachment.status !== "DELETED");

    const userData = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data;

    function handleExpand(_: any, expanded: boolean) {
        props.onExpand?.(id, expanded)
    }

    function handleDownload(attachment: AttachmentMetaData) {
        (async () => {
            try {
                const payload = {
                    xrefId: attachment.id.xrefId,
                    attachmentIds: [attachment.id.attachmentId],
                };

                const responseData = (await axios.post(GET_ATTACHMENT_BLOB, payload)).data.data;

                const binaryString = Array.from(new Uint8Array(responseData.blobAndInfoList[0].attachment), byte =>
                    String.fromCharCode(byte)).join("");

                // replace spaces with underscores for download
                const formattedFileName = attachment.attachmentTitle.replace(/ /g, "_");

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

    const avatar = (() => {

        if (userData?.firstName) {

            const firstLetter = userData.firstName.charAt(0);
            const secondLetter = userData.lastName.charAt(0);

            return firstLetter + secondLetter

        } else {
            return <PersonOutlineOutlined/>
        }
    })();

    const statusString = (() => {
        switch (signType) {
            case("Z"):
                return "PARTIAL";

            case("K"):
                return "KICK";

            case("A"):
                return "AUDIT";

            default:
                return "SAT";

        }
    })();

    const StatusChip = (() => {
        switch (signType) {
            case("Z"):
                return <Chip color={'warning'} variant={"ghost"} label={statusString}/>;
            case("K"):
                return <Chip color={'error'} variant={"ghost"} label={statusString}/>;
            case("A"):
                return <Chip color={'secondary'} variant={"ghost"} label={statusString}/>;
            default:
                return <Chip color={"success"} variant={"ghost"} label={statusString}/>;
        }
    });

    return <Paper
        variant={'outlined'}
        sx={({palette}) => ({backgroundColor: palette.mode === 'dark' ? 'grey.900' : 'grey.100', boxShadow: "none"})}>
        <div style={{
            display: 'flex',
            width: '100%',
            alignItems: 'center',
            padding: '1rem'
        }}>
            <div style={{display: "flex", alignItems: 'center', width: '100%'}}>
                <Avatar sx={{backgroundColor: 'grey.600'}}>
                    {avatar}
                </Avatar>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '1rem'}}>
                    <Typography variant={'subtitle1'}>
                        <UserFullNameAndBadge badge={badge}/>
                    </Typography>
                    <Typography variant={"caption"} color={'text.secondary'}>
                        {D604DateFormat(dateTime)}
                    </Typography>
                </div>
            </div>
            <StatusChip/>
            <div style={{width: '100%', justifyContent: 'flex-end', display: 'flex'}}>
                <Tooltip title={"OWL Phonebook"}>
                    <span>
                        <IconButton target="_blank" href="https://ebdtw-prd.ebnet.gdeb.com/OWL/Phonebook">
                            <ImportContactsOutlined/>
                        </IconButton>
                    </span>
                </Tooltip>
            </div>
        </div>
        <Accordion
            sx={({palette}) => ({
                backgroundColor: palette.mode === 'dark' ? 'grey.900' : 'grey.100',
                borderRadius: '1rem',
                boxShadow: "none",
                '&.MuiPaper-root': {
                    borderBottomLeftRadius: '1rem',
                    borderBottomRightRadius: '1rem'
                }
            })}
            onChange={handleExpand}
        >
            <AccordionSummary
                expandIcon={<ExpandMore/>}
            >
                {!props?.isExpanded &&
                <div
                    style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%'}}>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                        {comments && <>
                            <Icon sx={{color: 'text.disabled', marginRight: '.5rem'}}>
                                <CommentOutlined/>
                            </Icon>
                            <Typography variant={'body2'}>
                                {comments}
                            </Typography>
                        </>}
                    </div>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                        {!!attachments?.length &&
                        <Box sx={{display: "flex", gap: '.25rem', marginRight: '.5rem', color: 'text.secondary'}}>
                            <AttachFileOutlined/>
                            <Typography>
                                {attachments.length}
                            </Typography>
                        </Box>}
                    </div>
                </div>}
            </AccordionSummary>
            <AccordionDetails
                sx={{
                    padding: '.5rem 1.5rem 1.5rem',
                    '& .MuiPaper-root': {
                        borderBottomLeftRadius: '1rem',
                        borderBottomRightRadius: '1rem'
                    }
                }}>
                <Grid container spacing={3}>
                    <Grid item xs>
                        <SectionContainer>
                            <HeaderText>
                                Addition Signature Details
                            </HeaderText>
                            <KeyValueContainer>
                                <BodyKeyText>
                                    Signature Type
                                </BodyKeyText>
                                <BodyValueText>
                                    {`${statusString} (${signType})`}
                                </BodyValueText>
                            </KeyValueContainer>
                            <KeyValueContainer>
                                <BodyKeyText>
                                    Admin Signed
                                </BodyKeyText>
                                <BodyValueText>
                                    {adminSignType || "--"}
                                </BodyValueText>
                            </KeyValueContainer>
                            <KeyValueContainer>
                                <BodyKeyText>
                                    Modified Date
                                </BodyKeyText>
                                <BodyValueText>
                                    {D604DateFormat(modifiedTime) || "--"}
                                </BodyValueText>
                            </KeyValueContainer>
                            <KeyValueContainer>
                                <BodyKeyText>
                                    Kicked
                                </BodyKeyText>
                                <BodyValueText>
                                    {kicked || "--"}
                                </BodyValueText>
                            </KeyValueContainer>
                            <div style={{height: '1rem'}}/>
                            <HeaderText>
                                Objective Quality Evidence (OQE)
                            </HeaderText>
                            {oqesCollection.length ?
                                oqesCollection.map((oqe, index: number) => (
                                    oqe.name ? <KeyValueContainer key={`${id}-${oqe.name}-${index}`}>
                                        <BodyKeyText>
                                            {oqe.displayName}
                                        </BodyKeyText>
                                        <BodyValueText>
                                            {oqe.value === "NA" ? "N/A" : oqe.value === "NO" ? "No" : oqe.value === "YES" ? "Yes" : oqe.value === " " ? "--" : oqe.value}
                                        </BodyValueText>
                                    </KeyValueContainer> : <></>
                                )) :
                                <BodyKeyText fontStyle={"italic"}>
                                    There is no OQE for this Signature Type.
                                </BodyKeyText>}
                        </SectionContainer>
                    </Grid>
                    <Grid item xs>
                        <SectionContainer>
                            <HeaderText>
                                Comments
                            </HeaderText>
                            <BodyValueText>
                                {comments || "--"}
                            </BodyValueText>
                            <div style={{height: '1rem'}}/>
                            <HeaderText>
                                Attachments
                            </HeaderText>
                            <div style={{display: 'flex', flexDirection: 'column', gap: '.5rem'}}>
                                {attachments?.length ? attachments.map((attachment) => (
                                        <Tooltip key={`attachment-${attachment.id.attachmentId}`} title={"Download"}>
                                            <span>
                                                <Chip
                                                    style={{cursor: "pointer"}}
                                                    onClick={_ => handleDownload(attachment)}
                                                    icon={<AttachFileOutlined/>}
                                                    variant={'outlined'}
                                                    label={attachment.attachmentTitle}/>
                                            </span>
                                        </Tooltip>

                                    )) :
                                    <BodyKeyText fontStyle={"italic"}>
                                        This signature doesn't have any attachments.
                                    </BodyKeyText>}
                            </div>
                        </SectionContainer>
                    </Grid>
                </Grid>
            </AccordionDetails>
        </Accordion>
    </Paper>
}