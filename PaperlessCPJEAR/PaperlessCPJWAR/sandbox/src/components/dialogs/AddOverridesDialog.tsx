import React, {useContext, useEffect, useState} from "react";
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
    Grid,
    IconButton,
    MenuItem,
    Paper,
    styled,
    TextField,
    Typography
} from "@mui/material";
import {getOverrides, insertOverride, setAlertDialogProps} from "../../redux/actions";
import CloseIcon from '@mui/icons-material/Close';
import {useParams} from "react-router-dom";
import {Options} from "../../redux/common";
import axios from "../../utils/axiosInstance";
import {AlertDialogProps, ThemeProviderContext} from "@d604/origin-ui";
import {DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE, P1_FIT, P1_RT_KICK_CORRECTED, PROCESS_TYPES} from "../../constants/Strings";
import {GatherAllData, Override} from "../../model/internal/Miscellaneous";
import {getOverrideTypesForProcessAndRoutingType} from "../../utils/ers";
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
    const {xref = ""} = useParams();
    const {isMobile} = useContext(ThemeProviderContext)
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

    const filteredOverrideTypeList = overrideTypeList.filter((override) => {
        if(routingType === P1_FIT && (override.value !== "SUPERINTENDENT" && override.value !== "WELDING ENGINEERING")){
            return true
        }
        if(routingType === P1_RT_KICK_CORRECTED && (override.value !== "SUPERINTENDENT" && override.value !== "MIC PART 1" && override.value !== "MIC PART 2")){
            return true
        }
        if(routingType === "CUT CHIT" && (override.value === "SUPERINTENDENT")){
            return true
        }
        if((routingType !== P1_FIT && routingType !== "CUT CHIT" && routingType !== "RT KICK REWORK") && (override.value !== "SUPERINTENDENT" && override.value !== "WELDING ENGINEERING" && override.value !== "MIC PART 1" && override.value !== "MIC PART 2")){
            return true
        }
        return false

    })
  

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
        //updated to change dynamically based on routing type that was selected
        setOverrideTypeList(getOverrideTypesForProcessAndRoutingType(processType, routingType));

        return () => {
            cancelTokenSource.cancel();
        }
    }, [routingType]);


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
        setBadgeError(false);

        if (isNumber(newBadgeValue)) {
            setBadgeNumber(newBadgeValue);
            if (overrideType && overrideReason && newBadgeValue && routingType) {
                setAllFieldsPopulated(true)
            } else {
                setAllFieldsPopulated(false)
            }
        }
    };

    const handleChangeRoutingType = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newRoutingTypeValue = event.target.value;
        setRoutingType(newRoutingTypeValue);
        if (overrideType && overrideReason && badgeNumber && newRoutingTypeValue) {
            setAllFieldsPopulated(true)
        } else {
            setAllFieldsPopulated(false)
        }
    };

    const handleChangeOverrideType = (event: React.ChangeEvent<HTMLInputElement>) => {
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

        


        if (overrideType && overrideReason && badgeNumber && routingType && badgeNumber.length === 6 ) {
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
                    const errorMessage = error?.response?.data?.message;
                    const is403or409 = error?.response?.status === 403 || error?.response?.status === 409;
                    const alertDialogProps: AlertDialogProps = {
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                        title: DEFAULT_ERROR_ALERT_TITLE,
                        message: is403or409? errorMessage : DEFAULT_ERROR_ALERT_MESSAGE,
                        action: 'Close'
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            });
        } else {
            if (!overrideType) setOverrideTypeError(true);
            if (!overrideReason) setOverrideReasonError(true);
            if (!routingType) setRoutingTypeError(true);
            if (!badgeNumber) setBadgeError(true);
            if(badgeNumber.length !== 6) setBadgeError(true);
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
                    rowGap={".5rem"}
                    paddingTop={"0.5rem"}
                >
                    <Grid item xs={12}>
                     
                           
                            <TextField
                                helperText = {routingTypeError?'This field is required': ' '}
                                select
                                fullWidth 
                                required
                                error={routingTypeError}
                                variant="filled"
                                value={routingType}
                                label="Routing Type"
                                onChange={handleChangeRoutingType}
                            >
                                {routings?.map((item: string, index: number) => {
                                    return (
                                        <MenuItem value={item} key={index}>{item}</MenuItem>
                                    )
                                })}
                            </TextField>
                       
                    </Grid>
                    <Grid item xs={12}>                   
                            <TextField
                                helperText = {overrideTypeError?'This field is required': ' '}
                                select
                                required
                                fullWidth
                                disabled={!routingType}
                                variant="filled"
                                error={routingTypeError}
                                value={overrideType}
                                label="Override Type"
                                onChange={handleChangeOverrideType}
                            >
                                {filteredOverrideTypeList.map((item: { name: string, value: string }, index: number) => {
                                    return (
                                        <MenuItem key={index} value={item.value}>{item.name}</MenuItem>
                                    );
                                })}
                            </TextField>
    
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            required
                            autoComplete="off"
                            variant={"filled"}
                            error={badgeError}
                            value={badgeNumber}

                            onChange={handleBadgeInputChange}
                            label={"Employee Badge Number"}
                            inputProps={{maxLength: 6, required:false}}
                            helperText={badgeError ? badgeNumber.length !==6 ?"Invalid Badge Number": "This field is required" : `${badgeNumber.length}/6`}
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            required
                            autoComplete="off"
                            variant={"filled"}
                            error={overrideReasonError}
                            value={overrideReason}
                            onChange={handleOverrideReasonChange}
                            label={"Override Reason"}
                            maxRows={3}
                            multiline={true}
                            inputProps={{maxLength: 255, required:false}}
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
                    <Button sx={{marginRight: ".5rem"}} onClick={() => handleClose(false)}>
                        Cancel
                    </Button>
                    <Button disabled={!allFieldsPopulated || isVerifyLoading || !badgeNumber.length}
                            onClick={handleAddOverride}>
                        Add {isVerifyLoading ? <CircularProgress sx={{marginLeft: '.25rem'}} size={25}/> : ""}
                    </Button>
                </div>
            </Actions>
            }
        </Dialog>
    );
}