import { AlertDialogProps, ThemeProviderContext } from "@d604/origin-ui";
import CloseIcon from '@mui/icons-material/Close';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Grid,
    IconButton,
    Paper,
    TextField,
    Typography,
    styled
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ErsDetails } from "../../model/ers/ersDetails";
import { setAlertDialogProps } from "../../redux/actions";
import { DispatchType } from "../../redux/store";
import axios from "../../utils/axiosInstance";
import { FlexHoseReport } from "./FlexHoseReport";

const MobileHeaderContainer = styled("div")({
    padding: ".5rem .5rem .5rem 1rem",
    display: "flex",
    alignItems: "center"
});

const MobileSearchButton = styled(Button)({
    alignSelf: "flex-end"
});

const MobileHeaderTitle = styled(Typography)({
    flex: 1
});

const RequiredCaptionText = styled(Typography)({
    justifySelf: "flex-start"
});

const Actions = styled(DialogActions)({
    justifyContent: "space-between"
});

const MobileHeaderPaper = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.grey[200],
    boxShadow: "none !important"
}));

interface FlexHoseDialogProps {
    ersDetails: ErsDetails
    isStructural: boolean
    isOpen: boolean,
    setIsOpen: (isOpen: boolean) => void
}

export default function FlexHoseDialog({ isOpen, setIsOpen, ersDetails, isStructural }: FlexHoseDialogProps) {
    const dispatch: DispatchType = useDispatch();
    const nav = useNavigate();
    const { isMobile } = useContext(ThemeProviderContext)
    const [flexReport, setFlexReport] = useState(false);   //PMO-798 - Flex Hoses

    const [hull, setHull] = useState<string>("");
    const [hullError, setHullError] = useState<boolean>(false);
    const cancelTokenSource = axios.CancelToken.source();

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => { }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleClose() {
        setIsOpen(false);
        setHull("");
    }

     function handleSearch() {
        const isHullValid = hull.length === 3;

        if (isHullValid) {
            setFlexReport(true)
            setIsOpen(false);
        }
    }

    function handleHullInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newHullValue = event.target.value;
        if (newHullValue.length <= 3 && !isNaN(+newHullValue)) {
            setHull(newHullValue);
        }
        if (newHullValue.length > 0) {
            setHullError(false);
        } else {
            setHullError(true);
        }
    }

    function disableSearch() {

        if (hull)
            return false

        return true;
    }

    const MobileScreenDialogHeader = () => {
        return (
            <MobileHeaderPaper
                variant={"outlined"}
                square
                elevation={0}
            >
                <MobileHeaderContainer>
                    <IconButton edge={"start"} onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                    <MobileHeaderTitle variant={"subtitle1"}>
                        Technical Review Report (FlexHose)
                    </MobileHeaderTitle>
                    <MobileSearchButton variant={"text"} onClick={handleSearch}>
                        Generate
                    </MobileSearchButton>
                </MobileHeaderContainer>
            </MobileHeaderPaper>
        );
    };

    function getHullErrorText() {
        if (hull.length > 0) {
            return "Invalid Hull";
        }
        return "This field is required";
    }

    return (
        <>
            <FlexHoseReport flexReport={flexReport} ersDetails={ersDetails} isStructural={isStructural} setFlexReport={setFlexReport} hullSerial={hull}/>
            <Dialog
                fullScreen={isMobile}
                open={isOpen}
                PaperProps={{
                    square: isMobile
                }}
            >
                {isMobile ? MobileScreenDialogHeader() :
                    <DialogTitle>
                         Technical Review Report (FLEXHOSE)
                    </DialogTitle>
                }
                <DialogContent>
                    {isMobile &&
                        <Typography
                            marginTop={"1.5rem"}
                            variant={"caption"}
                            color={"textSecondary"}
                        >
                            * Indicates required field
                        </Typography>
                    }
                    <Grid
                        marginTop={isMobile ? "1.5rem" : "0"}
                        container
                        columnSpacing={2}
                        rowGap={"1.5rem"}
                    >
                        {!isMobile &&
                            <Grid item xs={12}>
                                <DialogContentText>
                                    Hull number is required to generate this report.
                                </DialogContentText>
                            </Grid>
                        }
                        <Grid item xs={6}>
                            <TextField
                                required
                                variant={"filled"}
                                error={hullError}
                                value={hull}
                                onChange={handleHullInputChange}
                                label={"Hull Serial"}
                                helperText={hullError ? getHullErrorText() : `Example: 071`}
                                fullWidth
                            />
                        </Grid>

                    </Grid>
                </DialogContent>
                {!isMobile &&
                    <Actions>
                        <RequiredCaptionText
                            marginLeft={"1rem"}
                            variant={"caption"}
                            color={"textSecondary"}
                        >
                            * Indicates required field
                        </RequiredCaptionText>
                        <div>
                            <Button onClick={handleClose}>
                                Cancel
                            </Button>
                            {/* <Button disabled={systemTypeLeadTradeSearchRequest?.isFetching || disableSearch()} onClick={handleSearch}>
                                Generate {systemTypeLeadTradeSearchRequest?.isFetching ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""}
                            </Button> */}
                            <Button disabled={disableSearch()} onClick={handleSearch}>
                                {/* Generate {jointHullSearchRequest?.isFetching ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""} */}
                                Generate 
                            </Button>
                        </div>
                    </Actions>
                }
            </Dialog>
        </>

    );
}