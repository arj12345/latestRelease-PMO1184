import {
    AlertProps,
    alpha,
    AppBar,
    Button,
    Drawer,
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
import CloseIcon from "@mui/icons-material/Close";
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import React, {useContext, useEffect, useState} from "react";
import {REASON_INPUT_MAX_LENGTH} from "../../../../../../../constants/Numbers";
import {
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    DEFICIENCY_DROP_DOWN_VALUES,
    DISCARD_CHANGES_MESSAGE,
    DISCARD_CHANGES_TITLE,
    Drawers,
    PROCESS_DROP_DOWN_VALUES, PROCESS_TYPES
} from "../../../../../../../constants/Strings";
import {useDispatch, useSelector} from "react-redux";
import {
    closeEditorialDrawer, deprogress,
    gatherAllProcessData,
    getAllCPJSignatures,
    getERSDetails,
    getERSInfo,
    openAlertSnackbar,
    openReworkDrawer,
    postCpjRouting,
    setAlertDialogProps,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen,
    updateAdminAuditorial
} from "../../../../../../../redux/actions";
import axios from "axios";
import {Options} from "../../../../../../../redux/common";
import {DispatchType, RootState} from "../../../../../../../redux/store";
import {ErsInfoState, UserState} from "../../../../../../../model";
import {
    selectEditorialDrawerOpenState,
    selectErsDetails,
    selectErsInfo,
    selectIncomingDrawer,
    selectIncomingReworkRoutings,
    selectIncomingSelectedRouting,
    selectMyInfo,
    selectProcessData,
    selectSelectedRouting,
    selectStopLightStatus,
} from "../../../../../../../redux/selectors";
//import {SignatureComment} from "../../../../../../model";
import {
    GatherAllData,
    GatherAllDataState,
    GetStopLightStatusState,
    UpdateAdminAuditorialParams
} from "../../../../../../../model/internal/Miscellaneous";
import {AlertDialogProps} from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {oneAURecord} from "../../../../../../../utils/adminCERUtils";
import {CpjRouting, DeprogressParameters, PostCpjRoutingParameters} from "../../../../../../../model/ers/Ers";
import {AppContext} from "../../../../../../../utils/LayoutWrapper";
import {ThemeProviderContext} from "@d604/origin-ui";
import {AccordionRouting, AccordionRoutingSignature} from "../../../../../../../model/general/AccordionRouting";
import useStorage from "../../../../../../../custom-hooks/useStorage";
import {getDrawerVariant} from "../../../../../../../utils/drawers";
import { getCurrentRouting } from "../../../../../../../utils/ers";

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

const InputsContainer = styled("div")(() => ({
    display: "flex",
    flexDirection: "column",
    gap: ".5rem",
    marginTop: "1rem"
}));

/*const SignatureContainer = styled("div")(({theme}) => ({
    backgroundColor: theme.palette.mode === "light"? theme.palette.grey[200] : theme.palette.grey[900],
    borderRadius: ".5rem",
    padding: "1rem",
    marginTop: "1rem"
}));

const SignatureControlContainer = styled("span")(() => ({
    display: "flex",
    alignItems: "center"
}));*/

/*
*TODO: Commented out logic is for the additional signatures to kick functionality which will be implemented eventually.
*/
export function EditorialDrawer() {
    const dataContext = useContext(AppContext);
    const themeContext = useContext(ThemeProviderContext);
    const open = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const selectedRouting = useSelector((state: RootState) => selectSelectedRouting(state));
    const incomingDrawer = useSelector((state: RootState) => selectIncomingDrawer(state));
    const incomingSelectedRouting = useSelector((state: RootState) => selectIncomingSelectedRouting(state));
    const incomingReworkRoutings = useSelector((state: RootState) => selectIncomingReworkRoutings(state));
    const [editorialDrawerPinned, setEditorialDrawerPinned] = useStorage("editorialDrawerPinned", false);
    const {setRightDrawerPinned: setRightDrawerPinnedForTheme} = themeContext;
    const {setRightDrawerPinned} = dataContext;
    const dispatch: DispatchType = useDispatch();
    const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
    const {xrefId, xrefSeq, processType, routingType, currentRouting, signatures} = selectedRouting;
    console.log(currentRouting,'currentRouting')
    const theme = useTheme();
    const [editorialReason, setEditorialReason] = useState<string>("");
    const [process, setProcess] = useState<string>("");
    const [deficiency, setDeficiency] = useState<string>("");
    /*const [signaturesToKick, setSignaturesToKick] = useState<SignatureWithOQESAndFiller[]>([]);
    const [signatureComments, setSignatureComments] = useState<SignatureComment[]>([]);*/
    const userInfoRequest = useSelector<RootState, UserState>(
        (state: RootState) => selectMyInfo(state)
    );
    const stopLightStatusRequest = useSelector<RootState, GetStopLightStatusState | undefined>(
        (state: RootState) => selectStopLightStatus(state, xrefId, xrefSeq)
    );
    const ersInfoRequest = useSelector<RootState, ErsInfoState | undefined>(
        (state: RootState) => selectErsInfo(state, xrefId)
    );
    const overallDataRequest = useSelector<RootState, GatherAllDataState | undefined>(
        (state: RootState) => selectProcessData(state, xrefId, xrefSeq, processType)
    );
    const overallData = overallDataRequest?.data?.overallData;
    const overallGatherData = overallDataRequest?.data as GatherAllData;
    const stopLightStatus = stopLightStatusRequest?.data;
    const ersInfo = ersInfoRequest?.data;
    const userInfo = userInfoRequest.data;
    /*const signaturesThatCanBeKicked = signatures?.filter((dummySignature: SignatureWithOQESAndFiller) => {
        const {kicked} = dummySignature.signature;
        return kicked?.toUpperCase() !== "K";
    });*/
    const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xrefId || ''));
    const ersDetails = ersDetailsResponse?.data
    const actualCurrentRouting = (ersDetails && processType)? getCurrentRouting(processType, overallGatherData ||[], ersDetails) : '';
    const cancelTokenSource = axios.CancelToken.source();
    const routingName = formatRoutingName(routingType);
    const confirmationDialogMessage: JSX.Element = (
        <Typography variant={"body2"}>
            This will Kick the Current Signature(s) for the <b>{routingName}</b> Routing and reopen it for editing.
            This action can't be undone.
        </Typography>
    );
    const successDialogMessage = `Editorial submitted! ${routingName} is now the current routing.`;

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    console.log(actualCurrentRouting,'actualCurrentRouting')

    useEffect(() => {
        if (open && xrefId && xrefSeq) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            dispatch(getAllCPJSignatures(options, xrefId, xrefSeq));
        }
    }, [open, xrefId, xrefSeq]);

    useEffect(() => {
        if (open && incomingDrawer !== Drawers.NONE) {
            handleCloseDrawer();
        }
    }, [open, incomingDrawer, dispatch]);

    function handleCloseDrawer() {
        const anythingChanged = process.length > 0 || deficiency.length > 0 || editorialReason.length > 0;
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
        setProcess("");
        setDeficiency("");
        setEditorialReason("");
        //setSignaturesToKick([]);
        dispatch(closeEditorialDrawer());
        if (editorialDrawerPinned) {
            setEditorialDrawerPinned(false);
            setRightDrawerPinned({isPinned: false, width: "0"});
            setRightDrawerPinnedForTheme({isPinned: false, width: "0"});
        }
        if (incomingDrawer !== Drawers.NONE) {
            switch (incomingDrawer) {
                case Drawers.REWORK:
                    dispatch(openReworkDrawer(incomingSelectedRouting, incomingReworkRoutings));
                    break;
                case Drawers.SIGN:
                    dispatch(setSignDrawerOpen(true));
                    break;
                case Drawers.CUT_CHIT:
                    dispatch(setCutChitDrawerOpen(true));
                    break;
            }
            dispatch(setIncomingDrawer(Drawers.NONE));
        }
    }

    function handlePin() {
        const newValue = !editorialDrawerPinned;
        setEditorialDrawerPinned(newValue);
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
            setEditorialReason(newEditorialReason);
        }
    }

    function handleCancelClick() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
        dispatch(setIncomingDrawer(Drawers.NONE));
    }

    function handleSubmitClick() {
        if (signatures !== null && signatures !== undefined) {
            const alertDialogProps: AlertDialogProps = {
                open: true,
                onClose: handleCancelClick,
                title: "Submit Editorial?",
                message: confirmationDialogMessage,
                variant: "warning",
                action: "Cancel",
                secondaryAction: "Submit",
                onAction: handleCancelClick,
                onSecondaryAction: handleAlertDialogSubmitClick
            };
            dispatch(setAlertDialogProps(alertDialogProps));
        }
    }

    function handleCPJSubmit() {
        if (signatures && userInfo && overallData && overallData.length > 0 && ersInfo && xrefId && xrefSeq) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const optionsB: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            const {badge, userid, departmentnumber} = userInfo;
            const [processCode, processDescription] = process.split(" - ");
            const [deficiencyCode, deficiencyDescription] = deficiency.split(" - ");
            const signaturesToKick = signatures.filter((cpjSignature: AccordionRoutingSignature) => {
                return cpjSignature.routingType.toUpperCase() === routingType.toUpperCase() &&
                    cpjSignature.xrefSeq === xrefSeq &&
                    cpjSignature.signType !== "K" &&
                    cpjSignature.kicked === "" ;
            }).map((cpjSignature: AccordionRoutingSignature) => {
                return oneAURecord(cpjSignature, userInfo, "K", ersInfo, processType, stopLightStatus);
            });
            const postBody: UpdateAdminAuditorialParams = {
                signaturesWithOqesAndFillers: signaturesToKick,
                comment: editorialReason,
                processCode: processCode,
                processDescription: processDescription,
                deficiencyCode: deficiencyCode,
                deficiencyDescription: deficiencyDescription,
                userDept: departmentnumber,
                userBadge: badge,
                userId: userid,
                lastModified: overallData[0].lastModified ?? "",
                exclusionInspection: false,
                currentRouting: actualCurrentRouting || ''
            };
            dispatch(updateAdminAuditorial(options, userid, postBody)).then((_: any) => {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                const postBody2: PostCpjRoutingParameters = {
                    xref: xrefId,
                    seq: xrefSeq,
                    cpj_status: currentRouting,
                    next_job: currentRouting,
                };
                dispatch(postCpjRouting(options, postBody2));
                dispatch(gatherAllProcessData(optionsB, xrefId, xrefSeq, processType));
                dispatch(getERSDetails(optionsB, xrefId));
                dispatch(getERSInfo(optionsB, xrefId, xrefSeq));
                dispatch(getAllCPJSignatures(optionsB, xrefId));
                setProcess("");
                setDeficiency("");
                setEditorialReason("");
                //setSignaturesToKick([]);
                dispatch(closeEditorialDrawer());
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
        const options: Options = {
            cancelTokenSource: cancelTokenSource
        };
        const optionsB: Options = {
            cancelTokenSource: cancelTokenSource,
            forceRefresh: true
        };
        const [processCode] = process.split(" - ");
        const [deficiencyCode] = deficiency.split(" - ");
        const routing: CpjRouting = {
            operation: selectedRouting.routingType,
            status: "KICK"
        };
        const postBody: DeprogressParameters = {
            xref: xrefId,
            seq: xrefSeq,
            event_code: "AE",
            cause_code: processCode,
            reason_code: deficiencyCode,
            reason_and_cause: "",
            change_reason: editorialReason,
            routing: [routing]
        };
        dispatch(deprogress(options, postBody)).then((response: any) => {
            const {status} = response.status;
            if (status !== "Failed") {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                dispatch(gatherAllProcessData(optionsB, xrefId, xrefSeq, processType));
                setProcess("");
                setDeficiency("");
                setEditorialReason("");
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

    function handleAlertDialogSubmitClick() {
        if (processType === PROCESS_TYPES.OTHER) {
            handleStructuralSubmit();
        } else {
            handleCPJSubmit();
        }
    }

    /*function handleCheckSignatureToKick(signature: SignatureWithOQESAndFiller) {
        const signatureIndex = signaturesToKick.findIndex((signatureToKick: SignatureWithOQESAndFiller) => {
            return signatureToKick.signature.id === signature.signature.id;
        });

        if (signatureIndex === -1) {
            const newSignaturesToKick = [...signaturesToKick, signature];
            setSignaturesToKick(newSignaturesToKick);
        } else {
            let newSignaturesToKick: SignatureWithOQESAndFiller[];
            if (signatureIndex === 0) {
                newSignaturesToKick = signaturesToKick.slice(signatureIndex + 1);
            } else if (signatureIndex + 1 === signaturesToKick.length) {
                newSignaturesToKick = signaturesToKick.slice(0, signatureIndex);
            } else {
                newSignaturesToKick = [...signaturesToKick.slice(0, signatureIndex),
                                       ...signaturesToKick.slice(signatureIndex + 1)];
            }
            setSignaturesToKick(newSignaturesToKick);
        }
    }

    function handleChangeComments(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, signatureId: number) {
        const newComments = event.target.value;
        if (newComments.length <= REASON_INPUT_MAX_LENGTH) {
            const signatureCommentIndex = signatureComments.findIndex((signatureComment: SignatureComment) => {
                return signatureComment.id === signatureId;
            });

            if (signatureCommentIndex === -1) {
                const newSignatureComment: SignatureComment = {
                    id: signatureId,
                    comments: newComments
                };
                setSignatureComments([...signatureComments, newSignatureComment]);
            } else {
                const signatureCommentsCopy = signatureComments;
                signatureCommentsCopy[signatureCommentIndex].comments = newComments;
                setSignatureComments(signatureCommentsCopy);
            }
        }
    }*/

    function formatRoutingName(routing: string) {
        const firstCharacter = routing.slice(0, 1);
        const rest = routing.slice(1);
        return firstCharacter.toUpperCase() + rest.toLowerCase();
    }

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: "20rem"
                }
            }}
            hideBackdrop
            variant={getDrawerVariant(open, editorialDrawerPinned, isMobile)}
            open={open}
            onClose={handleCloseDrawer}
            anchor={"right"}
            elevation={editorialDrawerPinned? 0 : 16}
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
                        Editorial
                    </Typography>
                    {!isMobile &&
                    <Tooltip title={editorialDrawerPinned? "Unpin" : "Pin"}>
                        <IconButton
                            color={editorialDrawerPinned? "primary" : "default"}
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
                                label={"Reason for Editorial"}
                                required
                                fullWidth
                                variant={"filled"}
                                value={editorialReason}
                                onChange={handleEditorialReasonChange}
                                sx={{
                                    display: "block"
                                }}
                                InputProps={{
                                    required: false
                                }}
                                helperText={`${editorialReason.length}/${REASON_INPUT_MAX_LENGTH}`}
                            />
                        </InputsContainer>

                    </DrawerSection>
                    {/*<Divider sx={{margin: ".5rem 0 0 0"}}/>
                    <DrawerSection>
                        <Typography variant={"h6"}>
                            Do any of these additional Signatures <br/> need to be Kicked?
                        </Typography>
                        {signaturesThatCanBeKicked.map((signature: SignatureWithOQESAndFiller) => {
                            const {id, routingType} = signature.signature;
                            const comments = signatureComments.find((signatureComment: SignatureComment) => {
                               return signatureComment.id === id;
                            })?.comments;
                            const isChecked = signaturesToKick.findIndex((signatureToKick: SignatureWithOQESAndFiller) => {
                                return signatureToKick.signature.id === id;
                            }) !== -1;

                            return (
                                <SignatureContainer key={id}>
                                    <SignatureControlContainer>
                                        <Checkbox
                                            checked={isChecked}
                                            onChange={() => handleCheckSignatureToKick(signature)}
                                        />
                                        <Typography
                                            variant={"subtitle1"}
                                            sx={{
                                                marginLeft: ".5rem",
                                                textTransform: "capitalize"
                                            }}
                                            display={"inline"}
                                        >
                                            {routingType.toLowerCase()}
                                        </Typography>
                                    </SignatureControlContainer>
                                    <Typography margin={".5rem 0 .5rem .5rem"} color={"textSecondary"}>
                                        Kicked for Rework.
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        required
                                        variant={"outlined"}
                                        label={"Comments"}
                                        value={comments?? ""}
                                        onChange={(event) => handleChangeComments(event, id)}
                                        helperText={`${comments?.length || 0}/${REASON_INPUT_MAX_LENGTH}`}
                                    />
                                </SignatureContainer>
                            );
                        })}
                    </DrawerSection>*/}
                </div>
                <Button
                    disabled={process.length === 0 || deficiency.length === 0 || editorialReason.length === 0}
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
    );
}