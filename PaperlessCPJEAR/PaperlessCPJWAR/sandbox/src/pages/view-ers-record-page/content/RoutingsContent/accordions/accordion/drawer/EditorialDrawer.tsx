import {
    AlertProps,
    alpha,
    AppBar,
    Button,
    Checkbox, CircularProgress,
    Drawer,
    IconButton,
    MenuItem,
    styled,
    TextField,
    Theme,
    Toolbar,
    Tooltip,
    Typography, useMediaQuery,
    useTheme
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import React, {useContext, useEffect, useState} from "react";
import {REASON_INPUT_MAX_LENGTH} from "../../../../../../../constants/Numbers";
import {
    BURN_JS_RTI_B4,
    CAULK_JS_RTI_C4,
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    DEFICIENCY_DROP_DOWN_VALUES,
    DISCARD_CHANGES_MESSAGE,
    DISCARD_CHANGES_TITLE,
    Drawers, PIP_TRADE_RTI_P1,
    POLY_CHECK,
    POLY_LAYER,
    PROCESS_DROP_DOWN_VALUES,
    PROCESS_TYPES,
    WELDINT_OR_FINAL
} from "../../../../../../../constants/Strings";
import {useDispatch, useSelector} from "react-redux";
import {
    closeEditorialDrawer,
    deprogress,
    gatherAllProcessData,
    getAllCPJSignatures,
    getCurrentLayer,
    getERSDetails,
    getERSInfo,
    getPendingSignatures, getValidateMultipleSigns,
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
import {ErsInfoState, SignWithOQESRequestParams, UserState} from "../../../../../../../model";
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
import {D604DateFormat, ThemeProviderContext} from "@d604/origin-ui";
import {AccordionRouting, AccordionRoutingSignature} from "../../../../../../../model/general/AccordionRouting";
import {getDrawerVariant} from "../../../../../../../utils/drawers";
import {getCurrentRouting} from "../../../../../../../utils/ers";
import {UserFullNameAndBadge} from "../../../../../../../components/user/UserFullNameAndBadge";
import {DRAWER_WIDTH} from "@d604/origin-ui/dist/utils/constants";
import {determineLayerType, determineLayerTypeOneSignature, isGoodSign} from "../../../../../signatures/utils";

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

const SignatureContainer = styled("div")(({theme}) => ({
    backgroundColor: theme.palette.mode === "light"? theme.palette.grey[200] : theme.palette.grey[900],
    borderRadius: ".5rem",
    padding: "1rem",
    marginTop: "1rem"
}));

const SignatureControlContainer = styled("span")(() => ({
    display: "flex",
    alignItems: "center"
}));

/*
*TODO: Commented out logic is for the additional signatures to kick functionality which will be implemented eventually.
*/
export function EditorialDrawer() {

    const {setRightDrawerPinned, rightDrawerPinned, isFormDirty, setIsFormDirty, isMobile} = useContext(ThemeProviderContext);
    const theme = useTheme();
    const lgDown = useMediaQuery(theme.breakpoints.between("xs", 'lg'))
    const open = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const selectedRouting = useSelector((state: RootState) => selectSelectedRouting(state)) as AccordionRouting;
    const incomingDrawer = useSelector((state: RootState) => selectIncomingDrawer(state));
    const incomingSelectedRouting = useSelector((state: RootState) => selectIncomingSelectedRouting(state));
    const incomingReworkRoutings = useSelector((state: RootState) => selectIncomingReworkRoutings(state));
    const dispatch: DispatchType = useDispatch();
    const {xrefId, xrefSeq, processType, routingType, currentRouting, signatures } = selectedRouting;

    const [editorialReason, setEditorialReason] = useState<string>("");
    const [process, setProcess] = useState<string>("");
    const [deficiency, setDeficiency] = useState<string>("");
    const [signaturesToKick, setSignaturesToKick] = useState<AccordionRoutingSignature[]>([]);

    const userInfoRequest = useSelector<RootState, UserState>(
        (state: RootState) => selectMyInfo(state)
    );
    const stopLightStatusRequest = useSelector<RootState, GetStopLightStatusState | undefined>(
        (state: RootState) => selectStopLightStatus(state, xrefId, xrefSeq)
    );
    const ersInfoRequest = useSelector<RootState, ErsInfoState | undefined>(
        (state: RootState) => selectErsInfo(state, xrefId, xrefSeq)
    );
    const overallDataRequest = useSelector<RootState, GatherAllDataState | undefined>(
        (state: RootState) => selectProcessData(state, xrefId, xrefSeq, processType)
    );
    const overallData = overallDataRequest?.data?.overallData;
    const overallGatherData = overallDataRequest?.data as GatherAllData;
    const stopLightStatus = stopLightStatusRequest?.data;
    const ersInfo = ersInfoRequest?.data;
    const userInfo = userInfoRequest.data;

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

    const isMultipleBadgeRouting = (routingType === BURN_JS_RTI_B4 || routingType === PIP_TRADE_RTI_P1 || routingType === CAULK_JS_RTI_C4);

    const doesRoutingHaveLayers = (routingType === WELDINT_OR_FINAL 
                                || routingType === POLY_LAYER
                                || routingType === POLY_CHECK
                                || isMultipleBadgeRouting);


    const [isEditorialLoading,setIsEditorialLoading] = useState<boolean>(false)

    // Gets the layered signatures and sorts them so that they are grouped by subroute (Layer 1, layer 2, etc) and within each group ordered by the time they were signed
    // used id instead of timestamp here because everytime a new signature is added to the signatures table it has a higher id than the last, therefore we can use that to sort instead of timestamp
    // higher ids mean newer signatures
    const layeredSignatures = signatures.filter((sig) => isGoodSign(sig))
                                        .sort((a,b) =>
                                                            (a.subRoute ?? 0) - (b.subRoute ?? 0) || (a.id ?? 0) - (b.id ?? 0)
                                        );
    const numberOfLayers = layeredSignatures.reduce((prev, currentVal)=> (currentVal.subRoute !== undefined && currentVal.subRoute > prev) ? currentVal.subRoute: prev, 1);
    const isSubmitDisabled = editorialReason.length === 0 || (processType === PROCESS_TYPES.OTHER && (deficiency.length === 0 || process.length === 0)) || (doesRoutingHaveLayers&&signaturesToKick.length === 0) || isEditorialLoading;
          
        //console.log(layeredSignatures,'layeredSignatures')

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    useEffect(() => {
        if (open && xrefId && xrefSeq && processType !== PROCESS_TYPES.OTHER) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            dispatch(getAllCPJSignatures(options, xrefId, xrefSeq));
        }
    }, [open, xrefId, xrefSeq, processType]);

    useEffect(() => {
        if (open && incomingDrawer !== Drawers.NONE) {
            handleCloseDrawer();
        }
    }, [open, incomingDrawer, dispatch]);

    useEffect(() => {
        setIsFormDirty(!!process.length || !!deficiency.length || !!editorialReason.length)
    }, [process.length, deficiency.length, editorialReason.length])

    function handleCloseDrawer() {
        if (isFormDirty) {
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
        setSignaturesToKick([]);
        if (rightDrawerPinned?.isPinned) {
            setRightDrawerPinned(undefined);
        }
        dispatch(closeEditorialDrawer());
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
        const newValue = !rightDrawerPinned?.isPinned;
        setRightDrawerPinned({isPinned: newValue});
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

    async function handleCPJSubmit() {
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
            const signaturesToKickDefault = signatures.filter((cpjSignature: AccordionRoutingSignature) => {
                return cpjSignature.routingType.toUpperCase() === routingType.toUpperCase() &&
                    cpjSignature.xrefSeq === xrefSeq &&
                    cpjSignature.signType !== "K" &&
                    cpjSignature.kicked === "" ;
            }).map((cpjSignature: AccordionRoutingSignature) => {
                return oneAURecord(cpjSignature, userInfo, "K", ersInfo, processType, stopLightStatus);
            });

            const layeredSignaturesToKick = signaturesToKick.map(sig=>{
                return oneAURecord(sig, userInfo, "K", ersInfo, processType, stopLightStatus);
            }).sort((a, b) =>
                (a?.routingSignatureRecord?.subRoute ?? 0) < (b?.routingSignatureRecord?.subRoute ?? 0)? -1 : 1
            );

            const nextRouting = doesRoutingHaveLayers ? layeredSignaturesToKick?.[0].routingSignatureRecord?.routingType : signaturesToKickDefault?.[0].routingSignatureRecord?.routingType

            const postBody: UpdateAdminAuditorialParams = {
                signaturesWithOqesAndFillers: doesRoutingHaveLayers ? layeredSignaturesToKick : signaturesToKickDefault,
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
            dispatch(updateAdminAuditorial(options, userid, postBody)).then(async(routing: string) => {
                const alertProps: AlertProps = {
                    severity: "success"
                };
                dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                const postBody2: PostCpjRoutingParameters = {
                    xref: xrefId,
                    seq: xrefSeq,
                    cpj_status: nextRouting,
                    next_job: nextRouting,
                };
                try{
                    await dispatch(postCpjRouting(optionsB, postBody2, processType));
                }
                catch{}
                dispatch(gatherAllProcessData(optionsB, xrefId, xrefSeq, processType));
                dispatch(getERSDetails(optionsB, xrefId));
                dispatch(getERSInfo(optionsB, xrefId, xrefSeq));
                dispatch(getAllCPJSignatures(optionsB, xrefId));
                dispatch(getCurrentLayer(optionsB, xrefId, xrefSeq, processType, routing));
                dispatch(getPendingSignatures(optionsB, xrefId, xrefSeq)).catch(Error);

                if(routing === PIP_TRADE_RTI_P1 || routing === CAULK_JS_RTI_C4 || routing === BURN_JS_RTI_B4){
                    dispatch(getValidateMultipleSigns({ cancelTokenSource: null, forceRefresh: true }, xrefId, xrefSeq, processType, routing, userInfo?.badge || ""))
                }

                setIsEditorialLoading(false)
                setProcess("");
                setDeficiency("");
                setEditorialReason("");
                setSignaturesToKick([]);
                dispatch(closeEditorialDrawer());
            }).catch((error: any) => {
                setIsEditorialLoading(false)
                const errorMessage = error?.response?.data?.message;
                const is403or409 = error?.response?.status === 403 || error?.response?.status === 409;
                const alertDialogProps: AlertDialogProps = {
                    open: true,
                    onClose: handleCancelClick,
                    variant: "error",
                    title: DEFAULT_ERROR_ALERT_TITLE,
                    message: is403or409? errorMessage : DEFAULT_ERROR_ALERT_MESSAGE,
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
            status: "KICK",
            reason_for_kick: "AERK: " + editorialReason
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

            const alertProps: AlertProps = {
                severity: "success"
            };
            dispatch(openAlertSnackbar(successDialogMessage, alertProps));
            dispatch(getERSDetails(optionsB, xrefId));
            dispatch(getERSInfo(optionsB, xrefId, xrefSeq));

            setIsEditorialLoading(false)
            setProcess("");
            setDeficiency("");
            setEditorialReason("");
            dispatch(closeEditorialDrawer());

        }).catch((error: any) => {

            setIsEditorialLoading(false)
            const message = error?.message;
            const alertDialogProps: AlertDialogProps = {
                open: true,
                onClose: handleCancelClick,
                variant: "error",
                title: DEFAULT_ERROR_ALERT_TITLE,
                message: message ? message : DEFAULT_ERROR_ALERT_MESSAGE,
                action: 'Close'
            };

            dispatch(setAlertDialogProps(alertDialogProps));
        });
    }

    function handleAlertDialogSubmitClick() {
        setIsEditorialLoading(true)
        if (processType === PROCESS_TYPES.OTHER) {
            handleStructuralSubmit();
        } else {
            handleCPJSubmit();
        }
    }

    function handleCheckSignatureToKick(signature: AccordionRoutingSignature) {
        const signatureIndex = signaturesToKick.findIndex((signatureToKick: AccordionRoutingSignature) => {
            return signatureToKick.id === signature.id;
        });

        if (signatureIndex === -1) {
            const newSignaturesToKick = [...signaturesToKick, signature];
            setSignaturesToKick(newSignaturesToKick);
        } else {
            let newSignaturesToKick: AccordionRoutingSignature[];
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

    function formatRoutingName(routing: string) {
        const firstCharacter = routing.slice(0, 1);
        const rest = routing.slice(1);
        return firstCharacter.toUpperCase() + rest.toLowerCase();
    }

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: DRAWER_WIDTH
                }
            }}
            hideBackdrop
            variant={getDrawerVariant(open, !!rightDrawerPinned?.isPinned, isMobile)}
            open={open}
            onClose={handleCloseDrawer}
            anchor={"right"}
            elevation={rightDrawerPinned?.isPinned ? 0 : 16}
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
                    {!lgDown &&
                    <Tooltip title={rightDrawerPinned?.isPinned ? "Unpin" : "Pin"}>
                        <IconButton
                            color={rightDrawerPinned?.isPinned ? "primary" : "default"}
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
                <div style={{margin: '0 1.5rem 1.5rem 1.5rem'}}>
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
                </div>
            </AppBar>
            <DrawerBody>
                <div>
                    <DrawerSection>
                        <InputsContainer>
                            {processType === PROCESS_TYPES.OTHER ? (
                                <div>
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
                                </div>

                            ) : null }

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
                    
                    {doesRoutingHaveLayers && layeredSignatures.length > 0 && <DrawerSection>
                        <Typography variant={"h6"}>
                            Which of the following Signatures need to be Kicked as part of this Editorial?
                        </Typography>
                        {layeredSignatures.map((signature)=>{
                            const {id, subRoute, dateTime, badge} = signature;
                                const isChecked = signaturesToKick.findIndex((signatureToKick: AccordionRoutingSignature) => {
                                        return signatureToKick.id === id;
                                    }) !== -1;

                            return (
                                <SignatureContainer key={id}>
                                    <SignatureControlContainer>
                                        <Checkbox
                                            checked={isChecked}
                                            onChange={() => handleCheckSignatureToKick(signature)}
                                        />
                                        <div style={{marginLeft:'.5rem'}}>
                                            <Typography
                                                variant={"subtitle1"}
                                              
                                            >
                                                {isMultipleBadgeRouting ? `${signature.routingType}` : signature.routingType === WELDINT_OR_FINAL ? `${determineLayerTypeOneSignature(signature)} Layer` :`Layer ${subRoute}`}
                                            </Typography>
                                            <Typography
                                                variant={"caption"}
                                                color={'textSecondary'}
                                               
                                            >
                                                {signature.signType === 'Z' ? 'Partial' : ''} Signed <b>{D604DateFormat(dateTime)}</b> by <b><UserFullNameAndBadge badge={badge}/></b>
                                            </Typography>


                                        </div>
                                    </SignatureControlContainer>
                                    
                                </SignatureContainer>
                            );

                        })}
                    </DrawerSection>}
                </div>
                <Button
                    disabled={isSubmitDisabled}
                    onClick={handleSubmitClick}
                    sx={{
                        justifySelf: "flex-end",
                        margin: ".5rem .25rem 1.5rem 1.5rem"
                    }}
                    variant={"contained"}
                >
                    Submit {isEditorialLoading ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ''}
                </Button>
            </DrawerBody>
        </Drawer>
    );
}