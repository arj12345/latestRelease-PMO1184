import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectHullAndJointSearchRequest, selectHullOrSystemTypeOrLeadTradeSearchRequest } from "../../redux/selectors";
import { DispatchType, RootState } from "../../redux/store";
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle, FormControlLabel,
    Grid,
    IconButton,
    Paper,
    styled, Switch,
    TextField,
    Typography
} from "@mui/material";
import { searchErsByHullOrJoint, searchXREFsByHullOrSystemTypeOrLeadTrade, setAlertDialogProps, loadAllSearchPages } from "../../redux/actions";
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from "react-router-dom";
import { Options } from "../../redux/common";
import axios from "../../utils/axiosInstance";
import { ROUTES } from "../../constants/Urls";
import { HullAndJointSearchResultsState, SystemTypeAndLeadTradeSearchResultsState } from "../../model/ers/ErsSearch";
import { AlertDialogProps, ThemeProviderContext } from "@d604/origin-ui";
import { SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE } from "../../constants/Strings";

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

interface AdvancedSearchDialogProps {
    isOpen: boolean,
    setIsOpen: (isOpen: boolean) => void
}


//This class was created as part of PMO-798 flex hose. We initially wanted to expand the search functionality but turns out that will be done in the OWL application
//Leaving this code here for now since we put a lot of time into it and we may need it again at some point in the future. For now this class is not called anywhere in the code
export default function AdvancedSearchDialogWithSwitch({ isOpen, setIsOpen }: AdvancedSearchDialogProps) {
    const dispatch: DispatchType = useDispatch();
    const nav = useNavigate();
    const { isMobile } = useContext(ThemeProviderContext)
    const [joint, setJoint] = useState<string>("");
    const [hull, setHull] = useState<string>("");
    const [nextJob, setNextJob] = useState<string>("");
    const [nextJobError, setNextJobError] = useState<boolean>(false);
    const [hullError, setHullError] = useState<boolean>(false);
    const [jointError, setJointError] = useState<boolean>(false);
    const [systemType, setSystemType] = useState<string>("");
    const [systemTypeError, setSystemTypeError] = useState<boolean>(false);
    const [leadTrade, setLeadTrade] = useState<string>("");
    const [leadTradeError, setLeadTradeError] = useState<boolean>(false);
    const [isSystemTypeSearch, setIsSystemTypeSearch] = useState<boolean>(false);

    const [pagesLoaded, setPagesLoaded] = useState(false);

    const cancelTokenSource = axios.CancelToken.source();
    const jointHullSearchRequest = useSelector<RootState, HullAndJointSearchResultsState | undefined>(
        (state: RootState) => selectHullAndJointSearchRequest(state, hull, joint)
    );
    const systemTypeLeadTradeSearchRequest = useSelector<RootState, SystemTypeAndLeadTradeSearchResultsState | undefined>(
        (state: RootState) => selectHullOrSystemTypeOrLeadTradeSearchRequest(state, "1", hull, systemType, leadTrade)
    );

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
        setJoint("");
        setHull("");
        setSystemType("")
        setLeadTrade("")
        setNextJob("")
    }

    function handleSearch() {
        const isJointValid = joint.length > 0;
        const isHullValid = (!isSystemTypeSearch && hull.length === 3) || (isSystemTypeSearch && hull.length>0);
        const isSystemTypeValid = systemType.length > 0;


        if (isSystemTypeSearch && isHullValid && isSystemTypeValid) {
            // if hull is wildcard, we want to set it to blank
            //const hullModified = (hull == "*") ? "" : hull
            //debugger
            const options: Options = {
                cancelTokenSource
            };
            dispatch(searchXREFsByHullOrSystemTypeOrLeadTrade(options, "1", "100", hull, systemType, leadTrade, nextJob)).then(({ totalPages }) => {
                dispatch(loadAllSearchPages(options, hull, systemType, setPagesLoaded, totalPages , leadTrade, nextJob)).catch(Error)
            }).catch(Error)

            nav({
                pathname: ROUTES.SEARCH_RESULTS2,
                search: `?page=1&rowsPerPage=100&hullSerial=${hull}&systemType=${systemType}&leadTrade=${leadTrade}&nextJob=${nextJob}`
            });
            setJoint("");
            setHull("");
            setSystemType("")
            setLeadTrade("")
            setNextJob("")
            setIsOpen(false);
        }
        else if (!isSystemTypeSearch && isJointValid && isHullValid) {
            const options: Options = {
                cancelTokenSource
            };
            dispatch(searchErsByHullOrJoint(options, hull, joint)).then(({ result }) => {
                if (result?.length === 0) {
                    const alertDialogProps: AlertDialogProps = {
                        title: SEARCH_ERROR_ALERT_TITLE,
                        message: SEARCH_ERROR_ALERT_MESSAGE,
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                        action: 'Close'
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                } else {
                    nav({
                        pathname: ROUTES.SEARCH_RESULTS,
                        search: `?joint=${joint}&hull=${hull}`
                    });
                }
            }).catch((_: any) => {
                const alertDialogProps: AlertDialogProps = {
                    title: SEARCH_ERROR_ALERT_TITLE,
                    message: SEARCH_ERROR_ALERT_MESSAGE,
                    open: true,
                    onClose: handleCloseAlertDialog,
                    variant: "error",
                    action: 'Close'
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            }).finally(() => {
                setJoint("");
                setHull("");
                setSystemType("")
                setLeadTrade("")
                setNextJob("")
                setIsOpen(false);
            });
        } else {
            setJointError(!isJointValid);
            setHullError(!isHullValid);
        }
    }

    function handleJointInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newJointValue = event.target.value;
        setJoint(newJointValue.toUpperCase());
        if (newJointValue.length > 0) {
            setJointError(false);
        } else {
            setJointError(true);
        }
    }

    function handleSystemTypeInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newSystemTypeValue = event.target.value;
        setSystemType(newSystemTypeValue.toUpperCase());
        if (newSystemTypeValue.length > 0) {
            setSystemTypeError(false);
        } else {
            setSystemTypeError(true);
        }
    }

    function handleLeadTradeInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newLeadTradeValue = event.target.value;
        setLeadTrade(newLeadTradeValue.toUpperCase());
    }

    function handleNextJobInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newNextJobValue = event.target.value;
        if (newNextJobValue.length <= 9) {
            setNextJob(newNextJobValue.toUpperCase());
        }

    }

    function handleHullInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newHullValue = event.target.value;
        if (newHullValue.length <= 3) {
            // if it is a system type search we cant force it to be a number since we support wildcard
            if(isSystemTypeSearch){
                setHull(newHullValue);
            }
            // for regular search wildcard is not supported so we force the user to input numbers only
            else if(!isSystemTypeSearch && !isNaN(+newHullValue)){
                setHull(newHullValue);
            }

        }
        if (newHullValue.length > 0) {
            setHullError(false);
        } else {
            setHullError(true);
        }
    }

    function handleSystemTypeSwitch(event: React.ChangeEvent<HTMLInputElement>){
        setSystemTypeError(false)
        setJointError(false)
        setJoint("");
        setHull("");
        setSystemType("")
        setLeadTrade("")
        setNextJob("")
        setIsSystemTypeSearch(!isSystemTypeSearch);
    }

    function disableSearch() {

        if (hull && joint)
            return false
        else if (systemType)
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
                        Advanced Search
                    </MobileHeaderTitle>
                    <MobileSearchButton variant={"text"} onClick={handleSearch}>
                        Search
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
        <Dialog
            fullScreen={isMobile}
            open={isOpen}
            PaperProps={{
                square: isMobile
            }}
        >
            {isMobile ? MobileScreenDialogHeader() :
                <DialogTitle>
                    Advanced Search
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
                    <Grid item xs={6}>
                    <FormControlLabel control={<Switch checked={isSystemTypeSearch} onChange={handleSystemTypeSwitch} />} label="System Type Search" />
                    </Grid>

                    {!isMobile &&
                        <Grid item xs={12}>
                            <DialogContentText>
                                Tell us what you know about your record and we'll suggest XREFs that match your criteria.
                            </DialogContentText>
                        </Grid>
                    }
                    {/* {!systemType && */}
                    <Grid item xs={6}>
                        <TextField
                            required
                            variant={"filled"}
                            error={hullError}
                            value={hull}
                            onChange={handleHullInputChange}
                            label={"Hull Serial"}
                            helperText={hullError ? getHullErrorText() : `Example: 000`}
                            fullWidth
                        />
                    </Grid>
                    {/* } */}
                    {/* {!systemType && */}
                    <Grid item xs={6}>
                        <TextField
                            required
                            disabled={isSystemTypeSearch}
                            variant={"filled"}
                            error={jointError}
                            value={joint}
                            onChange={handleJointInputChange}
                            label={"Joint"}
                            helperText={jointError ? "This field is required" : "* for wildcard"}
                            fullWidth
                        />
                    </Grid>
                    {/* } */}
                    {/* {!hull && */}
                    <Grid item xs={6}>
                        <TextField
                            required
                            disabled={!isSystemTypeSearch}
                            variant={"filled"}
                            error={systemTypeError}
                            value={systemType}
                            onChange={handleSystemTypeInputChange}
                            label={"System Type"}
                            helperText={systemTypeError ? "This field is required" : `Example: F`}
                            fullWidth
                        />
                    </Grid>
                    {/* }
                    {!hull && */}
                    <Grid item xs={6}>
                        <TextField
                            disabled={!isSystemTypeSearch}
                            variant={"filled"}
                            error={leadTradeError}
                            value={leadTrade}
                            onChange={handleLeadTradeInputChange}
                            label={"Lead Trade"}
                            helperText={leadTradeError ? "This field is required" : "Example: 921"}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            disabled={!isSystemTypeSearch}
                            variant={"filled"}
                            error={nextJobError}
                            value={nextJob}
                            onChange={handleNextJobInputChange}
                            label={"Next Job"}
                            helperText={nextJobError ? "This field is required" : "Example: REVIEW"}
                            fullWidth
                        />
                    </Grid>
                    {/* } */}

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
                        <Button disabled={jointHullSearchRequest?.isFetching || disableSearch()} onClick={handleSearch}>
                            Search {jointHullSearchRequest?.isFetching ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ""}
                        </Button>
                    </div>
                </Actions>
            }
        </Dialog>
    );
}