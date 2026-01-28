import React, {useContext, useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {selectAllErrorCodes, selectHullOrJointSearchRequest, selectMyInfo} from "../../redux/selectors";
import {DispatchType, RootState} from "../../redux/store";
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Grid,
    IconButton,
    Paper,
    styled,
    TextField,
    Typography
} from "@mui/material";
import {searchErsByHullOrJoint, setAlertDialogProps} from "../../redux/actions";
import CloseIcon from '@mui/icons-material/Close';
import {useNavigate} from "react-router-dom";
import {Options} from "../../redux/common";
import axios from "../../utils/axiosInstance";
import {ROUTES} from "../../constants/Urls";
import {AlertDialogProps, ThemeProviderContext} from "@d604/origin-ui";
import {SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE} from "../../constants/Strings";
import { processErrorByCodeAndLog } from "../../redux/selectors/errorCodes/errorCodeUtil";
import { Log } from "../../model";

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

const MobileHeaderPaper = styled(Paper)(({theme}) => ({
    backgroundColor: theme.palette.grey[200],
    boxShadow: "none !important"
}));

interface AdvancedSearchDialogProps {
    isOpen: boolean,
    setIsOpen: (isOpen: boolean) => void
}

export default function AdvancedSearchDialog({isOpen, setIsOpen}: AdvancedSearchDialogProps) {
    const dispatch: DispatchType = useDispatch();
    const nav = useNavigate();
    const {isMobile} = useContext(ThemeProviderContext)
    const [joint, setJoint] = useState<string>("");
    const [hull, setHull] = useState<string>("");
    const [hullError, setHullError] = useState<boolean>(false);
    const [jointError, setJointError] = useState<boolean>(false);
    const cancelTokenSource = axios.CancelToken.source();
    const ersRecords = useSelector((state: RootState)=> selectHullOrJointSearchRequest(state, hull, joint));
    const isLoading = !!ersRecords?.isFetching && !ersRecords?.data;

    const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data;

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleClose() {
        setIsOpen(false);
        setJoint("");
        setHull("");
    }

    function handleSearch() {
        const isJointValid = joint.length > 0;
        const isHullValid = hull.length === 3;

        if (isJointValid && isHullValid) {
            const options: Options = {
                cancelTokenSource
            };
            dispatch(searchErsByHullOrJoint(options, hull, joint)).then(({result}) => {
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
                        search:`?joint=${joint}&hull=${hull}`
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

                const logEntry: Log  = {
                    username: userData?.givenname,
                    badge: userData?.badge,
                    comments: `No ERS records found for joint: ${joint} hull: ${hull}`,
                    errorCode: ``
                }
    
                processErrorByCodeAndLog(dispatch, alertDialogProps, allErrorCodes, "XREF002", logEntry )

                dispatch(setAlertDialogProps(alertDialogProps));
            }).finally(() => {
                setJoint("");
                setHull("");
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

    const MobileScreenDialogHeader = () => {
        return (
            <MobileHeaderPaper
                variant={"outlined"}
                square
                elevation={0}
            >
                <MobileHeaderContainer>
                    <IconButton edge={"start"} onClick={handleClose}>
                        <CloseIcon/>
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
            {isMobile? MobileScreenDialogHeader() :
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
                    marginTop={isMobile? "1.5rem" : "0"}
                    container
                    columnSpacing={2}
                    rowGap={"1.5rem"}
                >
                    {!isMobile &&
                    <Grid item xs={12}>
                        <DialogContentText>
                            Tell us what you know about your record and we'll suggest XREFs that match your criteria.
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
                            helperText={hullError? getHullErrorText() : `Example: 000`}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField
                            required
                            variant={"filled"}
                            error={jointError}
                            value={joint}
                            onChange={handleJointInputChange}
                            label={"Joint"}
                            helperText={jointError? "This field is required" : "% for wildcard"}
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
                    <Button disabled={isLoading || !joint || !hull} onClick={handleSearch}>
                        Search {isLoading ? <CircularProgress sx={{marginLeft:'.25rem'}} size={25}/>:""}
                    </Button>
                </div>
            </Actions>
            }
        </Dialog>
    );
}