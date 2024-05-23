import {
    Grid,
    Paper,
    styled,
    Typography,
    TypographyProps
} from "@mui/material";
import { useContext } from "react";
import { ThemeProviderContext } from "@d604/origin-ui";
import { useDispatch } from "react-redux";
import { HIDDEN_OQE } from "../../../../constants/Strings";
import { getCollectionTitle } from "../../signatures/helpers";
import { OqesSignatureCardProps } from "./OqesSignatureCardProps";


const HeaderText = ((props: TypographyProps) => (
    <Typography
        style={{ marginBottom: '.5rem' }}
        variant={'subtitle1'}
        {...props}
    />
));

const BodyKeyText = ((props: TypographyProps) => (
    <Typography
        sx={{ width: '50%', color: 'text.secondary' }}
        variant={'body2'}
        {...props}
    />
));

const BodyValueText = ((props: TypographyProps) => (
    <Typography
        style={{ width: '50%' }}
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

export function OqesSignatureCard(props: OqesSignatureCardProps) {

    const { signature, oqesCollection } = props;

    const actualOqeCollections = oqesCollection
        .filter(oqe => oqe.collectionName?.includes("_COLLECTION"))
        .filter(oqe => (oqe.collectionName !== "RT_STATIONS_COLLECTION" && oqe.collectionName !== "SHEET_FAB_VT_INSP_COLLECTION" && oqe.collectionName !== "FINAL_DMG_VT_COLLECTION" && oqe.collectionName !== "SHT_LAND_VT_COLLECTION"))

    console.log("ACTUAL OQE", actualOqeCollections)
    const normalOqes = oqesCollection.filter(oqe => !oqe.collectionName?.includes("_COLLECTION") && oqe.displayName !== HIDDEN_OQE);

    const dispatch = useDispatch();
    const { isMobile } = useContext(ThemeProviderContext)
    const collectionTitleTracker: { [key: string]: string } = {}

    // const attachments = props.signature.attachments?.filter((attachment) => attachment.status !== "DELETED");

    // const userData = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data;

    // function handleExpand(_: any, expanded: boolean) {
    //     props.onExpand?.(signature.id, expanded)
    // }

    return <Paper
        variant={'outlined'}
        sx={({ palette }) => ({ backgroundColor: palette.mode === 'dark' ? 'grey.900' : 'grey.100', boxShadow: "none", padding: "2rem"})}>
        <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
                <SectionContainer>
                    <HeaderText>
                        Additional Signature Details
                    </HeaderText>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Signature Type
                        </BodyKeyText>
                        <BodyValueText>
                            {/* {`${statusString} (${signType})`} */}
                        </BodyValueText>
                    </KeyValueContainer>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Admin Signed
                        </BodyKeyText>
                        <BodyValueText>
                            {/* {adminSignType || "--"} */}
                        </BodyValueText>
                    </KeyValueContainer>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Modified Date
                        </BodyKeyText>
                        <BodyValueText>
                            {/* {D604DateFormat(modifiedTime) || "--"} */}
                        </BodyValueText>
                    </KeyValueContainer>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Kicked
                        </BodyKeyText>
                        <BodyValueText>
                            {/* {kicked || "--"} */}
                        </BodyValueText>
                    </KeyValueContainer>
                    <div style={{ height: '1rem' }} />
                    <HeaderText>
                        Objective Quality Evidence (OQE)
                    </HeaderText>
                    {(normalOqes.length || actualOqeCollections.length) ?
                        <>
                            {normalOqes.map((oqe, index: number) => (
                                oqe.name ? <KeyValueContainer key={`${signature.id}-${oqe.name}-${index}`}>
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

                                return oqe.name ? <div key={`${index}-${signature.id}-${oqe.name}-`}>
                                    {/* Handling the tile for Layers collection  */}
                                    {!collectionTitleTracker[collectionCount] && (collectionTitleTracker[collectionCount] = title) ?
                                        <Typography color={'textSecondary'} sx={{ margin: '1rem 0rem .5rem' }}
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
            <Grid item xs={12} md={4}>
                <SectionContainer>
                    {/* <HeaderText>
                        Additional Info
                    </HeaderText>
                    <BodyValueText style={{ width: '100%' }}>
                        {additionalInfo || "--"}
                    </BodyValueText> */}
                    <div style={{ height: '1rem' }} />
                    <HeaderText>
                        Comments
                    </HeaderText>
                    <BodyValueText style={{ width: '100%' }}>
                        {/* {comments || "--"} */}
                    </BodyValueText>
                    <div style={{ height: '1rem' }} />
                    <HeaderText>
                        Attachments
                    </HeaderText>
                    <div style={{ display: 'flex', gap: '.5rem' }}>
                        {/* {attachments?.length ? attachments.map((attachment) => (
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
                                    )) : */}
                        <BodyKeyText fontStyle={"italic"} style={{ width: '100%' }}>
                            This signature doesn't have any attachments.
                        </BodyKeyText>
                        {/* } */}
                    </div>
                </SectionContainer>
            </Grid>
        </Grid>
    </Paper>
}