import {SignatureCardProps} from "./SignatureCardProps";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Avatar,
    Button,
    Chip,
    Grid,
    Icon,
    Paper,
    styled,
    Tooltip,
    Typography,
    TypographyProps,
} from "@mui/material";
import {AttachFileOutlined, CommentOutlined, ExpandMore, Launch, PersonOutlineOutlined} from "@mui/icons-material";
import React from "react";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";
import {AttachmentMetaData} from "../../../../../../../model/internal/Miscellaneous";
import {GET_ATTACHMENT_BLOB} from "../../../../../../../constants/Urls";
import axios from "axios";
import {
    DEFAULT_ERROR_ALERT_MESSAGE, GENERIC_ERROR_ALERT_MESSAGE,
    GENERIC_ERROR_ALERT_TITLE,
    SEARCH_ERROR_ALERT_MESSAGE,
    SEARCH_ERROR_ALERT_TITLE
} from "../../../../../../../constants/Strings";
import {AlertDialogProps} from "@d604/origin-ui";
import {setAlertDialogProps} from "../../../../../../../redux/actions";
import {useDispatch} from "react-redux";


const HeaderText = ((props: TypographyProps) => (
    <Typography
        variant={'subtitle2'}
        {...props}
    />
))

const BodyKeyText = ((props: TypographyProps) => (
    <Typography
        sx={{width: '50%', color: 'text.secondary'}}
        variant={'body2'}
        {...props}
    />
))

const BodyValueText = ((props: TypographyProps) => (
    <Typography
        style={{width: '50%'}}
        variant={'body2'}
        {...props}
    />
))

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

    const dispatch = useDispatch()

    if (props.signature) {

        const {
            badge, dateTime, signType, adminSignType, modifiedTime, kicked,
            oqesCollection, comments, attachments, id
        } = props.signature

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

                    const responseData = (await axios.post(GET_ATTACHMENT_BLOB, payload)).data.data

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
                            onClose: () => {}
                        };
                        dispatch(setAlertDialogProps(alertDialogProps));
                    }

                    const alertDialogProps: AlertDialogProps = {
                        title: GENERIC_ERROR_ALERT_TITLE,
                        message: GENERIC_ERROR_ALERT_MESSAGE,
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                        action: "Close"
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            })()
        }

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
        })()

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
        })

        return <Paper sx={{backgroundColor: 'grey.200', boxShadow: "none"}}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                padding: '1rem'
            }}>
                <div style={{display: "flex", alignItems: 'center'}}>
                    <Avatar>
                        <PersonOutlineOutlined/>
                    </Avatar>
                    <div style={{display: 'flex', flexDirection: 'column', marginLeft: '1rem'}}>
                        <Typography variant={'subtitle1'}>
                            {`${badge} (${badge})`}
                        </Typography>
                        <Typography variant={"caption"} color={'text.secondary'}>
                            {D604DateFormat(dateTime)}
                        </Typography>
                    </div>
                </div>
                <StatusChip/>
                <Button startIcon={<Launch/>} target="_blank" href="https://ebdtw-prd.ebnet.gdeb.com/OWL/Phonebook"
                        variant={"outlined"}>
                    OWL PhoneBook
                </Button>
            </div>
            <Accordion
                sx={{
                    backgroundColor: 'grey.200',
                    borderRadius: '1rem',
                    boxShadow: "none",
                    '&.MuiPaper-root': {
                        borderBottomLeftRadius: '1rem',
                        borderBottomRightRadius: '1rem'
                    }
                }}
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
                                <Tooltip title={"Has Comment(s)"}>
                                    <span>
                                        <Icon sx={{color: 'text.disabled', marginRight: '.5rem'}}>
                                            <CommentOutlined/>
                                        </Icon>
                                    </span>
                                </Tooltip>
                                {comments}
                            </>}
                        </div>
                        <div style={{display: 'flex', alignItems: 'center'}}>
                            {!!attachments?.length && <Chip
                                icon={<AttachFileOutlined/>}
                                variant={'outlined'}
                                label={"Attachment(s)"}
                                style={{marginRight: '.5rem'}}
                            />
                            }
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
                        <Grid item direction={"column"} xs>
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
                                    oqesCollection.map((oqe) => (
                                        oqe.name ? <KeyValueContainer>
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
                                    </BodyKeyText>
                                }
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
                                            <Tooltip key={attachment.id.attachmentId} title={"Download"}>
                                                <span>
                                                    <Chip
                                                        style={{cursor: "pointer"}}
                                                        onClick={_ => handleDownload(attachment)}
                                                        icon={<AttachFileOutlined/>}
                                                        variant={'outlined'}
                                                        label={attachment.attachmentTitle}
                                                    />
                                                </span>
                                            </Tooltip>

                                        )) :
                                        <BodyKeyText fontStyle={"italic"}>
                                            This signature doesn't have any attachments.
                                        </BodyKeyText>
                                    }
                                </div>
                            </SectionContainer>
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>
        </Paper>
    }
    return <Paper
        variant="outlined"
        style={{display: "flex", alignItems: "center", justifyContent: 'center', height: '10rem'}}
    >
        No Previous Signatures yet!
    </Paper>
}