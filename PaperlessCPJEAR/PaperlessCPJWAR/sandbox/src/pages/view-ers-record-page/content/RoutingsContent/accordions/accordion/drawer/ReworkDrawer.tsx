import {
    AlertProps,
    alpha,
    AppBar,
    Button,
    Checkbox, CircularProgress,
    Divider,
    Drawer,
    FormControlLabel,
    FormGroup,
    IconButton,
    MenuItem,
    Paper, Skeleton,
    styled,
    TextField,
    Theme,
    Toolbar,
    Tooltip,
    Typography, useMediaQuery,
    useTheme
} from "@mui/material";
import {DispatchType, RootState} from "../../../../../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import React, {useContext, useEffect, useMemo, useState} from "react";
import {
    AdminUpdateReworkRequestParams,
    DesktopSignature,
    ErsDetailsState, ErsInfo,
    ErsInfoState,
    GetNextStateWithConditionCheckParams,
    GetNextStateWithConditionCheckState, LeadInstallRequirements,
    ReworkSignaturesState,
    Routing, RoutingSignature,
    SignatureWithOQESAndFiller,
    SignatureWithOQESFillersAndProcessType,
    SignWithOQESRequestParams,
    UserState
} from "../../../../../../../model";
import {
    selectCPJSignatures,
    selectErsDetails,
    selectErsInfo, selectErsLeadInstallRequirements,
    selectGetNextStateWithConditionCheckRequest,
    selectIncomingDrawer,
    selectIncomingSelectedRouting,
    selectMyInfo,
    selectProcessData, selectRequiredValidations,
    selectReworkDrawerOpenState,
    selectReworkRoutings,
    selectReworkSignatures,
    selectSelectedRouting,
    selectStopLightStatus
} from "../../../../../../../redux/selectors";
import axios from "axios";
import {Options} from "../../../../../../../redux/common";
import {
    closeReworkDrawer,
    deprogress,
    gatherAllProcessData,
    getAllCPJSignatures, getAttachments, getCurrentLayer,
    getERSDetails,
    getERSInfo,
    getNextStateWithConditionCheck,
    getReworkSignatures, getStopLightStatus, getValidateMultipleSigns,
    openAlertSnackbar,
    openEditorialDrawer,
    postAdminUpdateRework,
    postCpjRouting, postCpjSignOff, postLeadSignOff, postPolySignOff,
    setAlertDialogProps,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen
} from "../../../../../../../redux/actions";
import CloseIcon from "@mui/icons-material/Close";
import PushPinOutlinedIcon from "@mui/icons-material/PushPinOutlined";
import {
    AdminActions, AUR_NON_WELD, AUR_QA_NQC_REVIEW_FLEX_HOSE, BURN_JS_RTI_B4, CAULK_JS_RTI_C4,
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    DEFICIENCY_DROP_DOWN_VALUES,
    DISCARD_CHANGES_MESSAGE,
    DISCARD_CHANGES_TITLE,
    Drawers, FINAL_CPJ_ROUTING, INITIAL_CPJ_ROUTING, NON_WELD, P1_FILE_RT_FILM_PACKS, PIP_TRADE_RTI_P1,
    PROCESS_DROP_DOWN_VALUES,
    PROCESS_TYPES,
    QA_NQC_REVIEW_FLEX_HOSE
} from "../../../../../../../constants/Strings";
import {REASON_INPUT_MAX_LENGTH} from "../../../../../../../constants/Numbers";
import {AlertDialogProps} from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {CpjRouting, DeprogressParameters, PostCpjRoutingParameters} from "../../../../../../../model/ers/Ers";
import {GatherAllDataState, GetStopLightStatusState} from "../../../../../../../model/internal/Miscellaneous";
import {oneAURecord} from "../../../../../../../utils/adminCERUtils";
import {ThemeProviderContext} from "@d604/origin-ui";
import {AccordionRouting} from "../../../../../../../model/general/AccordionRouting";
import {getDrawerVariant} from "../../../../../../../utils/drawers";
import {RoutingsLabel} from "../../../../../toolbar/drawer/Label/RoutingsLabel";
import {DRAWER_WIDTH} from "@d604/origin-ui/dist/utils/constants";
import {
    convertRoutingNameToDesktop,
    getIsJointButtWeld,
    getUpdatedSequence,
    isGoodSign
} from "../../../../../signatures/utils";
import {
    allLEADTypes,
    anyValidSignsCurrentRouting,
    getNextRoutingFromPrev,
    getPreviousSeq,
    isLayeredRouting
} from "../../../../../../../utils/ers";
import {UserFullNameAndBadge} from "../../../../../../../components/user/UserFullNameAndBadge";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";
import {PostSignOffParameters} from "../../../../../../../model/ers/ErsSignoff";
import CPJFinalSignoff from "../../../../../signatures/signoff/P2/CPJFinalSignOff";
import { isFlexHose } from "../../../../../../../utils/processTypeChecks";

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

const SignatureContainer = styled(Paper)(({theme}) => ({
    backgroundColor: theme.palette.mode === "light" ? theme.palette.grey[200] : theme.palette.grey[900],
    padding: "1rem",
    marginTop: ".5rem"
}));

const InputsContainer = styled("div")(() => ({
    display: "flex",
    flexDirection: "column",
    gap: ".5rem",
    marginTop: "1rem"
}));

export function ReworkDrawer() {


    const {isFormDirty, setIsFormDirty, setRightDrawerPinned, rightDrawerPinned, isMobile} = useContext(ThemeProviderContext);
    const theme = useTheme();
    const lgDown = useMediaQuery(theme.breakpoints.between("xs", 'lg'))
    const open = useSelector((state: RootState) => selectReworkDrawerOpenState(state));
    const selectedRouting = useSelector((state: RootState) => selectSelectedRouting(state));
    const incomingDrawer = useSelector((state: RootState) => selectIncomingDrawer(state));
    const incomingSelectedRouting = useSelector((state: RootState) => selectIncomingSelectedRouting(state));
    const routings = useSelector((state: RootState) => selectReworkRoutings(state));
    const dispatch: DispatchType = useDispatch();
    const {xrefId, xrefSeq, processType, routingType} = selectedRouting;

    const mode = theme.palette.mode;
    const greyColor = mode === "light" ? 200 : 900;
    const [reworkReason, setReworkReason] = useState<string>("");
    const [process, setProcess] = useState<string>("");
    const [deficiency, setDeficiency] = useState<string>("");
    const [signaturesToPrev, setSignaturesToPrev] = useState<SignatureWithOQESAndFiller[]>([]);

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
        (state: RootState) => selectErsInfo(state, xrefId, xrefSeq)
    );
    const ersInfo = ersInfoRequest?.data as ErsInfo;
    const ersDetailsRequest = useSelector<RootState, ErsDetailsState | undefined>(
        (state: RootState) => selectErsDetails(state, xrefId)
    );
    const ersDetails = ersDetailsRequest?.data;
    const gatherAllDataRequest = useSelector<RootState, GatherAllDataState | undefined>(
        (state: RootState) => selectProcessData(state, xrefId, xrefSeq, processType)
    );
    const getNexStateRequest = useSelector<RootState, GetNextStateWithConditionCheckState | undefined>(
        (state: RootState) => selectGetNextStateWithConditionCheckRequest(state, ersInfo?.jointType ?? "", ersInfo?.leadTrade ?? "")
    );

    const [nextRoutingDisplay, setNextRoutingDisplay] = useState("")

    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xrefId));

    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
    const seqSignatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails?.sequence);

    const leadInstallRequirementsResponse = useSelector((state: RootState) => selectErsLeadInstallRequirements(state, xrefId, ersDetails?.sequence));
    const leadInstallRequirements = leadInstallRequirementsResponse?.data as LeadInstallRequirements;

    const nextState = getNexStateRequest?.data;
    const overallData = gatherAllDataRequest?.data?.overallData;
    const allRoutingSignatures = gatherAllDataRequest?.data?.signatures
    const stopLightStatus = stopLightStatusRequest?.data;
    const userInfo = userInfoRequest.data;
    const reworkSignatures = reworkSignaturesRequest?.data;
    const cancelTokenSource = axios.CancelToken.source();
    const isStructural = processType === PROCESS_TYPES.OTHER;
    const previousSeq = getPreviousSeq(ersDetails?.sequence || "");
    const previousSeqErsDetailsRequest = useSelector<RootState, ErsDetailsState | undefined>(
        (state: RootState) => selectErsDetails(state, xrefId, previousSeq)
    );
    const previousSeqErsDetails = previousSeqErsDetailsRequest?.data;
    const signaturesThatCanBePreved = useMemo(() => {
        if (!reworkSignatures) {
            return [];
        }
        return reworkSignatures.filter((reworkSignature: SignatureWithOQESAndFiller) => {
            return ((reworkSignature.signature.xrefSeq === previousSeq && reworkSignature.signature.signType !== "Z") || //PMO-1184 Drop 3 Partials were getting pulled up from previous sequence to be preved, needed to filter them out
                    (reworkSignature.signature.signType === "K" && reworkSignature.signature.adminSignType === "Rework" && reworkSignature.signature.xrefSeq === xrefSeq));
        });
    }, [reworkSignatures]);
    const canPrevAtAll = useMemo(() => {
        if ((selectedRouting.status === "S" || selectedRouting.status === "P") || anyValidSignsCurrentRouting(allRoutingSignatures || [], selectedRouting)) {
            return false;
        }
        if (isStructural) {
            if (previousSeqErsDetails?.routings) {
                const prevable = previousSeqErsDetails.routings.filter((routing: Routing) => {
                    let canRoutingBePrevd = false;
                    routing.signatures?.forEach((signature: DesktopSignature) => {
                        if (signature.sigStatus === "P" || signature.sigStatus === "S") {
                            canRoutingBePrevd = true;
                        }
                    });
                    return canRoutingBePrevd;
                });
                return prevable.length > 0;
            }
            return false;
        }
        return true;
    }, [isStructural, isFlexHose, previousSeqErsDetails, selectedRouting, allRoutingSignatures]);
    const routingName = formatRoutingName(routingType);
    const desktopRoutings = previousSeqErsDetails?.routings || [];
    const [selectedPrevRoutings, setSelectedPrevRoutings] = useState<Routing[]>([]);
    const [isReworkLoading, setIsReworkLoading] = useState<boolean>(false)
    const reworkSignaturesLoading = !reworkSignaturesRequest || reworkSignaturesRequest?.isFetching

    const isPrevDrawer = canPrevAtAll && (signaturesThatCanBePreved.length > 0 || (isStructural && desktopRoutings?.length > 0))

    //PMO-1184 Drop 3 updated all non structural process types to prev signatures instead of rework prev.
    const getReworkTitle = () =>{
        if((canPrevAtAll && !isFlexHose(processType))){
            if(isStructural){
                return 'Rework PREV'
            }
            else{
                return 'PREV Signatures'
            }
        }
        else{
            return 'Rework KICK'
        }
    }


    const confirmationDialogMessage: JSX.Element = (
        <Typography variant={"body2"}>
            This will Kick the Current Signatures for all Current Routing(s) up to and including
            the <b>{routingName}</b>
            &nbsp;Routing and reopen it for rework. This action can't be undone.
        </Typography>
    );
    const confirmationDialogMessagePrev: JSX.Element = (
        <div>
            <Typography variant="body2" display="block">{`This will open the ${nextRoutingDisplay} Routing and PREV the following signatures.`}</Typography>
            {getPrevRoutingsForSubmit()}
        </div>
    );
  
    const options: Options = {
        cancelTokenSource: cancelTokenSource
    };

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    useEffect(() => {
        if (ersDetails?.sequence && ersDetails?.sequence !== "01") {
            dispatch(getERSDetails(options, xrefId, previousSeq)).catch(Error)
        }
    }, [ersDetails, previousSeq]);

    useEffect(() => {
        if (open && xrefId && xrefSeq && processType) {
            dispatch(getReworkSignatures({cancelTokenSource: cancelTokenSource, forceRefresh: true}, xrefId, xrefSeq, processType)).catch(Error);
        }
    }, [open, xrefId, xrefSeq, processType]);

    useEffect(() => {
        if (open && incomingDrawer !== Drawers.NONE) {
            handleCloseDrawer();
        }
    }, [open, incomingDrawer, dispatch]);

    useEffect(() => {
        setIsFormDirty(!!process.length || !!deficiency.length || !!reworkReason.length ||
            !!signaturesToPrev.length)
    }, [process.length, deficiency.length, reworkReason.length, signaturesToPrev.length])

    useEffect(() => {
        if (ersInfo && signaturesToPrev.length > 0) {
            const {jointType, leadTrade} = ersInfo;
            const isPolyXref = processType === PROCESS_TYPES.POLY;

            const options: Options = {
                cancelTokenSource: null,
                forceRefresh: true
            };
            const signatures: SignatureWithOQESFillersAndProcessType[] = signaturesToPrev.map((signatureToPrev: SignatureWithOQESAndFiller) => {
                return {
                    signature: signatureToPrev.signature,
                    oqesCollection: signatureToPrev.oqesCollection,
                    processType: processType
                }
            });

            const exclusionInspection = !!leadInstallRequirements?.leadInstallReq?.exclusionInspPanelSide // true or false

            const lastPrev = signatures[signatures.length - 1]

            let specialCondition: undefined | string = getNextRoutingFromPrev(seqSignatures, allSignatures, lastPrev, ersInfo, userInfo, processType)

            const postBody: GetNextStateWithConditionCheckParams = {
                listOfSignatures: signatures,
                stopLightStatus: isPolyXref ? stopLightStatus ?? "" : "",
                jointType: jointType,
                leadTrade: leadTrade,
                exclusionInspection: exclusionInspection,
                action: AdminActions.REWORK,
                specialCondition: specialCondition
            };
            dispatch(getNextStateWithConditionCheck(options, postBody, lastPrev?.signature?.id)).then((data) =>
                {
                    setNextRoutingDisplay(data)
                }
            ).catch(Error);
        }
    }, [stopLightStatus, ersInfo, reworkSignatures, processType, signaturesToPrev]);

    function getPrevRoutingsForSubmit() {
        const prevRoutings: any[] = [];


        signaturesToPrev.forEach((prevRouting: any) => {
            const record = prevRouting?.signature;
            prevRoutings.push(<Typography key={prevRouting.routingType} variant="body2" display="block"
                                          marginTop="1rem">• {record.routingType} ({record.signType}) signed
                by <UserFullNameAndBadge badge={record.badge} /> on {D604DateFormat(record.dateTime)}</Typography>)
        });

        return prevRoutings
    }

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
                onSecondaryAction: handleCloseDiscardDialog,
                variant: "warning"
            };
            dispatch(setAlertDialogProps(alertDialogProps));
        } else {
            handleClose();
        }
    }

    function handleClose() {
        dispatch(closeReworkDrawer());
        setProcess("");
        setDeficiency("");
        setReworkReason("");
        setNextRoutingDisplay("")
        setSignaturesToPrev([]);
        if (rightDrawerPinned?.isPinned) {
            setRightDrawerPinned(undefined);
        }
        if (incomingDrawer !== Drawers.NONE) {
            switch (incomingDrawer) {
                case Drawers.EDITORIAL:
                    dispatch(openEditorialDrawer(incomingSelectedRouting));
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
        const currentValue = rightDrawerPinned?.isPinned;
        setRightDrawerPinned({ isPinned: !currentValue });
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
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
        dispatch(setIncomingDrawer(Drawers.NONE));
    }

    function handleCloseDiscardDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
        handleClose();
    }

    function handleSubmitClick() {



        const alertDialogProps: AlertDialogProps = {
            open: true,
            onClose: handleCancelClick,
            title: isPrevDrawer ? isStructural ? "Submit Rework Prev?" : "Submit Prev?" : "Submit Rework?", //PMO-1184 Drop 3 updated all non structural process types to prev signatures instead of rework prev. Had to differentiate the wording here
            message: isPrevDrawer ? confirmationDialogMessagePrev : confirmationDialogMessage,
            variant: "warning",
            action: "Cancel",
            secondaryAction: "Submit",
            onAction: handleCancelClick,
            onSecondaryAction: handleAlertDialogSubmitClick
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleDesktopCheckBox(e: React.ChangeEvent<HTMLInputElement>, routing: Routing) {

        const selectedOperation = routing.operation;

        if (e.currentTarget.checked) { //Routing signature has been checked.  push new prev CPJ record

            if (!selectedPrevRoutings.find(routing => routing.operation === selectedOperation)) {
                setSelectedPrevRoutings([...selectedPrevRoutings, routing])
            }
        } else { //Routing is unchecked so need to filter it out of prevs list.
            setSelectedPrevRoutings(selectedPrevRoutings.filter(routing => routing.operation !== selectedOperation))
        }

        // //Create map of Admin Cut Records
        // // const formattedPrevsList = prevRoutingsDesktop.current.map((routing: any) => { return JSON.parse(`{operation: "${routing.operation}", status: "PREV"}`) })
        // const formattedPrevsList = prevRoutingsDesktop.current.map((routing: any) => {
        //     return JSON.parse(`{"operation": "${routing.operation}", "status": "PREV"}`)
        // });


        // const formattedPrevsList = prevRoutingsDesktop.current.map((routing: any) => {
        //   return JSON.parse(`{"operation": "${routing.operation}", "status": "PREV" }`)
        // }


        //setCutChit({...cutChit, routing: formattedPrevsList})
    }

    const getDesktopPrevRoutings = () => {
        const filteredRoutings = desktopRoutings?.filter((r: Routing) => {
            const currentSeqRouting = ersDetails?.routings?.find((r2) => r2.operation === r.operation);
            return r.status === "S" &&
                   r.signatures?.length > 0 &&
                   currentSeqRouting?.status !== "S" &&
                   currentSeqRouting?.status !== "P";
        }) ?? [];

        // console.log("we made it")
        // console.log(filteredRoutings)

        return filteredRoutings.map((routing: Routing, index: number) => {
                const isSelected = selectedPrevRoutings.findIndex((desktopRouting: any) => {
                    return desktopRouting.operation === routing.operation;
                }) !== -1;
                const isEnabled = isSelected ? index === selectedPrevRoutings.length - 1 : index === selectedPrevRoutings.length;
                return (
                    <Paper
                        key={`${routing.operation}-${index}`}
                        elevation={0}
                        style={{
                            marginTop: ".5rem",
                            padding: "1rem",
                            backgroundColor: theme.palette.grey[greyColor]
                        }}
                    >
                        <FormControlLabel
                            control={
                                <Checkbox
                                    disabled={!isEnabled}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleDesktopCheckBox(e, routing)}
                                />
                            }
                            label={<RoutingsLabel routing={routing} processType={processType}/>}
                        />
                    </Paper>
                )
            }
        );
    };

    //console.log("SELECTOR STATE", useSelector((state) => state))

    async function handleCpjSubmit() {
        if (reworkSignatures && userInfo && ersInfo && overallData && overallData.length > 0) {
            // const options: Options = {
            //     cancelTokenSource: cancelTokenSource
            // };
            const options: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            const {badge, userid, departmentnumber} = userInfo;
            const [processCode, processDescription] = process.split(" - ");
            const [deficiencyCode, deficiencyDescription] = deficiency.split(" - ");
            const routingTypeIndex = reworkSignatures.findIndex((reworkSignature: SignatureWithOQESAndFiller) => {
                return reworkSignature.signature.routingType.toUpperCase() === routingType;
            });
            const signaturesToKick: SignWithOQESRequestParams[] = reworkSignatures.filter((reworkSignature: SignatureWithOQESAndFiller, index: number) => {
                return routingTypeIndex <= index &&
                    reworkSignature.signature.xrefSeq === xrefSeq && reworkSignature.signature.signType !== 'Z' && //We were creating kick signs that were prevable from partials, needed to filter them out
                    reworkSignature.signature.signType !== "K" &&
                    !reworkSignature.signature.kicked;
            }).map((reworkSignature: SignatureWithOQESAndFiller) => {
                return oneAURecord(reworkSignature, userInfo, "K", ersInfo, processType, stopLightStatus);
            });
            const formattedSignaturesToPrev: SignWithOQESRequestParams[] = signaturesToPrev.map((signatureToPrev: SignatureWithOQESAndFiller) => {
                return oneAURecord(signatureToPrev, userInfo, "P", ersInfo, processType, stopLightStatus);
            });
            const postBody: AdminUpdateReworkRequestParams = {
                signaturesWithOqesAndFillers: signaturesToPrev.length > 0 ? formattedSignaturesToPrev : signaturesToKick,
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
                openRecordForPrevs: signaturesToPrev.length > 0 ? nextRoutingDisplay ?? "" : routingType,
                lastModified: overallData[0].lastModified ?? "",
                lastPrev: getLastPrev(),
            };


            dispatch(postAdminUpdateRework(options, postBody)).then(async(data: any) => {
                const routing = signaturesToPrev.length > 0? nextRoutingDisplay : routingType;
                const alertProps: AlertProps = {
                    severity: "success"
                };
                const successDialogMessage = `Rework submitted! ${routing} is now the current routing.`;

                await determineIfFinalSignoffNeeded()

                if (nextRoutingDisplay === P1_FILE_RT_FILM_PACKS) {
                    await dispatch(
                        postCpjRouting(
                            { forceRefresh: true, cancelTokenSource: null },
                            {
                                xref: xrefId,
                                seq: ersDetails?.sequence || "",
                                cpj_status: 'SOLD',
                                next_job: 'RTFILE',
                            },
                            processType
                        )
                    );
                } else if (nextRoutingDisplay === FINAL_CPJ_ROUTING){
                    await dispatch(
                        postCpjRouting(
                            { forceRefresh: true, cancelTokenSource: null },
                            {
                                xref: xrefId,
                                seq: ersDetails?.sequence || "",
                                cpj_status: 'SOLD',
                                next_job: 'COMPLM',
                            },
                            processType
                        )
                    );
                }
                else{
                    const postBody2: PostCpjRoutingParameters = {
                        xref: xrefId,
                        seq: xrefSeq,
                        cpj_status: signaturesToPrev.length > 0 ? convertRoutingNameToDesktop(nextRoutingDisplay, processType) ?? "" : convertRoutingNameToDesktop(routingType, processType),
                        next_job: signaturesToPrev.length > 0 ? convertRoutingNameToDesktop(nextRoutingDisplay, processType) ?? "" : convertRoutingNameToDesktop(routingType,processType),
                    };
                    try{
                        await dispatch(postCpjRouting(options, postBody2, processType));
                    }
                    catch{}
                }

                dispatch(openAlertSnackbar(successDialogMessage, alertProps));

                dispatch(gatherAllProcessData(options, xrefId, xrefSeq, processType)).catch(Error);
                dispatch(getERSDetails(options, xrefId)).catch(Error);
                dispatch(getERSInfo(options, xrefId, xrefSeq)).catch(Error);
                dispatch(getAllCPJSignatures(options, xrefId)).catch(Error);
                dispatch(getAttachments(options, xrefId, processType)).catch(Error);
                dispatch(getReworkSignatures(options, xrefId, xrefSeq, processType)).catch(Error);
                if(processType === PROCESS_TYPES.POLY){
                    dispatch(getStopLightStatus({ forceRefresh: true, cancelTokenSource: null }, xrefId, xrefSeq)).catch(Error);
                }

                if(data === PIP_TRADE_RTI_P1 || data === CAULK_JS_RTI_C4 || data === BURN_JS_RTI_B4){
                    dispatch(getValidateMultipleSigns({ cancelTokenSource: null, forceRefresh: true }, xrefId, xrefSeq, processType, data, userInfo?.badge || ""))
                }

                if (isLayeredRouting(data)) {
                    dispatch(getCurrentLayer({ cancelTokenSource: null, forceRefresh: true }, xrefId,xrefSeq, processType, data));
                }
                setIsReworkLoading(false)
                setProcess("");
                setDeficiency("");
                setReworkReason("");
                setSignaturesToPrev([]);
                dispatch(closeReworkDrawer());
            }).catch((error: any) => {
                setIsReworkLoading(false)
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
            })
        }
    }

    async function determineIfFinalSignoffNeeded(){
        if (nextRoutingDisplay === FINAL_CPJ_ROUTING || nextRoutingDisplay === P1_FILE_RT_FILM_PACKS) {
            if (processType === PROCESS_TYPES.P2 || processType === PROCESS_TYPES.P1) {
                await executeCPJFinalSignOff()
            }
            if(processType === PROCESS_TYPES.POLY || allLEADTypes(processType)){
                await executePolyLeadFinalSignOff()
            }
        }
    }

    async function executePolyLeadFinalSignOff() {

        const payload: PostSignOffParameters = {
            comment: processType === PROCESS_TYPES.POLY ? 'Mobile POLY Final Signoff' : 'Mobile LEAD Final Signoff',
            signoffOption: "Sign"
        }
        const options = {cancelTokenSource:null , forceRefresh: true}

        if(processType === PROCESS_TYPES.POLY){
            try{
                await dispatch(postPolySignOff(options, xrefId, payload))
                return Promise.resolve();
            }
            catch(error){
                return Promise.reject();
            }
        }
        else{
            try{
                await dispatch(postLeadSignOff(options, xrefId, payload))
                return Promise.resolve();
            }
            catch(error){
                return Promise.reject();
            }
        }
    }

    async function executeCPJFinalSignOff() {
        const cpjFinalSignoff = new CPJFinalSignoff(
            xrefId,
            ersDetails?.sequence || "",
            'Sign',
            processType === PROCESS_TYPES.P1 ? 'Mobile P1 Records Review Signoff' : 'Mobile P2 Final NDT Signoff',
            getIsJointButtWeld(ersInfo),
            nextRoutingDisplay,
            processType
        );

        try {
            const signatures = (await dispatch(getAllCPJSignatures({ forceRefresh: true, cancelTokenSource: null }, xrefId, ersDetails?.sequence))) as SignatureWithOQESAndFiller[];
            if (signatures) {
                const payload = cpjFinalSignoff.getCpjPayload(signatures);

                await dispatch(postCpjSignOff({ forceRefresh: true, cancelTokenSource: null }, xrefId, payload));
            }
            return Promise.resolve();
        } catch (error) {
            return Promise.reject();
        }
    }

    //PMO-798 - Flexhose
    function handleHybridSubmit() {
        if (routings) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const optionsB: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            const [processCode] = process.split(" - ");
            const [deficiencyCode] = deficiency.split(" - ");
            const routingTypeIndex = routings.findIndex((routing: AccordionRouting) => {
                return routing.routingType === routingType;
            });

            const routingsForPrev: CpjRouting[] = selectedPrevRoutings.map(routing => ({
                operation: routing.operation,
                status: "PREV"
            }));
            const cpjRoutings: CpjRouting[] = routings.filter((routing: AccordionRouting, index: number) => {
                return routingTypeIndex <= index && (routing.status === "S" || routing.status === "P");
            }).map((routing: AccordionRouting) => {

                //TODO: possible bug here on DXC side.  deprogress service only accepts NON WELD vs NONWELD even though first routing initially does not have a space.
                //      Therefore we need to convert NONWELD to NON WELD  before admin update rework can be successfully triggered
                let dxcOperation = routing.routingType

                if(routing.routingType === NON_WELD){
                    dxcOperation = AUR_NON_WELD
                }
                else if(routing.routingType === QA_NQC_REVIEW_FLEX_HOSE){
                    dxcOperation = AUR_QA_NQC_REVIEW_FLEX_HOSE 
                }

                return {
                    operation: dxcOperation,
                    status: "KICK",
                    reason_for_kick: "ARRK: " + reworkReason
                }
            });
            const postBody: DeprogressParameters = {
                xref: xrefId,
                seq: xrefSeq,
                event_code: "AU",
                cause_code: processCode,
                reason_code: deficiencyCode,
                reason_and_cause: "",
                change_reason: reworkReason,
                routing: routingsForPrev.length > 0 ? routingsForPrev : cpjRoutings
            };
            dispatch(deprogress(options, postBody)).then((response: any) => {
                const endOfPrevs = routingsForPrev.length - 1;
                const lastPrevRouting = routingsForPrev.length > 0? routingsForPrev[endOfPrevs].operation :
                                                                    "";
                const lastPrevIndex = desktopRoutings.findIndex((dr) => dr.operation === lastPrevRouting);
                const routing = routingsForPrev.length > 0 && lastPrevIndex > -1?
                                                            desktopRoutings[lastPrevIndex + 1].operation :
                                                            routingType;

                handleCpjSubmit()

            }).catch((error: any) => {
                setIsReworkLoading(false)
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
    }

    function handleStructuralSubmit() {
        if (routings) {
            const options: Options = {
                cancelTokenSource: cancelTokenSource
            };
            const optionsB: Options = {
                cancelTokenSource: cancelTokenSource,
                forceRefresh: true
            };
            const [processCode] = process.split(" - ");
            const [deficiencyCode] = deficiency.split(" - ");
            const routingTypeIndex = routings.findIndex((routing: AccordionRouting) => {
                return routing.routingType === routingType;
            });

            const routingsForPrev: CpjRouting[] = selectedPrevRoutings.map(routing => ({
                operation: routing.operation,
                status: "PREV"
            }));
            const cpjRoutings: CpjRouting[] = routings.filter((routing: AccordionRouting, index: number) => {
                return routingTypeIndex <= index && (routing.status === "S" || routing.status === "P");
            }).map((routing: AccordionRouting) => {
                return {
                    operation: routing.routingType,
                    status: "KICK",
                    reason_for_kick: "ARRK: " + reworkReason
                }
            });
            const postBody: DeprogressParameters = {
                xref: xrefId,
                seq: xrefSeq,
                event_code: "AU",
                cause_code: processCode,
                reason_code: deficiencyCode,
                reason_and_cause: "",
                change_reason: reworkReason,
                routing: routingsForPrev.length > 0 ? routingsForPrev : cpjRoutings
            };
            dispatch(deprogress(options, postBody)).then((response: any) => {
                const endOfPrevs = routingsForPrev.length - 1;
                const lastPrevRouting = routingsForPrev.length > 0? routingsForPrev[endOfPrevs].operation :
                                                                    "";
                const lastPrevIndex = desktopRoutings.findIndex((dr) => dr.operation === lastPrevRouting);
                const routing = routingsForPrev.length > 0 && lastPrevIndex > -1?
                                                            desktopRoutings[lastPrevIndex + 1].operation :
                                                            routingType;
                const alertProps: AlertProps = {
                    severity: "success"
                };
                const successDialogMessage = `Rework submitted! ${routing} is now the current routing.`;
                dispatch(openAlertSnackbar(successDialogMessage, alertProps));
                dispatch(getERSDetails(optionsB, xrefId));
                dispatch(getERSInfo(optionsB, xrefId, xrefSeq));

                setIsReworkLoading(false)
                setProcess("");
                setDeficiency("");
                setReworkReason("");
                setSignaturesToPrev([]);
                dispatch(closeReworkDrawer());


            }).catch((error: any) => {
                setIsReworkLoading(false)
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
    }

    function handleAlertDialogSubmitClick() {
        setIsReworkLoading(true)
        if (isFlexHose(processType)) {  //PMO-798 - Flexhose
            handleHybridSubmit()
        } else if (isStructural) {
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

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: DRAWER_WIDTH,
                }
            }}
            hideBackdrop
            open={open}
            onClose={handleCloseDrawer}
            variant={getDrawerVariant(open, !!rightDrawerPinned?.isPinned, isMobile)}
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
                        {getReworkTitle()}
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
                {!canPrevAtAll &&
                <div style={{margin: '0 1.5rem 0 1.5rem'}}>
                    <Typography
                        variant={"subtitle2"}
                        sx={{color: theme.palette.primary.light}}
                        marginBottom={".25rem"}
                    >
                        Reopening
                    </Typography>
                    <Typography
                        sx={{
                            color: theme.palette.mode === "light" ? theme.palette.primary.darker : theme.palette.primary.lighter,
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

                </div>
            }
                <Typography style={{margin: '0 1.5rem .5rem 1.5rem'}} variant={"caption"} color={"textSecondary"}>
                    <em>* Indicates required fields</em>
                </Typography>
            </AppBar>

            {canPrevAtAll && reworkSignaturesLoading ?
                <div style={{  overflowY: 'auto',
                    padding: '.5rem .25rem 1.5rem 1.5rem',
                    scrollbarGutter: 'stable',
                    height:'100%'}}>
                <Skeleton style={{height:'100%', width:"100%", WebkitTransform:'scale(1,1)'}}/>
                {/*had to add WebkitTransform:'scale(1,1) in order for the skeleton to take the full height of the drawer, by default skeleton scales down*/}

                </div>
            :
            <DrawerBody>
                <div>
                    {(!isPrevDrawer || (isPrevDrawer && isStructural)) &&     //PMO-1184 Drop 3 these 3 textfields will only show up now on kick drawers (which can only appear for flexhose or structural) or structural prev drawers (flex hose doesnt support prev drawers. All other process types will hide these 3 fields
                    <div>
                    <DrawerSection>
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
                    </div>
                    }
                    {isPrevDrawer &&
                    <>
                        <Divider sx={{margin: ".5rem 0 0 0"}}/>
                        <DrawerSection>
                            <Typography variant={"subtitle1"}>
                                Which of the following Signatures need to be PREV'ed?
                            </Typography>
                            <Typography
                                variant={"caption"}
                                color={theme.palette.text.disabled}
                            >
                                Signatures must be PREV'ed in sequence.
                            </Typography>
                            <FormGroup sx={{marginTop: "1rem"}}>
                                {(isStructural) ?
                                    <>
                                        {getDesktopPrevRoutings()}
                                    </>
                                    :
                                    <>
                                        {signaturesThatCanBePreved?.map((signature: SignatureWithOQESAndFiller, index: number) => {
                                            const {id} = signature.signature;
                                            const isChecked = signaturesToPrev.findIndex((signatureToPrev: SignatureWithOQESAndFiller) => {
                                                return signatureToPrev.signature.id === id;
                                            }) !== -1;
                                            const isEnabled = isChecked ?
                                                index === signaturesToPrev.length - 1 :
                                                index === signaturesToPrev.length;
                                            return (
                                                <SignatureContainer key={id}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                disabled={!isEnabled}
                                                                checked={isChecked}
                                                                onChange={() => handleCheckSignatureToPrev(signature)}
                                                            />
                                                        }
                                                        label={<RoutingsLabel routing={signature}
                                                                              processType={processType}/>}
                                                    />
                                                </SignatureContainer>
                                            );
                                        })}
                                    </>
                                }
                            </FormGroup>
                        </DrawerSection>
                    </>
                    }
                </div>
                <Button
                    disabled={ //PMO-1184 Drop 3 process, deficiency, and rework reason will only show up now for structural and flexhose
                        ((isStructural || isFlexHose(processType)) && process.length === 0) ||
                        ((isStructural || isFlexHose(processType)) && deficiency.length) === 0 ||
                        ((isStructural || isFlexHose(processType)) && reworkReason.length) === 0 ||
                        (!isStructural && signaturesToPrev.length === 0 && canPrevAtAll) ||
                        (isStructural && selectedPrevRoutings.length === 0 && canPrevAtAll) ||
                        (!isStructural && reworkSignatures?.length === 0) || isReworkLoading
                    }
                    onClick={handleSubmitClick}
                    sx={{
                        justifySelf: "flex-end",
                        margin: ".5rem .25rem 1.5rem 1.5rem"
                    }}
                    variant={"contained"}
                >
                    Submit {isReworkLoading ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ''}
                </Button>
            </DrawerBody>
            }
        </Drawer>
    )
}