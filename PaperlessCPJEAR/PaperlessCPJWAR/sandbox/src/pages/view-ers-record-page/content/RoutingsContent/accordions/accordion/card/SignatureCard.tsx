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
    PaperProps,
    styled,
    Theme,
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
import React, {useContext} from "react";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";
import {AttachmentMetaData} from "../../../../../../../model/internal/Miscellaneous";
import {GET_ATTACHMENT_BLOB} from "../../../../../../../constants/Urls";
import axios from "axios";
import {
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    HIDDEN_OQE
} from "../../../../../../../constants/Strings";
import {AlertDialogProps, ThemeProviderContext} from "@d604/origin-ui";
import {setAlertDialogProps} from "../../../../../../../redux/actions";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../../../../../../../redux/store";
import {selectUserProfileRequest} from "../../../../../../../redux/selectors";
import {UserFullNameAndBadge} from "../../../../../../../components/user/UserFullNameAndBadge";
import AdjustIcon from '@mui/icons-material/Adjust';
import {getCollectionTitle} from "../../../../../signatures/helpers";
import {isStructural} from "../../../../../../../utils/processTypeChecks";


const HeaderText = ((props: TypographyProps) => (
    <Typography
        style={{marginBottom: '.5rem'}}
        variant={'subtitle1'}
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

const SectionContainer = styled("div")({});

const Gap = ((props: PaperProps) => {
    const {isMobile} = useContext(ThemeProviderContext)

    return <div
        style={{
            height: isMobile ? '1rem' : '1.5rem',
        }}
        {...props}
    />
});

const OqeContainer = ((props: PaperProps) => {
    const {isMobile} = useContext(ThemeProviderContext)

    return <Paper
        sx={(theme: Theme) => ({
            display: 'flex',
            flexDirection: 'column',
            gap: '.5rem',
            padding: isMobile ? '1rem' : '1.5rem',
            backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.200'
        })}
        elevation={0}
        {...props}
    />
});

const KeyValueContainer = styled("div")({
    display: "flex",
    gap: '1rem'
});

export function SignatureCard(props: SignatureCardProps) {

    const {
        badge, dateTime, signType, adminSignType, modifiedTime, kicked,
        oqesCollection, comments, additionalInfo, id
    } = props.signature;

    const processType = props.processType

    // TODO filtering out collection titles that come from the backend (they can be removed now since we display oqes a bit differently )
    // TODO make sure to do all collection types here
    const actualOqeCollections = oqesCollection
        .filter(oqe => oqe.collectionName?.includes("_COLLECTION"))
        .filter(oqe => (oqe.collectionName !== "RT_STATIONS_COLLECTION" && oqe.collectionName !== "SHEET_FAB_VT_INSP_COLLECTION" && oqe.collectionName !== "FINAL_DMG_VT_COLLECTION" && oqe.collectionName !== "SHT_LAND_VT_COLLECTION"))

    //console.log("ACTUAL OQE", actualOqeCollections)
    const normalOqes = oqesCollection.filter(oqe => !oqe.collectionName?.includes("_COLLECTION") && oqe.displayName !== HIDDEN_OQE);

    const dispatch = useDispatch();
    const {isMobile} = useContext(ThemeProviderContext)
    const collectionTitleTracker: { [key: string]: string } = {}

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

            case("P"):
                return "PREV";

            default:
                return "SAT";

        }
    })();

    const StatusChip = (() => {

        // Use of any here since variant ghost is a custom Origin-UI variant
        const chipProps: any = {
            style: {
                width: isMobile ? '100%' : '',
            },
            variant: 'ghost',
            label: statusString
        }

        switch (signType) {
            case("Z"):
                return <Chip color={'warning'} {...chipProps}/>;
            case("K"):
                return <Chip color={'error'} {...chipProps}/>;
            case("A"):
                return <Chip color={'secondary'} {...chipProps}/>;
            default:
                return <Chip color={"success"} {...chipProps}/>;
        }
    });

    const OwlButton = (() => (
        <Tooltip title={"OWL Phonebook"}>
                    <span>
                        <IconButton size={'small'} target="_blank"
                                    href="https://ebdtw-prd.ebnet.gdeb.com/OWL/Phonebook">
                            <ImportContactsOutlined fontSize={'inherit'}/>
                        </IconButton>
                    </span>
        </Tooltip>
    ));

    return <Paper
        variant={'outlined'}
        style={{
            boxShadow: "none"
        }}
    >
        <Grid container spacing={2} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem'
        }}>
            <Grid xs={12} md={6} item style={{display: "flex", alignItems: 'center'}}>
                <Avatar sx={{backgroundColor: 'grey.600'}}>
                    {avatar}
                </Avatar>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '1rem'}}>
                    <div style={{display: 'flex',}}>
                        <Typography variant={'subtitle1'}>
                            <UserFullNameAndBadge badge={badge}/>
                        </Typography>
                        <OwlButton/>
                    </div>
                    <Typography variant={"caption"} color={'text.secondary'}>
                        {D604DateFormat(dateTime)}
                    </Typography>
                </div>
            </Grid>
            <Grid xs={12} md item style={{display: "flex", justifyContent: 'flex-end'}}>
                <StatusChip/>
            </Grid>
        </Grid>
        <Accordion
            disableGutters
            sx={{
                borderRadius: '1rem',
                boxShadow: "none",
                '&.MuiPaper-root': {
                    borderBottomLeftRadius: '1rem',
                    borderBottomRightRadius: '1rem'
                },
                '::before': {
                    opacity: `1 !important`
                }
            }}
            onChange={handleExpand}
        >
            <AccordionSummary
                expandIcon={<ExpandMore/>}
            >

                <div
                    style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%'}}>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                        <Icon sx={{color: 'text.disabled', marginRight: '.5rem'}}>
                            <CommentOutlined/>
                        </Icon>
                        <Typography variant={'body2'}>
                            {comments || '--'}
                        </Typography>
                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{display: 'flex', alignItems: 'center'}}>
                        {!!attachments?.length &&
                        <Box sx={{display: "flex", gap: '.25rem', marginRight: '.5rem', color: 'text.secondary'}}>
                            <AttachFileOutlined/>
                            <Typography>
                                {attachments.length}
                            </Typography>
                        </Box>}
                        </div>
                        <div style={{display: 'flex', alignItems: 'center'}}>
                            {normalOqes.find((oqe) => oqe.name === "WASHER_LAYER" && oqe.value === "YES") &&
                            <Box sx={{display: "flex", gap: '.25rem', marginRight: '.5rem', color: 'text.secondary'}}>
                                <Tooltip title={"Washer Layer"}>
                                    <Icon sx={{color: 'text.disabled'}}>
                                        <AdjustIcon/>
                                    </Icon>
                                </Tooltip>
                            </Box>}
                        </div>
                    </div>
                </div>
            </AccordionSummary>
            <AccordionDetails
                sx={{
                    padding: isMobile ? '1rem' : '.5rem 1.5rem 1.5rem',
                    '& .MuiPaper-root': {
                        borderBottomLeftRadius: '1rem',
                        borderBottomRightRadius: '1rem'
                    }
                }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <SectionContainer>
                            <OqeContainer>
                                <HeaderText>
                                    Additional Signature Details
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
                            </OqeContainer>
                            <Gap/>
                            <OqeContainer>
                                <HeaderText>
                                    Objective Quality Evidence (OQE)
                                </HeaderText>
                                {(normalOqes.length || actualOqeCollections.length) ?
                                    <>
                                        {normalOqes.map((oqe, index: number) => (
                                            oqe.name ? <KeyValueContainer key={`${id}-${oqe.name}-${index}`}>
                                                <BodyKeyText>
                                                    {oqe.displayName}
                                                </BodyKeyText>
                                                <BodyValueText>
                                                    {oqe.value === "NA" ? "N/A" : oqe.value === "NO" ? "No" : oqe.value === "YES" ? "Yes" : oqe.value === " " ? "--" : oqe.value}
                                                </BodyValueText>
                                            </KeyValueContainer> : <></>
                                        ))
                                        }
                                        {/* TODO Make sure to handle new title if ever new collection is added to the database, also to handle LEAD and POLY collections  */}
                                        {actualOqeCollections.map((oqe, index: number) => {

                                            const collectionName = oqe?.collectionName === "FILLERS_COLLECTION" ? "FILLERS_COLLECTION" : oqe?.collectionName?.substring(0, oqe?.collectionName?.lastIndexOf("=)"));
                                            const collectionCount = (oqe?.collectionName === "FILLERS_COLLECTION" ? oqe?.displayName?.at(-1) : oqe?.name?.substring(oqe?.name?.lastIndexOf("_") + 1, oqe?.name?.length)) || "";
                                            const jointName = oqe?.collectionName?.substring(oqe?.collectionName?.lastIndexOf("=)") + 2, oqe?.collectionName?.length);

                                            const title = getCollectionTitle(collectionName, collectionCount, jointName)

                                            return oqe.name ? <div key={`${index}-${id}-${oqe.name}-`}>
                                                {/* Handling the tile for Layers collection  */}
                                                {!collectionTitleTracker[collectionCount] && (collectionTitleTracker[collectionCount] = title) ?
                                                    <Typography color={'textSecondary'} sx={{margin: '1rem 0rem .5rem'}}
                                                                variant="subtitle2">
                                                        {title}
                                                    </Typography> : null}
                                                <KeyValueContainer>
                                                    <BodyKeyText>
                                                        {oqe.displayName}
                                                    </BodyKeyText>
                                                    <BodyValueText>
                                                        {oqe.value === "NA" ? "N/A" : oqe.value === "NO" ? "No" : oqe.value === "YES" ? "Yes" : oqe.value === " " ? "--" : oqe.value}
                                                    </BodyValueText>
                                                </KeyValueContainer></div> : <></>
                                        })
                                        }
                                    </>
                                    :
                                    <BodyKeyText fontStyle={"italic"}>
                                        There is no OQE for this Signature Type.
                                    </BodyKeyText>}
                            </OqeContainer>
                        </SectionContainer>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <SectionContainer>
                            {isStructural(processType) && <div>
                            <OqeContainer>
                                <HeaderText>
                                    Additional Info
                                </HeaderText>
                                <BodyValueText style={{width: '100%'}}>
                                    {additionalInfo || "--"}
                                </BodyValueText>
                            </OqeContainer>
                            <Gap/>
                            </div>}

                            {!isStructural(processType) && <div><OqeContainer>
                                <HeaderText>
                                    Comments
                                </HeaderText>
                                <BodyValueText style={{width: '100%'}}>
                                    {comments || "--"}
                                </BodyValueText>
                            </OqeContainer>
                                <Gap/>
                            </div>
                            }
                            <OqeContainer>
                                <HeaderText>
                                    Attachments
                                </HeaderText>
                                <div style={{display: 'flex', gap: '.5rem'}}>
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
                                        <BodyKeyText fontStyle={"italic"} style={{width: '100%'}}>
                                            This signature doesn't have any attachments.
                                        </BodyKeyText>}
                                </div>
                            </OqeContainer>
                        </SectionContainer>
                    </Grid>
                </Grid>
            </AccordionDetails>
        </Accordion>
    </Paper>
}