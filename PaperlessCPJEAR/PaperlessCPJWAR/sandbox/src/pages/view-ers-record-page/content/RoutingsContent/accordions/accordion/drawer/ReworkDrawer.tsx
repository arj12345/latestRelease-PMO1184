import {ReworkDrawerProps} from "./ReworkDrawerProps";
import {
    AlertProps,
    alpha,
    AppBar,
    Button,
    Checkbox,
    Divider,
    Drawer,
    Grid,
    IconButton,
    MenuItem,
    styled,
    TextField,
    Theme,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {DispatchType, RootState} from "../../../../../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import React, {useContext, useEffect, useState} from "react";
import {
    AdminUpdateReworkRequestParams,
    ErsInfoState,
    GetNextStateWithConditionCheckParams,
    GetNextStateWithConditionCheckState,
    Preferences,
    PreferencesStateType,
    ReworkSignaturesState,
    SignatureWithOQESAndFiller,
    SignatureWithOQESFillersAndProcessType,
    SignWithOQESRequestParams,
    UserState
} from "../../../../../../../model";
import {
    selectErsInfo,
    selectGetNextStateWithConditionCheckRequest,
    selectMyInfo,
    selectPreferences,
    selectProcessData,
    selectReworkSignatures,
    selectStopLightStatus
} from "../../../../../../../redux/selectors";
import axios from "axios";
import {Options} from "../../../../../../../redux/common";
import {
    getNextStateWithConditionCheck,
    getReworkSignatures, openAlertSnackbar,
    postAdminUpdateRework,
    postCpjRouting,
    putCpjRouting,
    setAlertDialogProps,
    updatePreferences
} from "../../../../../../../redux/actions";
import CloseIcon from "@mui/icons-material/Close";
import PushPinOutlinedIcon from "@mui/icons-material/PushPinOutlined";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import {
    AdminActions,
    DEFICIENCY_DROP_DOWN_VALUES, DISCARD_CHANGES_MESSAGE, DISCARD_CHANGES_TITLE,
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    PROCESS_DROP_DOWN_VALUES,
    PROCESS_TYPES
} from "../../../../../../../constants/Strings";
import {REASON_INPUT_MAX_LENGTH} from "../../../../../../../constants/Numbers";
import {AlertDialogProps} from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {CpjRouting, PostCpjRoutingParameters, PutCpjRoutingParameters} from "../../../../../../../model/ers/Ers";
import {GatherAllDataState, GetStopLightStatusState} from "../../../../../../../model/internal/Miscellaneous";
import {oneAURecord} from "../../../../../../../utils/adminCERUtils";
import {AppContext} from "../../../../../../../utils/LayoutWrapper";
import {ThemeProviderContext} from "@d604/origin-ui";
import {AccordionRouting} from "../../../../../../../model/general/AccordionRouting";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";

const DrawerBody = styled("div")(() => ({
    display: "flex",
    flexDirection: "column",
    flex: 1,
    justifyContent: "space-between",
    overflowY: "auto",
    scrollbarGutter: "stable"
}));

const DrawerSection = styled("div")(() => ({
    padding: ".5rem .25rem 1.5rem 1.5rem"
}));

const SignatureContainer = styled("div")(({theme}) => ({
    backgroundColor: theme.palette.mode === "light"? theme.palette.grey[200] : theme.palette.grey[900],
    borderRadius: ".5rem",
    padding: "1rem .5rem",
    marginTop: "1rem"
}));

const SignatureUserInfoContainer = styled("span")(() => ({
    display: "flex",
    alignItems: "center"
}));

const InputsContainer = styled("div")(() => ({
    display: "flex",
    flexDirection: "column",
    gap: ".5rem",
    marginTop: "1rem"
}));

export function ReworkDrawer(props: ReworkDrawerProps) {
    const dataContext = useContext(AppContext);
    const themeContext = useContext(ThemeProviderContext);
    const {setRightDrawerPinned: setRightDrawerPinnedForTheme} = themeContext;
    const {setRightDrawerPinned} = dataContext;
    const dispatch: DispatchType = useDispatch();
    const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
    const {open, onClose, selectedRouting, routings} = props;
    const {xrefId, xrefSeq, processType, routingType} = selectedRouting;
    const theme = useTheme();
    const [reworkReason, setReworkReason] = useState<string>("");
    const [process, setProcess] = useState<string>("");
    const [deficiency, setDeficiency] = useState<string>("");
    const [signaturesToPrev, setSignaturesToPrev] = useState<SignatureWithOQESAndFiller[]>([]);
    const userPreferencesRequest = useSelector<RootState, PreferencesStateType>(
        (state: RootState) => selectPreferences(state)
    );
    const userInfoRequest = useSelector<RootState, UserState>(
        (state: RootState) => selectMyInfo(state)
    );
    const reworkSignaturesRequest = useSelector<RootState, ReworkSignaturesState | undefined>(
        (state: RootState) => selectReworkSignatures(state, xrefId, xrefSeq, processType)
    );
    const stopLightStatusRequest = useSelector<RootState, GetStopLightStatusState | undefined>(
        (state: RootState) => selectStopLightStatus(state, xrefId, xrefSeq)
    );
    const ersInfoRequest = useSelector<RootState, ErsInfoState | undefined>(
        (state: RootState) => selectErsInfo(state, xrefId)
    );
    const ersInfo = ersInfoRequest?.data;
    const overallDataRequest = useSelector<RootState, GatherAllDataState | undefined>(
        (state: RootState) => selectProcessData(state, xrefId, xrefSeq, processType)
    );
    const getNexStateRequest = useSelector<RootState, GetNextStateWithConditionCheckState | undefined>(
        (state: RootState) => selectGetNextStateWithConditionCheckRequest(state, ersInfo?.jointType?? "", ersInfo?.leadTrade?? "")
    );
    const nextState = getNexStateRequest?.data;
    const overallData = overallDataRequest?.data?.overallData;
    const stopLightStatus = stopLightStatusRequest?.data;
    const userInfo = userInfoRequest.data;
    const userPreferences = userPreferencesRequest.data;
    const reworkSignatures = reworkSignaturesRequest?.data;
    const cancelTokenSource = axios.CancelToken.source();
    const isStructural = processType === PROCESS_TYPES.OTHER;
    const previousSeq = getPreviousSeq();
    const signaturesThatCanBePreved = reworkSignatures?.filter((reworkSignature: SignatureWithOQESAndFiller) => {
        return reworkSignature.signature.xrefSeq === previousSeq;
    });
    const canPrevAtAll = reworkSignatures? reworkSignatures.filter((reworkSignature: SignatureWithOQESAndFiller) => {
        return reworkSignature.signature.xrefSeq === xrefSeq && reworkSignature.signature.signType !== "K";
    }).length === 0 && !isStructural: false;
    const routingName = formatRoutingName(routingType);
    const confirmationDialogMessage: JSX.Element = (
        <Typography variant={"body2"}>
            This will Kick the Current Signatures for all Current Routing(s) up to and including the <b>{routingName}</b>
            &nbsp;Routing and reopen it for rework. This action can't be undone.
        </Typography>
    );
    const successDialogMessage = `Rework submitted! ${routingName} is now the current routing.`;

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    useEffect(() => {
        if (open && xrefId && xrefSeq && processType) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            dispatch(getReworkSignatures(options, xrefId, xrefSeq, processType));
        }
    }, [open, xrefId, xrefSeq, processType]);

    useEffect(() => {
        if (ersInfo && signaturesToPrev.length > 0) {
            const {jointType, leadTrade} = ersInfo;
            const isPolyXref = processType === PROCESS_TYPES.POLY;
            const options: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            const signatures: SignatureWithOQESFillersAndProcessType[] = signaturesToPrev.map((signatureToPrev: SignatureWithOQESAndFiller) => {
                return {
                    signature: signatureToPrev.signature,
                    oqesCollection: signatureToPrev.oqesCollection,
                    processType: processType
                }
            });
            const postBody: GetNextStateWithConditionCheckParams = {
                listOfSignatures: signatures,
                stopLightStatus: isPolyXref? stopLightStatus ?? "" : "",
                jointType: jointType,
                leadTrade: leadTrade,
                specialCondition: "NONE",
                exclusionInspection: false,
                action: AdminActions.REWORK
            };
            dispatch(getNextStateWithConditionCheck(options, postBody));
        }
    }, [stopLightStatus, ersInfo, reworkSignatures, processType, signaturesToPrev]);

    function handleCloseDrawer() {
        const anythingChanged = process.length > 0 || deficiency.length > 0 || reworkReason.length > 0 ||
                                signaturesToPrev.length > 0;
        if (anythingChanged) {
            const alertDialogProps: AlertDialogProps = {
                title: DISCARD_CHANGES_TITLE,
                message: DISCARD_CHANGES_MESSAGE,
                open: true,
                onClose: handleCancelClick,
                action: "Cancel",
                secondaryAction: "Discard",
                onAction: handleCancelClick,
                onSecondaryAction: handleClose,
                variant: "warning"
            };
            dispatch(setAlertDialogProps(alertDialogProps));
        } else {
            handleClose();
        }
    }

    function handleClose() {
        onClose?.();
        setProcess("");
        setDeficiency("");
        setReworkReason("");
        if (userPreferences?.reworkDrawerPinned) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const preferences: Preferences = {
                ...userPreferences,
                reworkDrawerPinned: false
            };
            dispatch(updatePreferences(options, preferences));
            setRightDrawerPinned({isPinned: false, width: "0"});
            setRightDrawerPinnedForTheme({isPinned: false, width: "0"});
        }
    }

    function handlePin() {
        const currentValue = userPreferences?.reworkDrawerPinned?? false;
        const newValue = !currentValue;
        const options: Options = {
            cancelTokenSource: cancelTokenSource
        };
        const preferences: Preferences = {
            ...userPreferences,
            reworkDrawerPinned: newValue
        };
        dispatch(updatePreferences(options, preferences));
        setRightDrawerPinned({isPinned: newValue, width: newValue? "20rem" : "0"});
        setRightDrawerPinnedForTheme({isPinned: newValue, width: newValue? "20rem" : "0"});
    }

    function handleProcessChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newProcess = event.target.value;
        setProcess(newProcess);
    }

    function handleDeficiencyChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newDeficiency = event.target.value;
        setDeficiency(newDeficiency);
    }

    function handleEditorialReasonChange(event: React.ChangeEvent<HTMLInputElement>) {
        const newEditorialReason = event.target.value;
        if (newEditorialReason.length <= REASON_INPUT_MAX_LENGTH) {
            setReworkReason(newEditorialReason);
        }
    }

    function handleCancelClick() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleSubmitClick() {
        const alertDialogProps: AlertDialogProps = {
            open: true,
            onClose: handleCancelClick,
            title: "Submit Rework?",
            message: confirmationDialogMessage,
            variant: "warning",
            action: "Cancel",
            secondaryAction: "Submit",
            onAction: handleCancelClick,
            onSecondaryAction: handleAlertDialogSubmitClick
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleCpjSubmit() {
        if (reworkSignatures && userInfo && ersInfo && overallData && overallData.length > 0) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const {badge, userid, departmentnumber} = userInfo;
            const [processCode, processDescription] = process.split(" - ");
            const [deficiencyCode, deficiencyDescription] = deficiency.split(" - ");
            const routingTypeIndex = reworkSignatures.findIndex((reworkSignature: SignatureWithOQESAndFiller) => {
                return reworkSignature.signature.routingType.toUpperCase() === routingType;
            });
            const signaturesToKick: SignWithOQESRequestParams[] = reworkSignatures.filter((reworkSignature: SignatureWithOQESAndFiller, index: number) => {
                return routingTypeIndex <= index &&
                       reworkSignature.signature.xrefSeq === xrefSeq &&
                       reworkSignature.signature.signType !== "K" &&
                       reworkSignature.signature.kicked === "";
            }).map((reworkSignature: SignatureWithOQESAndFiller) => {
                return oneAURecord(reworkSignature, userInfo, "K", ersInfo, processType, stopLightStatus);
            });
            const formattedSignaturesToPrev: SignWithOQESRequestParams[] = signaturesToPrev.map((signatureToPrev: SignatureWithOQESAndFiller) => {
                return oneAURecord(signatureToPrev, userInfo, "P", ersInfo, processType, stopLightStatus);
            });
            const postBody: AdminUpdateReworkRequestParams = {
                signaturesWithOqesAndFillers: signaturesToPrev.length > 0? formattedSignaturesToPrev : signaturesToKick,
                comment: reworkReason,
                processCode: processCode,
                processDescription: processDescription,
                deficiencyCode: deficiencyCode,
                deficiencyDescription: deficiencyDescription,
                userBadge: badge,
                userId: userid,
                userDept: departmentnumber,
                previousSeq: previousSeq,
                processType: processType,
                openRecordForPrevs: signaturesToPrev.length > 0? nextState ?? "" : routingType,
                lastModified: overallData[0].lastModified ?? "",
                lastPrev: getLastPrev(),
            };
            dispatch(postAdminUpdateRework(options, postBody)).then((_: any) => {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                const postBody2: PostCpjRoutingParameters = {
                    xref: xrefId,
                    seq: xrefSeq,
                    cpj_status: signaturesToPrev.length > 0? nextState ?? "" : routingType,
                    next_job: signaturesToPrev.length > 0? nextState ?? "" : routingType,
                };
                dispatch(postCpjRouting(options, postBody2));
                setProcess("");
                setDeficiency("");
                setReworkReason("");
                setSignaturesToPrev([]);
                onClose?.()
            }).catch((_: any) => {
                const alertDialogProps: AlertDialogProps = {
                    open: true,
                    onClose: handleCancelClick,
                    variant: "error",
                    title: DEFAULT_ERROR_ALERT_TITLE,
                    message: DEFAULT_ERROR_ALERT_MESSAGE,
                    action: 'Close'
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            });
        }
    }

    function handleStructuralSubmit() {
        if (routings) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const [processCode] = process.split(" - ");
            const [deficiencyCode] = deficiency.split(" - ");
            const routingTypeIndex = routings.findIndex((routing: AccordionRouting) => {
                return routing.routingType === routingType;
            });
            const cpjRoutings: CpjRouting[] = routings.filter((routing: AccordionRouting, index: number) => {
                    return routingTypeIndex <= index && (routing.status === "S" || routing.status === "P");
            }).map((routing: AccordionRouting) => {
                    return {
                        operation: routing.routingType,
                        status: "KICK"
                    }
            });
            const postBody: PutCpjRoutingParameters = {
                xref: xrefId,
                seq: xrefSeq,
                dialog_work_order: "",
                event_code: "AU",
                cause_code: processCode,
                reason_code: deficiencyCode,
                reason_and_cause: "",
                change_reason: reworkReason,
                routing: cpjRoutings
            };
            dispatch(putCpjRouting(options, postBody)).then((response: any) => {
                const {status} = response.status;
                if (status !== "Failed") {
                    const alertProps: AlertProps = {
                        severity: "success"
                    };
                    dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                    setProcess("");
                    setDeficiency("");
                    setReworkReason("");
                    setSignaturesToPrev([]);
                } else {
                    const alertDialogProps: AlertDialogProps = {
                        open: true,
                        onClose: handleCancelClick,
                        variant: "error",
                        title: DEFAULT_ERROR_ALERT_TITLE,
                        message: DEFAULT_ERROR_ALERT_MESSAGE,
                        action: 'Close'
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            });
        }
    }

    function handleAlertDialogSubmitClick() {
        if (isStructural) {
            handleStructuralSubmit();
        } else {
            handleCpjSubmit();
        }
    }

    function handleCheckSignatureToPrev(signature: SignatureWithOQESAndFiller) {
        const signatureIndex = signaturesToPrev.findIndex((signatureToKick: SignatureWithOQESAndFiller) => {
            return signatureToKick.signature.id === signature.signature.id;
        });

        if (signatureIndex === -1) {
            const newSignaturesToKick = [...signaturesToPrev, signature];
            setSignaturesToPrev(newSignaturesToKick);
        } else {
            let newSignaturesToKick: SignatureWithOQESAndFiller[];
            if (signatureIndex === 0) {
                newSignaturesToKick = signaturesToPrev.slice(signatureIndex + 1);
            } else if (signatureIndex + 1 === signaturesToPrev.length) {
                newSignaturesToKick = signaturesToPrev.slice(0, signatureIndex);
            } else {
                newSignaturesToKick = [...signaturesToPrev.slice(0, signatureIndex),
                    ...signaturesToPrev.slice(signatureIndex + 1)];
            }
            setSignaturesToPrev(newSignaturesToKick);
        }
    }

    function getDrawerVariant() {
        if (isMobile) {
            return "temporary";
        }
        return open && userPreferences?.reworkDrawerPinned? "permanent" : "temporary";
    }

    function formatRoutingName(routing: string) {
        const firstCharacter = routing.slice(0, 1);
        const rest = routing.slice(1);
        return firstCharacter.toUpperCase() + rest.toLowerCase();
    }

    function getLastPrev() {
        if (reworkSignatures) {
            let lastPrev = "";
            let lastPrevIndex = 0;
            signaturesToPrev.forEach((signatureToPrev: SignatureWithOQESAndFiller) => {
                const {routingType} = signatureToPrev.signature;
                const routingIndex = reworkSignatures.findIndex((reworkSignature: SignatureWithOQESAndFiller) => {
                    return reworkSignature.signature.id === signatureToPrev.signature.id;
                });
                if (routingIndex > lastPrevIndex) {
                    lastPrevIndex = routingIndex;
                    lastPrev = routingType;
                }
            });
            return lastPrev;
        }
        return "";
    }

    function getPreviousSeq() {
        const seqNumber = parseInt(xrefSeq);
        const previousSeq = seqNumber - 1;
        if (previousSeq < 10) {
            return `0${previousSeq}`;
        }
        return `${previousSeq}`
    }

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: "20rem"
                }
            }}
            hideBackdrop
            open={open}
            onClose={handleCloseDrawer}
            variant={getDrawerVariant()}
            anchor={"right"}
            elevation={userPreferences?.reworkDrawerPinned? 0 : 16}
        >
            <AppBar
                position={"sticky"}
                color={"inherit"}
                elevation={0}
                sx={(theme: Theme) => ({
                    backdropFilter: "blur(.375rem)",
                    backgroundColor: alpha(theme.palette.background.paper, .8)
                })}
            >
                <Toolbar
                    style={{
                        padding: "0 .5rem 0 1.5rem",
                        display: 'flex',
                        justifyContent: "space-between",
                    }}
                >
                    <Typography
                        variant={"h6"}
                        display={"inline"}
                        sx={{
                            flex: 1
                        }}
                    >
                        Rework
                    </Typography>
                    {!isMobile &&
                    <Tooltip title={userPreferences?.reworkDrawerPinned? "Unpin" : "Pin"}>
                        <IconButton
                            color={userPreferences?.reworkDrawerPinned? "primary" : "default"}
                            onClick={handlePin}
                        >
                            <PushPinOutlinedIcon/>
                        </IconButton>
                    </Tooltip>
                    }
                    <Tooltip title={"Cancel"}>
                        <IconButton onClick={handleCloseDrawer}>
                            <CloseIcon/>
                        </IconButton>
                    </Tooltip>
                </Toolbar>
            </AppBar>
            <DrawerBody>
                <div>
                    <DrawerSection>
                        <Typography
                            variant={"subtitle2"}
                            sx={{color: theme.palette.primary.light}}
                            marginBottom={".25rem"}
                        >
                            Reopening
                        </Typography>
                        <Typography
                            sx={{
                                color: theme.palette.mode === "light"? theme.palette.primary.darker : theme.palette.primary.lighter,
                                textTransform: "capitalize"
                            }}
                            marginBottom={".5rem"}
                            variant={"h5"}
                        >
                            {routingType.toLowerCase()}
                        </Typography>
                        <Typography color={"textSecondary"} marginBottom={".5rem"} variant={"body2"}>
                            This will Kick all Current Signatures for <br/>
                            Routings up to, and including, this one.
                        </Typography>
                        <Typography variant={"caption"} color={"textSecondary"}>
                            <em>* Indicates required fields</em>
                        </Typography>
                        <InputsContainer>
                            <TextField
                                autoComplete={"off"}
                                select
                                required
                                fullWidth
                                variant={"filled"}
                                label={"Process"}
                                value={process}
                                onChange={handleProcessChange}
                                helperText={" "}
                            >
                                {PROCESS_DROP_DOWN_VALUES.map((processDropDownValue: string) => {
                                    return (
                                        <MenuItem key={processDropDownValue} value={processDropDownValue}>
                                            {processDropDownValue}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                            <TextField
                                autoComplete={"off"}
                                select
                                required
                                fullWidth
                                variant={"filled"}
                                label={"Deficiency"}
                                value={deficiency}
                                onChange={handleDeficiencyChange}
                                helperText={" "}
                            >
                                {DEFICIENCY_DROP_DOWN_VALUES.map((deficiencyDropDownValue: string) => {
                                    return (
                                        <MenuItem key={deficiencyDropDownValue} value={deficiencyDropDownValue}>
                                            {deficiencyDropDownValue}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                            <TextField
                                autoComplete={"off"}
                                label={"Reason for Rework"}
                                required
                                fullWidth
                                variant={"filled"}
                                value={reworkReason}
                                onChange={handleEditorialReasonChange}
                                InputProps={{
                                    required: false
                                }}
                                sx={{
                                    display: "block"
                                }}
                                helperText={`${reworkReason.length}/${REASON_INPUT_MAX_LENGTH}`}
                            />
                        </InputsContainer>

                    </DrawerSection>
                    {canPrevAtAll && signaturesThatCanBePreved && signaturesThatCanBePreved.length > 0 &&
                        <>
                            <Divider sx={{margin: ".5rem 0 0 0"}}/>
                            <DrawerSection>
                                <Typography variant={"h6"}>
                                    Do any of the following Signatures <br/>
                                    need to be PREV'ed?
                                </Typography>
                                {signaturesThatCanBePreved.map((signature: SignatureWithOQESAndFiller) => {
                                    const {id, routingType, username, badge, dateTime, kicked} = signature.signature;
                                    const isChecked = signaturesToPrev.findIndex((signatureToPrev: SignatureWithOQESAndFiller) => {
                                        return signatureToPrev.signature.id === id;
                                    }) !== -1;

                                    return (
                                        <SignatureContainer key={id}>
                                            <Grid container spacing={2}>
                                                <Grid item alignSelf={"center"}>
                                                    <Checkbox
                                                        checked={isChecked}
                                                        onChange={() => handleCheckSignatureToPrev(signature)}
                                                    />
                                                </Grid>
                                                <Grid item>
                                                    <Typography
                                                        variant={"subtitle1"}
                                                        sx={{
                                                            textTransform: "capitalize",
                                                            alignItem: "center"
                                                        }}
                                                    >
                                                        {routingType.toLowerCase()} {kicked && `(${kicked.toUpperCase()})`}
                                                    </Typography>
                                                    <SignatureUserInfoContainer>
                                                        <PersonOutlineIcon
                                                            sx={{
                                                                color: theme.palette.text.secondary,
                                                                marginRight: ".25rem"
                                                            }}
                                                        />
                                                        <Typography
                                                            variant={"body2"}
                                                            display={"inline"}
                                                            color={"textSecondary"}
                                                        >
                                                            {username} ({badge})
                                                        </Typography>
                                                    </SignatureUserInfoContainer>
                                                    <Typography variant={"body2"} color={"textSecondary"}>
                                                        {dateTime && D604DateFormat(dateTime)}
                                                    </Typography>
                                                </Grid>
                                            </Grid>
                                        </SignatureContainer>
                                    );
                                })}
                            </DrawerSection>
                        </>
                    }
                </div>
                <Button
                    disabled={
                        process.length === 0 ||
                        deficiency.length === 0 ||
                        reworkReason.length === 0 ||
                        signaturesToPrev.length === 0 && canPrevAtAll ||
                        (!isStructural && reworkSignatures?.length === 0)
                    }
                    onClick={handleSubmitClick}
                    sx={{
                        justifySelf: "flex-end",
                        margin: ".5rem .25rem 1.5rem 1.5rem"
                    }}
                    variant={"contained"}
                >
                    Submit
                </Button>
            </DrawerBody>
        </Drawer>
    )
}