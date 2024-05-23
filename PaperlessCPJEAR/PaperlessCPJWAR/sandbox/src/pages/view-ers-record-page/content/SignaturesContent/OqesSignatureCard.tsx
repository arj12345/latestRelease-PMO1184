import {
    Card, Chip,
    Grid,
    Paper,
    styled, Tooltip,
    Typography,
    TypographyProps
} from "@mui/material";
import React, {useContext} from "react";
import {D604DateFormat, ThemeProviderContext} from "@d604/origin-ui";
import {useDispatch, useSelector} from "react-redux";
import {DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE, HIDDEN_OQE} from "../../../../constants/Strings";
import {getCollectionTitle} from "../../signatures/helpers";
import {OqesSignatureCardProps} from "./OqesSignatureCardProps";
import {RootState} from "../../../../redux/store";
import {selectAttachments} from "../../../../redux/selectors";
import {AttachmentMetaData} from "../../../../model/internal/Miscellaneous";
import {AttachFileOutlined} from "@mui/icons-material";
import axios from "axios";
import {GET_ATTACHMENT_BLOB} from "../../../../constants/Urls";
import {AlertDialogProps} from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {setAlertDialogProps} from "../../../../redux/actions";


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

const SectionContainer = styled(Card)(({theme}) => ({
    padding: "2rem",
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[900],
    display: 'flex',
    flexDirection: 'column',
    gap: '.5rem'
}));

const KeyValueContainer = styled("div")({
    display: "flex",
    gap: '1rem'
});

export function OqesSignatureCard(props: OqesSignatureCardProps) {

    const {signature, oqesCollection, processType} = props;
    const {comments, modifiedTime, adminSignType, kicked, signType, routingType, xrefId} = signature;
    const dispatch = useDispatch();
    const actualOqeCollections = oqesCollection
        .filter(oqe => oqe.collectionName?.includes("_COLLECTION"))
        .filter(oqe => (oqe.collectionName !== "RT_STATIONS_COLLECTION" && oqe.collectionName !== "SHEET_FAB_VT_INSP_COLLECTION" && oqe.collectionName !== "FINAL_DMG_VT_COLLECTION" && oqe.collectionName !== "SHT_LAND_VT_COLLECTION"));

    const normalOqes = oqesCollection.filter(oqe => !oqe.collectionName?.includes("_COLLECTION") && oqe.displayName !== HIDDEN_OQE);

    const collectionTitleTracker: { [key: string]: string } = {};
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

    const attachmentsData = useSelector((state: RootState) => selectAttachments(state, xrefId, processType)).data;
    const attachments = attachmentsData?.filter((attachment: AttachmentMetaData) => {
        const isForSignature = oqesCollection.some((oqe) => {
            return oqe.collectionName === "ATTACHMENT_COLLECTION" &&
                   +oqe.value === attachment.id.attachmentId && attachment.routingType === routingType
        });
        return attachment.status !== "DELETED" && isForSignature;
    });

    function handleDownload(attachment: AttachmentMetaData) {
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

    return (
        <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
                <SectionContainer elevation={0} sx={{height: "100%"}}>
                    <HeaderText>
                        Additional Signature Details
                    </HeaderText>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Routing Type
                        </BodyKeyText>
                        <BodyValueText sx={{textTransform: "capitalize"}}>
                            {routingType.toLowerCase()}
                        </BodyValueText>
                    </KeyValueContainer>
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
                            {modifiedTime? D604DateFormat(modifiedTime) : "--"}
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
                </SectionContainer>
            </Grid>
            <Grid container item xs={12} md={6} rowGap={"1.5rem"}>
                <Grid item xs={12}>
                    <SectionContainer elevation={0}>
                        <HeaderText>
                            Comments
                        </HeaderText>
                        {comments?
                            <BodyValueText style={{width: '100%'}}>
                                {comments}
                            </BodyValueText> :
                            <BodyKeyText style={{width: '100%'}} fontStyle={"italic"}>
                                No Comments
                            </BodyKeyText>
                        }
                    </SectionContainer>
                </Grid>
                <Grid item xs={12}>
                    <SectionContainer elevation={0}>
                        <HeaderText>
                            Attachments
                        </HeaderText>
                        <div style={{display: 'flex', gap: '.5rem'}}>
                            {attachments?.length ? attachments.map((attachment: AttachmentMetaData) => {
                                    return (
                                        <Tooltip key={`attachment-${attachment.id.attachmentId}`} title={"Download"}>
                                            <span>
                                                <Chip
                                                    style={{cursor: "pointer"}}
                                                    onClick={() => handleDownload(attachment)}
                                                    icon={<AttachFileOutlined/>}
                                                    variant={'outlined'}
                                                    label={attachment.attachmentTitle}
                                                />
                                            </span>
                                        </Tooltip>
                                    );
                                }) :
                                <BodyKeyText fontStyle={"italic"} style={{width: '100%'}}>
                                    This signature doesn't have any attachments.
                                </BodyKeyText>
                            }
                        </div>
                    </SectionContainer>
                </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
                <SectionContainer elevation={0}>
                    <HeaderText>
                        Objective Quality Evidence (OQE)
                    </HeaderText>
                    {(normalOqes.length || actualOqeCollections.length) ?
                        <>
                            {normalOqes.map((oqe, index: number) => (
                                oqe.name ?
                                    <KeyValueContainer key={`${signature.id}-${oqe.name}-${index}`}>
                                        <BodyKeyText>
                                            {oqe.displayName}
                                        </BodyKeyText>
                                        <BodyValueText>
                                            {oqe.value === "NA" ? "N/A" : oqe.value === "NO" ? "No" : oqe.value === "YES" ? "Yes" : oqe.value === " " ? "--" : oqe.value}
                                        </BodyValueText>
                                    </KeyValueContainer> : <></>
                            ))}
                            {/* TODO Make sure to handle new title if ever new collection is added to the database, also to handle LEAD and POLY collections  */}
                            {actualOqeCollections.map((oqe, index: number) => {

                                const collectionName = oqe?.collectionName === "FILLERS_COLLECTION" ? "FILLERS_COLLECTION" : oqe?.collectionName?.substring(0, oqe?.collectionName?.lastIndexOf("=)"));
                                const collectionCount = (oqe?.collectionName === "FILLERS_COLLECTION" ? oqe?.displayName?.at(-1) : oqe?.name?.substring(oqe?.name?.lastIndexOf("_") + 1, oqe?.name?.length)) || "";
                                const jointName = oqe?.collectionName?.substring(oqe?.collectionName?.lastIndexOf("=)") + 2, oqe?.collectionName?.length);

                                const title = getCollectionTitle(collectionName, collectionCount, jointName)

                                return oqe.name ? <div key={`${index}-${signature.id}-${oqe.name}-`}>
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
                </SectionContainer>
            </Grid>
        </Grid>
    );
}