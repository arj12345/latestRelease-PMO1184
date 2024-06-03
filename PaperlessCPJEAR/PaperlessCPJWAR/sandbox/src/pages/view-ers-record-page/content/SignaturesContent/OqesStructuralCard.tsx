import { AlertDialogProps } from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {
    Card,
    Grid,
    styled,
    Typography,
    TypographyProps
} from "@mui/material";
import axios from "axios";
import { useDispatch } from "react-redux";
import { DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE } from "../../../../constants/Strings";
import { GET_ATTACHMENT_BLOB } from "../../../../constants/Urls";
import { AttachmentMetaData } from "../../../../model/internal/Miscellaneous";
import { setAlertDialogProps } from "../../../../redux/actions";
import { OqesStructuralCardProps } from "./OqesStructuralCardProps";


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

const SectionContainer = styled(Card)(({ theme }) => ({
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

export function OqesStructuralCard(props: OqesStructuralCardProps) {

    const { row, processType } = props;
    const structuralOQEs = JSON.parse(row.oqes.value)

    const dispatch = useDispatch();
   
    const statusString = (() => {
        switch (row.type.value) {
            case ("Z"):
                return "PARTIAL";

            case ("K"):
                return "KICK";

            case ("A"):
                return "AUDIT";

            case ("P"):
                return "PREV";

            default:
                return "SAT";

        }
    })();


    function handleDownload(attachment: AttachmentMetaData) {
        (async () => {
            const { id, attachmentTitle, attachmentType } = attachment;
            const { xrefId, attachmentId } = id;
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
                <SectionContainer elevation={0} sx={{ height: "100%" }}>
                    <HeaderText>
                        Additional Signature Details
                    </HeaderText>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Routing Type
                        </BodyKeyText>
                        <BodyValueText sx={{ textTransform: "capitalize" }}>
                            {row.routing.value.toLowerCase()}
                        </BodyValueText>
                    </KeyValueContainer>
                    <KeyValueContainer>
                        <BodyKeyText>
                            Signature Type
                        </BodyKeyText>
                        <BodyValueText>
                            {`${statusString} (${row.type.value})`}
                        </BodyValueText>
                    </KeyValueContainer>
                </SectionContainer>
            </Grid>
            
            <Grid item xs={12} md={6}>
                <SectionContainer elevation={0}>
                    <HeaderText>
                        Objective Quality Evidence (OQE)
                    </HeaderText>
                    {(structuralOQEs?.length) ?
                        <>
                            {structuralOQEs.map((oqe: any, index: number) => (
                                oqe.labelName ?
                                    <KeyValueContainer key={`${oqe.labelName}-${index}`}>
                                        <BodyKeyText>
                                            {oqe.labelName}
                                        </BodyKeyText>
                                        <BodyValueText>
                                            {oqe.value === "NA" ? "N/A" : oqe.value === "NO" ? "No" : oqe.value === "YES" ? "Yes" : oqe.value === " " ? "--" : oqe.value}
                                        </BodyValueText>
                                    </KeyValueContainer> : <></>
                            ))}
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