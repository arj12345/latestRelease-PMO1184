import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {selectMyInfo} from "../../redux/selectors";
import {DispatchType, RootState} from "../../redux/store";
import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    SelectChangeEvent,
    styled,
    TextField,
    Typography
} from "@mui/material";
import {getOverrides, insertOverride, setAlertDialogProps} from "../../redux/actions";
import useWindowSize from "../../custom-hooks/useWindowSize";
import {DEFAULT_MOBILE_WIDTH} from "../../constants/Numbers";
import CloseIcon from '@mui/icons-material/Close';
import {useNavigate, useParams} from "react-router-dom";
import {Options} from "../../redux/common";
import axios from "../../utils/axiosInstance";
import {AlertDialogProps} from "@d604/origin-ui";
import {DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE, PROCESS_TYPES} from "../../constants/Strings";
import {GatherAllData, Override} from "../../model/internal/Miscellaneous";
import {getOverrideTypesForProcessType} from "../../utils/ers";
import {isNumber} from "../../utils/Strings";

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

interface AddOverridesDialogProps {
    isOpen: boolean,
    setIsOpen: (isOpen: boolean) => void
    processType: string
    gatherAllData: GatherAllData
    sequence: string
    setOpenSnackBar: (openSnackBar: boolean) => void
    setSnackBarMessage: (snackBarMessage: string) => void
}

export default function AddOverridesDialog({isOpen, setIsOpen, processType, gatherAllData, sequence, setOpenSnackBar, setSnackBarMessage}: AddOverridesDialogProps) {
    const dispatch: DispatchType = useDispatch();
    const nav = useNavigate();
    const {xref = ""} = useParams();
    const {width} = useWindowSize();
    const isMobile = width <= DEFAULT_MOBILE_WIDTH;
    const [routings, setRoutings] = React.useState([""]);
    const [overrideTypeList, setOverrideTypeList] = React.useState([{name: "", value: ""}]);
    const [overrideType, setOverrideType] = useState<string>("");
    const [routingType, setRoutingType] = useState<string>("");
    const [badgeNumber, setBadgeNumber] = useState<string>("");
    const [overrideReason, setOverrideReason] = useState<string>("");
    const cancelTokenSource = axios.CancelToken.source();
    const userInfo = useSelector((state: RootState) => selectMyInfo(state));
    const [isVerifyLoading, setIsVerifyLoading] = useState(false);
    const [overrideTypeError, setOverrideTypeError] = useState(false);
    const [overrideReasonError, setOverrideReasonError] = useState(false);
    const [badgeError, setBadgeError] = useState(false);
    const [routingTypeError, setRoutingTypeError] = useState(false);
    const [allFieldsPopulated, setAllFieldsPopulated] = useState(false);

    const gatherAllRoutings = () => {
        const routings = [];

        if (gatherAllData) {
            let i;
            for (i of gatherAllData.routingsSummary) {
                routings.push(i.routingType)
            }
        }

        if (processType === PROCESS_TYPES.P1) {
            routings.push("CUT CHIT")
        }

        setRoutings(routings)
    };


    useEffect(() => {
        gatherAllRoutings();
        setOverrideTypeList(getOverrideTypesForProcessType(processType));

        return () => {
            cancelTokenSource.cancel();
        }
    }, []);


    function handleCloseAlertDialog() {
        setIsOpen(true);

        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleClose(error: boolean) {
        setIsOpen(false);
        setIsVerifyLoading(false);
        if (!error) {
            setOverrideType("");
            setRoutingType("");
            setBadgeNumber("");
            setOverrideReason("");
            setOverrideTypeError(false);
            setOverrideReasonError(false);
            setBadgeError(false);
            setRoutingTypeError(false);
        }

    }


    const handleOverrideReasonChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newOverrideReasonValue = event.target.value;
        setOverrideReason(newOverrideReasonValue);
        if (overrideType && newOverrideReasonValue && badgeNumber && routingType) {
            setAllFieldsPopulated(true)
        } else {
            setAllFieldsPopulated(false)
        }
    };

    const handleBadgeInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newBadgeValue = event.target.value;

        if (isNumber(newBadgeValue)) {
            setBadgeNumber(newBadgeValue);
            if (overrideType && overrideReason && newBadgeValue && routingType) {
                setAllFieldsPopulated(true)
            } else {
                setAllFieldsPopulated(false)
            }
        }
    };

    const handleChangeRoutingType = (event: SelectChangeEvent) => {
        const newRoutingTypeValue = event.target.value;
        setRoutingType(newRoutingTypeValue);
        if (overrideType && overrideReason && badgeNumber && newRoutingTypeValue) {
            setAllFieldsPopulated(true)
        } else {
            setAllFieldsPopulated(false)
        }
    };

    const handleChangeOverrideType = (event: SelectChangeEvent) => {
        const newOverrideTypeValue = event.target.value;
        setOverrideType(newOverrideTypeValue);
        if (newOverrideTypeValue && overrideReason && badgeNumber && routingType) {
            setAllFieldsPopulated(true)
        } else {
            setAllFieldsPopulated(false)
        }
    };

    const MobileScreenDialogHeader = () => {
        return (
            <MobileHeaderPaper
                variant={"outlined"}
                square
                elevation={0}
            >
                <MobileHeaderContainer>
                    <IconButton edge={"start"} onClick={() => handleClose(false)}>
                        <CloseIcon/>
                    </IconButton>
                    <MobileHeaderTitle variant={"subtitle1"}>
                        Add Override
                    </MobileHeaderTitle>
                    <MobileSearchButton variant={"text"} onClick={handleAddOverride}>
                        Add
                    </MobileSearchButton>
                </MobileHeaderContainer>
            </MobileHeaderPaper>
        );
    };

    const handleAddOverride = () => {
        setOverrideTypeError(false);
        setOverrideReasonError(false);
        setBadgeError(false);
        setRoutingTypeError(false);


        if (overrideType && overrideReason && badgeNumber && routingType) {
            setIsVerifyLoading(true);

            const alertDialogProps: AlertDialogProps = {
                title: DEFAULT_ERROR_ALERT_TITLE,
                message: DEFAULT_ERROR_ALERT_MESSAGE,
                open: true,
                onClose: handleCloseAlertDialog,
                variant: "error",
                action: "Close",

            };


            const getOptions: Options = {
                cancelTokenSource,
                forceRefresh: true
            };

            const payload: Override = {
                id: {
                    counter: 0,
                    xrefId: xref,
                    xrefSeq: sequence,
                    processType: processType,
                    routingType: routingType,
                    validationType: overrideType,
                    badge: badgeNumber
                },
                active: 'Y',
                disabledBadge: null,
                disabledTime: null,
                disabledUsername: null,
                enabledBadge: userInfo.data?.badge || '',
                enabledTime: null,
                enabledUsername: userInfo.data?.userid || '',
                overrideComment: overrideReason


            };
            dispatch(insertOverride(getOptions, payload, xref)).then((value) => {
                if (value?.success) {
                    setIsVerifyLoading(false);
                    setSnackBarMessage("Override added!");
                    setOpenSnackBar(true);
                    handleClose(false);
                    dispatch(getOverrides(getOptions, xref, sequence, processType)).then((_) => {
                    }).catch((_) => {
                        throw Error
                    });
                } else {
                    handleClose(true);
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            }).catch((error) => {
                if (error?.response.data.message === "The override you are trying to add already exists and is active for the badge entered") {
                    handleClose(true);
                    const alertDialogPropsOverrideDuplicate: AlertDialogProps = {
                        title: "Duplicate Override!",
                        message: "It looks like an Override already exists for this User, Routing, and Type. Please fix any conflicts and try again.",
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                        action: "Fix Conflict",
                    };
                    dispatch(setAlertDialogProps(alertDialogPropsOverrideDuplicate));
                } else {
                    handleClose(true);
                    const alertDialogPropsOverrideDuplicate: AlertDialogProps = {
                        title: DEFAULT_ERROR_ALERT_TITLE,
                        message: DEFAULT_ERROR_ALERT_MESSAGE,
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                        action: "Close",
                    };
                    dispatch(setAlertDialogProps(alertDialogPropsOverrideDuplicate));
                }
            });
        } else {
            if (!overrideType) setOverrideTypeError(true);
            if (!overrideReason) setOverrideReasonError(true);
            if (!routingType) setRoutingTypeError(true);
            if (!badgeNumber) setBadgeError(true);
        }

    };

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
                    Add Override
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
                    paddingTop={"0.5rem"}
                >
                    <Grid item xs={12}>
                        <FormControl error={routingTypeError} fullWidth variant="filled">
                            <InputLabel required>Routing Type</InputLabel>
                            <Select

                                value={routingType}
                                label="Routing Type"
                                onChange={handleChangeRoutingType}
                            >
                                {routings?.map((item: string, index: number) => {
                                    return (
                                        <MenuItem value={item} key={index}>{item}</MenuItem>
                                    )
                                })}
                            </Select
                            >
                            {routingTypeError ?
                                <FormHelperText error={true}>This field is required</FormHelperText> : null}
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl error={overrideTypeError} fullWidth variant="filled">
                            <InputLabel required>Override Type</InputLabel>
                            <Select
                                value={overrideType}
                                label="Override Type"
                                onChange={handleChangeOverrideType}
                            >
                                {overrideTypeList.map((item: { name: string, value: string }, index: number) => {
                                    return (
                                        <MenuItem key={index} value={item.value}>{item.name}</MenuItem>
                                    );
                                })}
                            </Select>
                            {overrideTypeError ?
                                <FormHelperText error={true}>This field is required</FormHelperText> : null}
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            //TODO: ASK SEAN HOW TO DEAL WITH MIN CHAR LIMIT UX
                            required
                            variant={"filled"}
                            error={badgeError}
                            value={badgeNumber}

                            onChange={handleBadgeInputChange}
                            label={"Employee Badge Number"}
                            inputProps={{maxLength: 6}}
                            helperText={badgeError ? "This field is required" : `${badgeNumber.length}/6`}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            required
                            variant={"filled"}
                            error={overrideReasonError}
                            value={overrideReason}
                            onChange={handleOverrideReasonChange}
                            label={"Override Reason"}
                            inputProps={{maxLength: 255}}
                            helperText={overrideReasonError ? "This field is required" : overrideReason.length + "/255"}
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
                    <Button onClick={() => handleClose(false)}>
                        Cancel
                    </Button>
                    <Button disabled={!allFieldsPopulated || isVerifyLoading || badgeNumber.length !== 6}
                            onClick={handleAddOverride}>
                        Add {isVerifyLoading ? <CircularProgress sx={{marginLeft: '.25rem'}} size={25}/> : ""}
                    </Button>
                </div>
            </Actions>
            }
        </Dialog>
    );
}