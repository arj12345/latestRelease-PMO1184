import { AlertDialog, ThemeProviderContext } from "@d604/origin-ui";
import { Close, PushPinOutlined } from "@mui/icons-material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
    alpha,
    AppBar,
    CircularProgress, Divider,
    Grid,
    IconButton,
    Paper,
    styled,
    TextField,
    Theme,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Drawer from '@mui/material/Drawer';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import MenuItem from '@mui/material/MenuItem';
import axios from "axios";
import * as React from 'react';
import { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
    AdminActions, BURN_JS_RTI_B4, CAULK_JS_RTI_C4,
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    DISCARD_CHANGES_MESSAGE,
    DISCARD_CHANGES_TITLE,
    Drawers, FINAL_CPJ_ROUTING,
    INITIAL_CPJ_ROUTING, NON_WELD, NQCE, P1_FILE_RT_FILM_PACKS, P1_RECORDS_REVIEW, PIP_TRADE_RTI_P1,
    PROCESS_TYPES
} from "../../../../constants/Strings";
import {
    CutChitSignaturesState,
    ErsInfo,
    GetNextStateWithConditionCheckParams,
    GetNextStateWithConditionCheckState, LeadInstallRequirements,
    Routing,
    SignatureWithOQESAndFiller,
    SignatureWithOQESFillersAndProcessType
} from "../../../../model";
import { PostCpjRoutingParameters, PrintCpjCardParameters, PutCpjRoutingParameters } from "../../../../model/ers/Ers";
import { CutChitRequestParams, GetStopLightStatusState, Override } from "../../../../model/internal/Miscellaneous";
import {
    deprogress,
    getAllCPJSignatures,
    getAttachments, getCPJRoutings, getCurrentLayer,
    getCutChitSignatures,
    getERSDetails,
    getERSInfo,
    getERSOverallData, getERSShieldingLeadReq, getERSShieldingPolyReq,
    getNextStateWithConditionCheck, getOverrides, getReworkSignatures, getStopLightStatus, getValidateMultipleSigns,
    openEditorialDrawer,
    openReworkDrawer,
    postCPJCutChit,
    postCpjRouting,
    postCpjSignOff, postLeadSignOff, postPolySignOff,
    printCpjCard,
    putCpjRouting, setAlertDialogProps,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen
} from "../../../../redux/actions";
import { Options } from "../../../../redux/common";
import {
    selectCPJSignatures,
    selectCutChitDrawerOpenState,
    selectCutChitSignatures,
    selectErsInfo, selectErsLeadInstallRequirements,
    selectGetNextStateWithConditionCheckRequest,
    selectIncomingDrawer,
    selectIncomingReworkRoutings,
    selectIncomingSelectedRouting,
    selectMyInfo,
    selectOverrides,
    selectProcessData, selectStopLightStatus
} from "../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../redux/store";
import { ThisMayTakeFewMinutes } from "../../../../utils/ThisMayTakeFewMinutes";
import { oneAURecord } from "../../../../utils/adminCERUtils";
import getProcessType, {
    allLEADTypes,
    getCurrentRouting,
    getNextRoutingFromPrev,
    isLayeredRouting
} from "../../../../utils/ers";
import { DrawerProps } from "./DrawerProps";
import { RoutingsLabel } from "./Label/RoutingsLabel";
import { getDrawerVariant } from "../../../../utils/drawers";
import { D604DateFormat } from "../../../../utils/DateFormatter";
import { UserFullNameAndBadge } from "../../../../components/user/UserFullNameAndBadge";
import { allCPJ } from "../../../../utils/processTypeChecks";
import CPJFinalSignoff from "../../signatures/signoff/P2/CPJFinalSignOff";
import {
    getIsJointButtWeld,
    getUpdatedSequence,
    getProcessTypeNextJob,
    convertRoutingNameToDesktop
} from "../../signatures/utils";
import { REASON_INPUT_MAX_LENGTH } from "../../../../constants/Numbers";
import { DRAWER_WIDTH } from "@d604/origin-ui/dist/utils/constants";
import { checkForSuperIntendentOverride } from "../../../../utils/overrides";
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { AlertDialogProps } from "@d604/origin-ui/dist/components/dialog/alert_dialog_props";
import {PostSignOffParameters} from "../../../../model/ers/ErsSignoff";
import { getRTType } from "../../signatures/helpers";
import {DesktopDatePicker, LocalizationProvider, MobileDatePicker} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, {Dayjs} from "dayjs";

interface DrawerStyles {
    $width: string;
}

const TexfieldWrapper = styled(TextField)(({ }) => ({
    width: '100%'
}));

const DrawerContainer = styled('div', {
    shouldForwardProp: (propName: string) => !propName.startsWith('$'),
})<DrawerStyles>(({ }) => ({
    width: DRAWER_WIDTH,
    height: '100%',
    overflowY: 'auto',
    padding: '.5rem .25rem 1.5rem 1.5rem',
    scrollbarGutter: 'stable',
}));

const AppBarStyled = styled(AppBar)(({ theme }) => ({
    backdropFilter: "blur(.375rem)",
    backgroundColor: alpha(theme.palette.background.paper, .8)
})) as typeof AppBar;

type Anchor = 'top' | 'left' | 'bottom' | 'right';

type Event = React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>

export function CutChitDrawer({ ersDetails }: DrawerProps) {

    const open = useSelector((state: RootState) => selectCutChitDrawerOpenState(state));
    const theme = useTheme();
    const lgDown = useMediaQuery(theme.breakpoints.between("xs", 'lg'))
    const { isFormDirty, setIsFormDirty, rightDrawerPinned, setRightDrawerPinned, isMobile } = useContext(ThemeProviderContext)
    const incomingDrawer = useSelector((state: RootState) => selectIncomingDrawer(state));
    const incomingSelectedRouting = useSelector((state: RootState) => selectIncomingSelectedRouting(state));
    const incomingReworkRoutings = useSelector((state: RootState) => selectIncomingReworkRoutings(state));
    let { xref } = useParams();
    const dispatch: DispatchType = useDispatch();
    const processType = getProcessType(ersDetails);
    const isStructural = processType === PROCESS_TYPES.OTHER;

    const drawerWidth = DRAWER_WIDTH;
    const mode = theme.palette.mode;
    const greyColor = mode === "light" ? 200 : 900;
    const cancelTokenSource = axios.CancelToken.source();

    const [process, setProcessChange] = useState('');
    const [deficiency, setDeficiency] = useState('');
    const [cutChitSuccessMessage, setCutChitSuccessMessage] = useState<string>('');
    const [cutChitErrorMessage, setCutChitErrorMessage] = useState<string>('');
    const [isCutting, setIsCutting] = useState<boolean>(false);
    const [validWorkOrderNeeded, setValidWorkOrderNeeded] = useState<boolean>(false);
    const [validWorkOrderError, setValidWorkOrderError] = useState<boolean>(false);

    const prevRoutingsDesktop = useRef<any>([]);
    const prevRoutingsCPJ = useRef<any>([]);

    const userInfo = useSelector((state: RootState) => selectMyInfo(state)).data;

    const ersInfoResponse = useSelector((state: RootState) => selectErsInfo(state, xref || "", ersDetails.sequence));
    const ersInfo = ersInfoResponse?.data as ErsInfo;

    const overallData = useSelector((state: RootState) => selectProcessData(state, xref || "", ersDetails.sequence || "", processType || ""))?.data;
    const getNexStateRequest = useSelector<RootState, GetNextStateWithConditionCheckState | undefined>(
        (state: RootState) => selectGetNextStateWithConditionCheckRequest(state, ersInfo?.jointType ?? "", ersInfo?.leadTrade ?? "")
    );
    let nextState = getNexStateRequest?.data || INITIAL_CPJ_ROUTING;

    const cutChitSignatures: CutChitSignaturesState = useSelector((state: RootState) => selectCutChitSignatures(state, xref || "", ersDetails.sequence || "", processType || ""));
    const currentRouting = getCurrentRouting(processType, overallData, ersDetails) || '';
    const isJointButtWeld = getIsJointButtWeld(ersInfo);

    const stopLightStatusRequest = useSelector<RootState, GetStopLightStatusState | undefined>(
        (state: RootState) => selectStopLightStatus(state, xref || "", ersDetails.sequence))

    const stopLightStatus = stopLightStatusRequest?.data;

    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref || ""));

    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
    const seqSignatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails?.sequence);

    const leadInstallRequirementsResponse = useSelector((state: RootState) => selectErsLeadInstallRequirements(state, xref || "", ersDetails?.sequence));
    const leadInstallRequirements = leadInstallRequirementsResponse?.data as LeadInstallRequirements;

    const overridesState = useSelector((state: RootState) => selectOverrides(state, xref || "", ersDetails.sequence, processType));
    const overrides: Override[] = overridesState?.data;

    const cutChitTopMessage = getCutChitTopMessage(processType)

    const today = dayjs()
    const tenYearsAgo = today.subtract(10, 'year')

    // if this is a flex hose xref we want to set this to NONWELD since we don't use NOT ISSUED for flex hose. For all other paperless route types set to not issued
    const [nextRoutingDisplay, setNextRoutingDisplay] = useState((processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI) ? NON_WELD : INITIAL_CPJ_ROUTING)

    const getNextSequenceAsString = (seq: string) => {
        const nextSequenceI = parseInt(seq) + 1;
        return nextSequenceI < 10 ? `0${nextSequenceI.toString()}` : nextSequenceI.toString();
    };
    const sequence = ersDetails.sequence;
    const nextSequence = getNextSequenceAsString(ersDetails.sequence);
    const routings = ersDetails.routings;
    const openFirstRouting = ersDetails?.routings?.[0].operation || "";

    const DEFAULT_CC_NEXTJOB: PostCpjRoutingParameters = {
        xref: ersDetails.xref,
        seq: nextSequence,
        cpj_status: (processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI) ? "" : nextRoutingDisplay, // leave cpj status blank for flex hose
        next_job: getProcessTypeNextJob(processType, ersDetails.sequence, true)
    };

    const DEFAULT_CC_UPDATE_WELD_PROCEDURES: PrintCpjCardParameters = {
        xref: ersDetails.xref,
        seq: nextSequence,
        action: "W"
    };

    const DEFAULT_CPJ_CUTCHIT: CutChitRequestParams = {
        signaturesWithOqesAndFillers: [],
        xrefSeq: ersDetails.sequence,
        xrefId: ersDetails.xref,
        cutChitRouting: INITIAL_CPJ_ROUTING,
        comment: "",
        processCode: "",
        processDescription: "",
        deficiencyCode: "",
        deficiencyDescription: "",
        ccNumber: "",
        ccReason: "",
        ccDate: "",
        ccRemarks: "",
        userDept: userInfo?.departmentnumber || "",
        userId: userInfo?.userid || "",
        userBadge: userInfo?.badge || "",
        processType: processType,
        lastModified: overallData?.overallData?.[0]?.lastModified,
        lastPrev: "",
        rtType: ersInfo ? getRTType(ersInfo) : "",
        info: JSON.stringify(ersInfo),
    };

    const DEFAULT_CUTCHIT: PutCpjRoutingParameters = {
        xref: ersDetails.xref,
        seq: ersDetails.sequence,
        dialog_work_order: isStructural ? undefined : "", //ship 792
        // dialog_work_order: isStructural ? undefined : "NK300151",//ship 071
        // dialog_work_order: isStructural ? undefined : "XJ300023", //ship 792
        event_code: "CC",
        cause_code: "",
        reason_code: "",
        reason_and_cause: "",
        change_reason: "",
        routing: [{ operation: openFirstRouting, status: "OPEN" }]  //Default if nothing gets PREV'd.  CC will deprogress and open up this first routing
    };

    const [cutChit, setCutChit] = useState<PutCpjRoutingParameters>(DEFAULT_CUTCHIT);
    const [nextJob, setNextJob] = useState<PostCpjRoutingParameters>(DEFAULT_CC_NEXTJOB);
    const [updateWP] = useState<PrintCpjCardParameters>(DEFAULT_CC_UPDATE_WELD_PROCEDURES);
    const [cutChitCPJ, setCutChitCPJ] = useState<CutChitRequestParams>(DEFAULT_CPJ_CUTCHIT);
    const [isLoading, setIsLoading] = useState(false);
    //TODO1184 see if super intendent override logic still applies to P1
    const superIntendentOverride = overrides && userInfo && processType === PROCESS_TYPES.P1 ? checkForSuperIntendentOverride(userInfo?.badge || "", overrides) : false
    const isDisabled = isDisabledCheck()

    function isDisabledCheck() {
        if (!process || !deficiency || !cutChit.change_reason || ((processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) && (!cutChitCPJ.ccNumber || !cutChitCPJ.ccReason ||
            !cutChitCPJ.ccDate)) || (processType === PROCESS_TYPES.P1 && !superIntendentOverride && cutChit.change_reason?.toUpperCase().trim() === "OTHER")) {
            return true
        }
        return false
    }

    const [state, setState] = useState({
        top: false,
        left: false,
        bottom: false,
        right: true,
    });


    useEffect(() => {
        (async () => {
            if (xref && open) {
                try {
                    await dispatch(getCutChitSignatures({ cancelTokenSource: null, forceRefresh: true }, xref.toUpperCase(), sequence, processType));
                } catch (error) {
                }
            }
        })()
    }, [xref, open]);

    useEffect(() => {
        setIsFormDirty(process.length || deficiency.length || cutChit.change_reason.length ||
            prevRoutingsDesktop.current.length || prevRoutingsCPJ.current.length|| cutChitCPJ.ccNumber || cutChitCPJ.ccReason || cutChitCPJ.ccDate)
    }, [process.length, deficiency.length, cutChit.change_reason.length,
    prevRoutingsDesktop.current.length, prevRoutingsCPJ.current.length, cutChitCPJ.ccNumber, cutChitCPJ.ccReason, cutChitCPJ.ccDate])

    useEffect(() => {  //Anytime there is a checkbox update we need to check for new next state routing with special conditions
        if (ersInfo && prevRoutingsCPJ.current.length > 0) {
            const { jointType, leadTrade } = ersInfo;
            const isPolyXref = processType === PROCESS_TYPES.POLY;

            const options: Options = {
                cancelTokenSource: null,
                forceRefresh: true
            };
            const signatures: SignatureWithOQESFillersAndProcessType[] = prevRoutingsCPJ.current.map((signatureToPrev: SignatureWithOQESAndFiller) => {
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
                specialCondition: specialCondition,
                exclusionInspection: exclusionInspection,
                action: AdminActions.CUT_CHIT
            };

            setIsLoading(true)
            dispatch(getNextStateWithConditionCheck(options, postBody, lastPrev?.signature?.id)).then((data) =>
                {
                    setNextRoutingDisplay(data)
                    setCutChitCPJ((prev) => ({ ...prev, cutChitRouting: data, lastPrev: lastPrev?.signature?.routingType }));
                    setNextJob((prev) => ({ ...prev, cpj_status: (processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI) ? "" : convertRoutingNameToDesktop(data, processType), next_job: convertRoutingNameToDesktop(data, processType) }))

                    setIsLoading(false)
                }
            ).catch(() => {
                setIsLoading(false)
            });
        }
        else if (ersInfo && prevRoutingsCPJ.current.length === 0) {
            if(processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI){
                const flexHostNextJob = getProcessTypeNextJob(processType, ersDetails.sequence, true)
                setNextRoutingDisplay(flexHostNextJob);
                setNextJob((prev) => ({ ...prev, cpj_status: "", next_job: flexHostNextJob }))
                setCutChitCPJ((prev) => ({ ...prev, cutChitRouting: flexHostNextJob, lastPrev: "" }));
            }
            else{
                setNextRoutingDisplay(INITIAL_CPJ_ROUTING);
                setNextJob((prev) => ({ ...prev, cpj_status: INITIAL_CPJ_ROUTING, next_job: getProcessTypeNextJob(processType, ersDetails.sequence, true) }))
                setCutChitCPJ((prev) => ({ ...prev, cutChitRouting: INITIAL_CPJ_ROUTING, lastPrev: "" }));
            }

        }
    }, [stopLightStatus, ersInfo, processType, prevRoutingsCPJ.current.length]);

    useEffect(() => {
        if (open && incomingDrawer !== Drawers.NONE) {
            handleCloseDrawer();
        }
    }, [open, incomingDrawer, dispatch]);


    function getCutChitTopMessage (processType: string) {
        if(processType === PROCESS_TYPES.POLY){
            return "You are responsible for reviewing any applicable ERS comments, Electric Boat P01, and all applicable procedures before submitting this Cut Chit."
        }
        else if(allLEADTypes(processType)){
            return "You are responsible for reviewing any applicable ERS comments, Electric Boat L01, and all applicable procedures before submitting this Cut Chit."
        }
        else{
            return "You are responsible for reviewing any applicable ERS comments, NAVSEA Technical Publication S9074-AR-GIB-010A/278, and all applicable procedures before submitting this Cut Chit."
        }
    }

    // If needed, attempt to Partial Sign OQE values to the current Sequence of the XREF.
    // DO NOT Attempt this on a Joint that is SOLD and nextJob is either COMPL or COMPLM. Request will fail and give you a 400 bad request.
    // 10/14/21 updated for POLY - DO NOT Attempt this on a POLY XREF.  Partial Sign to ERS is not needed for POLY
    // 11/1/21 updated for P1 - Do not attempt a partial if nextJob is RTFILE, the xref is already SOLD at this point.
    const partialSignRequired = () => {
        let needed = false;

        if (allCPJ(processType) && !nextJob?.next_job?.startsWith("COMPL") && !nextJob?.next_job?.startsWith("RTFILE")) {
            needed = true
        }

        return needed;
    }

    const getFirstCharacterCode = (completeString: string) => {
        return completeString ? completeString.substring(0, 1).trim() : "";
    };

    const combineReasonAndCause = (process: string, deficiency: string) => {
        //Both process and deficiency codes and descriptions are broken out by "-", split and trim using this as delimitter.
        //Codes and Descriptions should never be null or empty if dropdown list is properly formatted.
        const processSplit = process.split("-");
        const deficiencySplit = deficiency.split("-");

        return `${processSplit[0]?.trim()}${deficiencySplit[0]?.trim()} ${processSplit[1]?.trim()} ${deficiencySplit[1]?.trim()}`;
    };

    function getCutChitReviewMessage(): JSX.Element {
        const mainMessage = (prevRoutingsCPJ.current.length > 0 || prevRoutingsDesktop.current.length > 0) ?
            `This will deprogress the record to the next sequence (${nextRoutingDisplay}) and Prev the following signatures.` : `This will deprogress the record to the next Sequence${isStructural ? '.' : ` with status ${(processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI) ? NON_WELD : INITIAL_CPJ_ROUTING}`}`;
        const prevRoutings: any[] = [];

        if (prevRoutingsDesktop.current.length <= 0 && processType === "Other") {
            prevRoutings.push(<Typography key={"No sigs desktop"} variant="body2" display="block" marginTop="1rem">• No
                Signatures selected for
                PREV</Typography>)
        }

        prevRoutingsDesktop.current.forEach((prevRouting: any) => {
            const record = prevRouting?.signatures?.[0];
            record&&prevRoutings.push(
                <Typography
                    key={prevRouting.routingType}
                    variant="body2"
                    display="block"
                    marginTop="1rem"
                >
                    • {prevRouting.operation} ({prevRouting.status}) signed by
                    <UserFullNameAndBadge badge={record?.badge} /> on
                    {D604DateFormat(record.date)}
                </Typography>
            )
        });

        if (prevRoutingsCPJ.current.length <= 0 && processType !== "Other") {
            prevRoutings.push(<Typography key={"No sigs cpj"} variant="body2" display="block" marginTop="1rem">• No
                Signatures selected for
                PREV</Typography>)
        }

        prevRoutingsCPJ.current.forEach((prevRouting: any) => {
            const record = prevRouting?.signature;
            prevRoutings.push(<Typography key={prevRouting.routingType} variant="body2" display="block"
                marginTop="1rem">• {record.routingType} ({record.signType}) signed
                by <UserFullNameAndBadge badge={record.badge} /> on {D604DateFormat(record.dateTime)}</Typography>)
        });

        return (<>
            <Typography variant="body2" display="block">{mainMessage}</Typography>
            {/* {nextState} */}
            {prevRoutings}
        </>
        )
    }

    const handleProcessChange = (event: Event) => {
        const processSelected = event.target.value;
        const reasonCauseCombined = combineReasonAndCause(processSelected, deficiency);
        const processDescription = processSelected.substring(3, processSelected.length).trim();

        setProcessChange(processSelected);
        setCutChit((prev) => ({ ...prev,
            cause_code: getFirstCharacterCode(processSelected),
            reason_and_cause: reasonCauseCombined
        }));
        setCutChitCPJ((prev) => ({ ...prev,
            processCode: getFirstCharacterCode(processSelected),
            processDescription: processDescription
        }))
    };

    const handleDeficiencyChange = (event: Event) => {

        const deficiencySelected = event.target.value;
        const reasonCauseCombined = combineReasonAndCause(process, event.target.value);
        const deficiencyDescription = deficiencySelected.substring(3, deficiencySelected.length).trim();

        setDeficiency(deficiencySelected);
        setCutChit((prev) => ({ ...prev,
            reason_code: getFirstCharacterCode(event.target.value),
            reason_and_cause: reasonCauseCombined
        }));
        setCutChitCPJ((prev) => ({ ...prev,
            deficiencyCode: getFirstCharacterCode(deficiencySelected),
            deficiencyDescription: deficiencyDescription
        }))
    };

    function handleDesktopCheckBox(e: any, routings: any, routing: any) {

        const selectedOperation = routing.operation;

        if (e.currentTarget.checked) { //Routing signature has been checked.  push new prev CPJ record
            prevRoutingsDesktop.current.push(routing);
        } else { //Routing is unchecked so need to filter it out of prevs list.
            prevRoutingsDesktop.current = prevRoutingsDesktop.current.filter((routing: any) => routing.operation !== selectedOperation)
        }
        
        //Create map of Admin Cut Records
        const formattedPrevsList = prevRoutingsDesktop.current.map((routing: any) => {
            return JSON.parse(`{"operation": "${routing.operation}", "status": "PREV"}`)
        });

        //TODO 7/23/24 J.Dugas noticed that Cut Chit was not working for certain scenarios where FIT-UP was prev'd.  Confirmed through Desktop 
        // and MF testing that a prev of LEAD TRADE FIT-UP must be paired with a REVISED JT APPROVAL PREV in order for Cut to be successfull 
        if(prevRoutingsDesktop?.current[0]?.operation === "LEAD TRADE FIT-UP"){
            formattedPrevsList.push(JSON.parse(`{"operation": "REVISED JT APPROVAL", "status": "PREV"}`))
            // prevRoutingsDesktop.current.push(routings[1]);
        }

        setCutChit((prev) => ({ ...prev, routing: formattedPrevsList }))
    }

    function handleCPJCheckBox(e: any, routing: SignatureWithOQESAndFiller) {

        if (userInfo && ersInfo) {
            const selectedID = routing.signature.id;
            if (e.currentTarget.checked) { //Routing signature has been checked.  push new prev CPJ record
                prevRoutingsCPJ.current.push(routing);
            } else { //Routing is unchecked so need to filter it out of prevs list.
                prevRoutingsCPJ.current = prevRoutingsCPJ.current.filter((routing: any) => routing.signature.id !== selectedID)
            }

            //Create map of Admin Cut Records
            const formattedPrevsList = prevRoutingsCPJ.current.map((routing: any) => {
                return oneAURecord(routing, userInfo, "P", ersInfo, processType, "")
            });
            setCutChitCPJ((prev) => ({ ...prev, signaturesWithOqesAndFillers: formattedPrevsList }))
        }
    }

    function handleCutChitChange(event: Event) {
        const reasonEntry = event.target.value;
        setCutChit((prev) => ({ ...prev, change_reason: reasonEntry }));
        setCutChitCPJ((prev) => ({ ...prev, comment: reasonEntry }))
    }

    function handleDialogWorkOrder(event: React.ChangeEvent<HTMLInputElement>) {
        const eValue = event.target.value;
        if (validWorkOrderError) {
            setValidWorkOrderError(false)
        }
        setCutChit((prev) => ({ ...prev, dialog_work_order: eValue }))
    }

    function handleccReason(event: React.ChangeEvent<HTMLInputElement>) {
        const eValue = event.target.value;
        setCutChitCPJ((prev) => ({ ...prev,  ccReason: eValue }))
    }

    function handleccDate(newValue: Dayjs | null) {
        const formattedValue = newValue ? newValue.format("DD-MMM-YYYY").toUpperCase() : ""

        setCutChitCPJ((prev) => ({ ...prev,  ccDate: formattedValue }))
    }

    function handleccNumber(event: React.ChangeEvent<HTMLInputElement>) {
        const eValue = event.target.value;
        setCutChitCPJ((prev) => ({ ...prev,  ccNumber: eValue }))
    }

    function handleccRemarks(event: React.ChangeEvent<HTMLInputElement>) {
        const eValue = event.target.value;
        setCutChitCPJ((prev) => ({ ...prev,  ccRemarks: eValue }))
    }




    function handleCutChitReviewOpen() {

        const alertDialogProps: AlertDialogProps = {
            title: "Submit Cut Chit?",
            message: getCutChitReviewMessage(),
            open: true,
            onClose: handleWarningCancelClick,
            action: 'Cancel',
            secondaryAction: 'Submit',
            onAction: handleWarningCancelClick,
            onSecondaryAction: handleCutChitSubmit,
            variant: 'warning',
        };
        dispatch(setAlertDialogProps(alertDialogProps));

    }

    function handlePin() {
        const newValue = !rightDrawerPinned?.isPinned;
        setRightDrawerPinned({ isPinned: newValue });
    }

    function handleWarningCancelClick() {

        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => { },
        };
        dispatch(setAlertDialogProps(alertDialogProps));
        dispatch(setIncomingDrawer(Drawers.NONE));
    }

    function handleCloseDrawer() {
        if (isFormDirty) {
            const alertDialogProps: AlertDialogProps = {
                title: DISCARD_CHANGES_TITLE,
                message: DISCARD_CHANGES_MESSAGE,
                open: true,
                onClose: handleWarningCancelClick,
                action: 'Cancel',
                secondaryAction: 'Discard',
                onAction: handleCancelDiscard,
                onSecondaryAction: handleCancelClick,
                variant: 'warning',
            };
            dispatch(setAlertDialogProps(alertDialogProps));
        } else {
            handleCancelClick()
        }
    }

    function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
        if (reason !== 'backdropClick') {
            dispatch(setCutChitDrawerOpen(false));
            setNextRoutingDisplay(INITIAL_CPJ_ROUTING)
            setCutChit(DEFAULT_CUTCHIT);
            setCutChitCPJ(DEFAULT_CPJ_CUTCHIT);
            setProcessChange('');
            setDeficiency('');
            prevRoutingsCPJ.current = [];
            prevRoutingsDesktop.current = [];
            if (rightDrawerPinned?.isPinned) {
                setRightDrawerPinned(undefined);
            }
            if (incomingDrawer !== Drawers.NONE) {
                switch (incomingDrawer) {
                    case Drawers.REWORK:
                        dispatch(openReworkDrawer(incomingSelectedRouting, incomingReworkRoutings));
                        break;
                    case Drawers.SIGN:
                        dispatch(setSignDrawerOpen(true));
                        break;
                    case Drawers.EDITORIAL:
                        dispatch(openEditorialDrawer(incomingSelectedRouting));
                        break;
                }
                dispatch(setIncomingDrawer(Drawers.NONE));
            }
        }
    }

    function handleCancelDiscard() {
        dispatch(setIncomingDrawer(Drawers.NONE));
    }

    function handleCutChitSubmit() {
        processType === "Other" ? handleCutChitSubmitStructural() : handleCutChitSubmitNotStructural()
    }

    // function handleCutChitSubmitStructural() {
    const handleCutChitSubmitStructural = async () => {
        setIsCutting(true);

        const options: Options = {
            cancelTokenSource: cancelTokenSource,
            forceRefresh: true
        };

        dispatch(deprogress(options, cutChit))
            .then(data => {
                // if (data.status.status === "Failed") {
                //     setCutChitErrorMessage(DEFAULT_ERROR_ALERT_MESSAGE);
                // } else {
                setCutChitSuccessMessage(
                    `Your Cut Chit has been submitted successfully. This record will deprogress to Sequence ${parseInt(ersDetails.sequence) + 1}${isStructural ? '.' : `with the next active Routing set to ${nextRoutingDisplay}.`}`);

                handleCancelClick();
                // }
            })
            .catch(_ => {
                setCutChitErrorMessage(DEFAULT_ERROR_ALERT_MESSAGE);
            })
            .finally(() => {
                setIsCutting(false);
            })
    };


    function handleCutChitSubmitNotStructural() {
        const options: Options = {
            cancelTokenSource: cancelTokenSource,
            forceRefresh: true
        };

        (async () => {
            if (xref) {
                setIsCutting(true);

                try {

                    if (partialSignRequired()) {
                        const cutChitPartialSignoff = new CPJFinalSignoff(
                            xref,
                            getUpdatedSequence(ersDetails.sequence),
                            "Partial",
                            "CUT CHIT",
                            isJointButtWeld,
                            currentRouting,
                            processType
                        );

                        const signatures = (await dispatch(getAllCPJSignatures({
                            forceRefresh: true,
                            cancelTokenSource: null
                        }, xref.toUpperCase(), ersDetails.sequence))) as SignatureWithOQESAndFiller[];
                        if (signatures) {
                            const payload = cutChitPartialSignoff.getCpjPayload(signatures);
                            await dispatch(postCpjSignOff({
                                forceRefresh: true,
                                cancelTokenSource: null
                            }, xref, payload));
                        }
                    }

                    await dispatch(putCpjRouting(options, cutChit));
                    await dispatch(postCPJCutChit({ cancelTokenSource: null, forceRefresh: true }, cutChitCPJ));
                    await determineIfFinalSignoffNeeded()

                    if (nextRoutingDisplay === P1_FILE_RT_FILM_PACKS) {
                        await dispatch(
                            postCpjRouting(
                                { forceRefresh: true, cancelTokenSource: null },
                                {
                                    xref: xref || "",
                                    seq: getUpdatedSequence(ersDetails.sequence),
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
                                    xref: xref || "",
                                    seq: getUpdatedSequence(ersDetails.sequence),
                                    cpj_status: 'SOLD',
                                    next_job: 'COMPLM',
                                },
                                processType
                            )
                        );
                    }
                    else{
                        await dispatch(postCpjRouting(options, nextJob, processType));
                    }



                    //Only run the update Weld Procedures if there are Prev'd records and XREF not preved up to COMPLETE else 622 error will occur on the service call.
                    // if (prevRoutingsCPJ.current.length > 0 && this.notIssuedOrNewRouting !== "COMPLETE" && this.notIssuedOrNewRouting !== "FILE RT FILM PACKS") {
                    if (prevRoutingsCPJ.current.length > 0) {
                        await dispatch(printCpjCard(options, updateWP))
                    }

                    setCutChitSuccessMessage(`Your Cut Chit has been submitted successfully. This record will deprogress to Sequence ${getUpdatedSequence(ersDetails.sequence)} with the next active Routing set to ${nextRoutingDisplay}.`);
                    handleCancelClick();
                } catch (error: any) {
                    const errorMessage = error?.response?.data?.message;
                    if (error.message.includes("ORDER NOT FOUND") || error.message.includes("INVALID ORDER TYPE") || error.message.includes("CONSUMING ORDER NOT FOR SAME SHIP")) {
                        setValidWorkOrderNeeded(true)
                        setValidWorkOrderError(true)
                    }
                    if (error?.response?.status === 403 || error?.response?.status === 409) {
                        setCutChitErrorMessage(errorMessage);
                    } else {
                        setCutChitErrorMessage(DEFAULT_ERROR_ALERT_MESSAGE);
                    }
                } finally {
                    setIsCutting(false);
                }
            }
        })()

    }

    function handleOnSuccessClose() {
        setCutChitSuccessMessage('');

        dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "")).catch(Error);
        dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", sequence)).catch(Error); // need to get ERS details for existing sequence for AUR preving
        dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence)).catch(Error);
        if (!isStructural) {
            dispatch(getERSOverallData({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "")).catch(Error);
            dispatch(getAllCPJSignatures({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "")).catch(Error);
            dispatch(getAttachments({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", processType)).catch(Error);
            dispatch(getReworkSignatures({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence, processType)).catch(Error);
            dispatch(getOverrides({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence, processType)).catch(Error);
            dispatch(getCPJRoutings({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "")).catch(Error);

            if (processType === PROCESS_TYPES.POLY) {
                dispatch(getStopLightStatus({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence)).catch(Error);
                dispatch(getERSShieldingPolyReq({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence)).catch(Error);
            }
            if (allLEADTypes(processType)) {
                dispatch(getERSShieldingLeadReq({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence)).catch(Error);
                if(nextRoutingDisplay === PIP_TRADE_RTI_P1 || nextRoutingDisplay === CAULK_JS_RTI_C4 || nextRoutingDisplay === BURN_JS_RTI_B4){
                    dispatch(getValidateMultipleSigns({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "", nextSequence, processType, nextRoutingDisplay, userInfo?.badge || ""))
                }
            }
            if (isLayeredRouting(nextRoutingDisplay)) {
                dispatch(getCurrentLayer({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || "",nextSequence, processType, nextRoutingDisplay));
            }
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
                await dispatch(postPolySignOff(options, xref || "", payload))
                return Promise.resolve();
            }
            catch(error){
                return Promise.reject();
            }
        }
        else{
            try{
                await dispatch(postLeadSignOff(options, xref || "", payload))
                return Promise.resolve();
            }
            catch(error){
                return Promise.reject();
            }
        }
    }

    async function executeCPJFinalSignOff() {
        const cpjFinalSignoff = new CPJFinalSignoff(
            xref || "",
            getUpdatedSequence(ersDetails.sequence),
            'Sign',
            processType === PROCESS_TYPES.P1 ? 'Mobile P1 Records Review Signoff' : 'Mobile P2 Final NDT Signoff',
            isJointButtWeld,
            nextRoutingDisplay,
            processType
        );

        try {
            const signatures = (await dispatch(getAllCPJSignatures({ forceRefresh: true, cancelTokenSource: null }, xref?.toUpperCase() || "", getUpdatedSequence(ersDetails.sequence)))) as SignatureWithOQESAndFiller[];
            if (signatures) {
                const payload = cpjFinalSignoff.getCpjPayload(signatures);

                await dispatch(postCpjSignOff({ forceRefresh: true, cancelTokenSource: null }, xref || "", payload));
            }
            return Promise.resolve();
        } catch (error) {
            return Promise.reject();
        }
    }

    const toggleDrawer =
        (anchor: Anchor, open: boolean) =>
            (event: React.KeyboardEvent | React.MouseEvent) => {
                if (
                    event.type === 'keydown' &&
                    ((event as React.KeyboardEvent).key === 'Tab' ||
                        (event as React.KeyboardEvent).key === 'Shift')
                ) {
                    return;
                }

                setState({ ...state, [anchor]: open });
            };


    const nonDesktopRoutings = (cutChitSignatures: any) => {
        const prevSignatures = prevRoutingsCPJ.current;
        const filteredSignatures = cutChitSignatures?.data?.filter((r: any) => r.signature.signType === "S" || r.signature.signType === "P") ?? [];
        if (filteredSignatures.length === 0) {
            return (
                <Paper elevation={0}
                    style={{ padding: "1.5rem", border: "1px dashed", borderColor: theme.palette.grey[500] }}>
                    <Typography variant="caption" display="block" textAlign="center" color={theme.palette.grey[500]}>No
                        Signatures are currently eligible to be PREV'ed</Typography>
                </Paper>
            )
        }

        return filteredSignatures.map((routing: SignatureWithOQESAndFiller, index: number) => {
            const isSelected = prevSignatures.findIndex((signature: any) => {
                return signature.signature.id === routing.signature.id;
            }) !== -1;
            const isEnabled = isSelected ? index === prevSignatures.length - 1 : index === prevSignatures.length;
            return (
                <Paper
                    key={`${routing.signature.routingType}-${index}`}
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
                                onChange={(e: Event) => handleCPJCheckBox(e, routing)}
                            />
                        }
                        label={<RoutingsLabel routing={routing} processType={processType} />}
                    />
                </Paper>
            )
        });
    };

    const desktopRoutings = (routings: Routing[] | null) => {
        const prevRoutings = prevRoutingsDesktop.current;
        const filteredRoutings = routings?.filter((r: Routing) => {
            return r.status === "S" && r.signatures?.length > 0;
        }) ?? [];

        if (filteredRoutings.length === 0) {
            return (<>
                <Paper elevation={0}
                    style={{ padding: "1.5rem", border: "1px dashed", borderColor: theme.palette.grey[500] }}>
                    <Typography variant="body2" display="block" textAlign="center" color="text.disabled">No Signatures
                        are currently eligible to be PREV'ed</Typography>
                </Paper>
            </>)
        }
        return filteredRoutings.map((routing: Routing, index: number) => {
            const isSelected = prevRoutings.findIndex((desktopRouting: any) => {
                return desktopRouting.operation === routing.operation;
            }) !== -1;
            const isEnabled = isSelected ? index === prevRoutings.length - 1 : index === prevRoutings.length;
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
                                onChange={(e: Event) => handleDesktopCheckBox(e, routings, routing)}
                            />
                        }
                        label={<RoutingsLabel routing={routing} processType={processType} />}
                    />
                </Paper>
            )
        }
        );
    };


    const dialogWorkOrderNeeded = () => (
        <>
            <div>
                <TexfieldWrapper
                    id={"dialogWorkOrder"}
                    variant="filled"
                    inputProps={{ maxLength: 10 }}
                    value={cutChit.dialog_work_order}
                    onChange={handleDialogWorkOrder}
                    error={validWorkOrderError}
                    helperText={validWorkOrderNeeded ? `Enter a valid work order` : `${cutChit.dialog_work_order?.length}/10`}
                    style={{ marginTop: ".5rem" }}
                    // required={processType === PROCESS_TYPES.P1}
                    label='Valid Work Order' />
            </div>
        </>
    );



    const optionalCutChitInputs = () => (
        <>
            <div>
                <TexfieldWrapper
                    id={"ccNumber"}
                    variant="filled"
                    inputProps={{ maxLength: 6 }}
                    value={cutChitCPJ.ccNumber}
                    onChange={handleccNumber}
                    helperText={`${cutChitCPJ.ccNumber?.length}/6`}
                    style={{ marginTop: ".5rem" }}
                    required={processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2}
                    label='CC Number' />
            </div>
            <div>
                <TexfieldWrapper
                    id={"ccReason"}
                    variant="filled"
                    inputProps={{ maxLength: 4 }}
                    value={cutChitCPJ.ccReason}
                    onChange={handleccReason}
                    helperText={`${cutChitCPJ.ccReason?.length}/4`}
                    style={{ marginTop: ".5rem" }}
                    required={processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2}
                    label='Cause Code' />
            </div>
            {/*<div>*/}
            {/*    <TexfieldWrapper*/}
            {/*        variant="filled"*/}
            {/*        inputProps={{ maxLength: 200 }}*/}
            {/*        value={cutChitCPJ.ccRemarks}*/}
            {/*        onChange={handleccRemarks}*/}
            {/*        helperText={`${cutChitCPJ.ccRemarks?.length}/200`}*/}
            {/*        style={{ marginTop: ".5rem" }}*/}
            {/*        required={false}*/}
            {/*        label='Remarks' />*/}
            {/*</div>*/}
            {isMobile ? (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <MobileDatePicker
                        key={"ccDate"}
                        label={'Cut Date'}
                        inputFormat='DD-MMM-YYYY'
                        value={cutChitCPJ.ccDate}
                        maxDate={today}
                        minDate={tenYearsAgo}
                        onChange={handleccDate}
                        renderInput={(params) => (
                            <TextField
                                id={"ccDate"}
                                fullWidth
                                {...params}
                                inputProps={{...params.inputProps, readOnly: true}}
                                autoComplete='off'
                                error={false}
                                //helperText={`${cutChitCPJ.ccDate?.length}/10`}
                                variant='filled'
                                required={processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2}
                            />
                        )}
                    />
                </LocalizationProvider>
            ) : (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                        key={"ccDate"}
                        label={'Cut Date'}
                        inputFormat='DD-MMM-YYYY'
                        value={cutChitCPJ.ccDate}
                        maxDate={today}
                        minDate={tenYearsAgo}
                        onChange={handleccDate}
                        renderInput={(params) => (
                            <TextField
                                id={"ccDate"}
                                fullWidth
                                {...params}
                                inputProps={{...params.inputProps, readOnly: true}}
                                autoComplete='off'
                                error={false}
                                //helperText={`${cutChitCPJ.ccDate?.length}/10`}
                                variant='filled'
                                required={processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2}
                            />
                        )}
                    />
                </LocalizationProvider>
            )}
        </>
    );

    const list = () => (
        <>
            <div>
                <TextField
                    variant="filled"
                    id="processCodeDescription"
                    value={process}
                    select
                    required
                    fullWidth
                    helperText=" "
                    onChange={handleProcessChange}
                    label="Process"
                    style={{ marginBottom: ".5rem" }}
                >
                    <MenuItem value={"1 - DESIGN"}>1 - DESIGN</MenuItem>
                    <MenuItem value={"2 - PLANNING"}>2 - PLANNING</MenuItem>
                    <MenuItem value={"3 - MATERIAL"}>3 - MATERIAL</MenuItem>
                    <MenuItem value={"4 - MACHINING"}>4 - MACHINING</MenuItem>
                    <MenuItem value={"5 - WELD"}>5 - WELD</MenuItem>
                    <MenuItem value={"6 - RECORD ENTRY ERROR"}>6 - RECORD ENTRY ERROR</MenuItem>
                    <MenuItem value={"7 - FABRICATION ERROR"}>7 - FABRICATION ERROR</MenuItem>
                    <MenuItem value={"8 - INSTALLATION ERROR"}>8 - INSTALLATION ERROR</MenuItem>
                    <MenuItem value={"9 - OTHER"}>9 - OTHER</MenuItem>
                </TextField>
            </div>

            <div>
                <TextField
                    variant="filled"
                    id="deficiencyDropDownList"
                    value={deficiency}
                    select
                    required
                    fullWidth
                    helperText=" "
                    onChange={handleDeficiencyChange}
                    label="Deficiency"
                >
                    <MenuItem value={"A - ACCESS"}>A - ACCESS</MenuItem>
                    <MenuItem value={"B - OFF LOCATION"}>B - OFF LOCATION</MenuItem>
                    <MenuItem value={"C - ORIENTATION"}>C - ORIENTATION</MenuItem>
                    <MenuItem value={"D - FAIRNESS/ALIGNMENT"}>D - FAIRNESS/ALIGNMENT</MenuItem>
                    <MenuItem value={"E - CLEARANCE"}>E- CLEARANCE</MenuItem>
                    <MenuItem value={"F - SEQUENCE"}>F - SEQUENCE</MenuItem>
                    <MenuItem value={"G - DISTORTION"}>G - DISTORTION</MenuItem>
                    <MenuItem value={"H - SIZE"}>H - SIZE</MenuItem>
                    <MenuItem value={"I - TOLERANCE"}>I - TOLERANCE</MenuItem>
                    <MenuItem value={"J - VIOLATE SOLD NDT"}>J - VIOLATE SOLD NDT</MenuItem>
                    <MenuItem value={"K - TEST FAILURE"}>K - TEST FAILURE</MenuItem>
                    <MenuItem value={"L - LOST, M - DAMAGED"}>L - LOST, M - DAMAGED</MenuItem>
                    <MenuItem value={"N - VENDOR/GFE"}>N - VENDOR/GFE</MenuItem>
                    <MenuItem value={"O - OTHER"}>O - OTHER</MenuItem>
                </TextField>
            </div>

             {/*<Divider style={{ width: "100%", margin: "1.5rem 0" }} />*/}

            <Typography style={{ marginBottom: "1rem", marginTop: "1rem" }} variant="subtitle1">What's the reason for
                this Cut Chit? *</Typography>
            <TexfieldWrapper
                variant="filled"
                inputProps={{ maxLength: REASON_INPUT_MAX_LENGTH }}
                value={cutChit.change_reason}
                onChange={handleCutChitChange}
                helperText={`${cutChit.change_reason?.length}/${REASON_INPUT_MAX_LENGTH}`}
                required
                style={{ marginBottom: "1.5rem" }}
                label='Reason for Change' />
            {/* <Divider style={{ width: "100%", margin: "1.5rem 0" }} /> */}
            <Collapse in={(processType === PROCESS_TYPES.P1 && !superIntendentOverride && cutChit.change_reason?.toUpperCase().trim() === "OTHER")}>
                <div style={{
                    display: 'flex',
                    marginTop: '.5rem',
                    marginBottom: '1.5rem',
                    alignItems: 'center',
                    textAlign: 'left',
                    gap: '.5rem'
                }}>
                    <ErrorOutlineIcon color='error' />
                    <Typography component={'div'} variant='caption'
                        color={'textSecondary'}><i>{`An entry of "Other" above requires Superintendent Override.`}</i></Typography>
                </div>
            </Collapse>

            {validWorkOrderNeeded && dialogWorkOrderNeeded()}
            {!isStructural && optionalCutChitInputs()}

            <Typography
                variant="subtitle1"
                marginTop={"1.5rem"}
            >
                Do any of the following Signatures need to be marked for PREV?
            </Typography>
            <Typography
                variant={"caption"}
                color={theme.palette.text.disabled}
            >
                Signatures must be PREV'ed in sequence.
            </Typography>
            <FormGroup sx={{ marginTop: "1rem" }}>
                {(processType === "Other") ? desktopRoutings(routings) : nonDesktopRoutings(cutChitSignatures)}
            </FormGroup>

        </>
    );

    return (
        <>
            <ThisMayTakeFewMinutes open={isCutting} message={"Executing Cut Chit"} />
            <AlertDialog
                variant="error"
                title={DEFAULT_ERROR_ALERT_TITLE}
                message={cutChitErrorMessage}
                open={!!cutChitErrorMessage}
                onClose={() => setCutChitErrorMessage('')} />
            <AlertDialog
                variant="success"
                title="Success!"
                message={cutChitSuccessMessage}
                open={!!cutChitSuccessMessage}
                onClose={handleOnSuccessClose} />
            <Drawer
                sx={{
                    "& .MuiBackdrop-root": {
                        backdropFilter: "none",
                        backgroundColor: "unset"
                    },
                }}
                PaperProps={{
                    style: {
                        overflowX: 'hidden',
                        width: drawerWidth
                        // width: '20rem'
                    }
                }}
                elevation={rightDrawerPinned?.isPinned ? 0 : 16}
                anchor={'right'}
                open={open}
                variant={getDrawerVariant(open, !!rightDrawerPinned?.isPinned, isMobile)}
                onClose={toggleDrawer('right', false)}
            >
                <AppBarStyled position="sticky"
                    elevation={0}
                    color={'inherit'}
                    sx={(theme: Theme) => ({
                        backdropFilter: 'blur(.375rem)',
                        backgroundColor: alpha(theme.palette.background.paper, 0.8),
                    })}
                >
                    <Toolbar style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        padding: "0 1rem 0 1.5rem",
                    }}>

                        <Typography variant={'h6'}>Cut Chit</Typography>
                        <div style={{ gap: "1rem" }}>
                            {!lgDown && (
                                <Tooltip title={rightDrawerPinned?.isPinned ? 'Unpin' : 'Pin'}>
                                    <span>
                                        <IconButton
                                            color={rightDrawerPinned?.isPinned ? "primary" : "default"}
                                            onClick={handlePin}
                                        >
                                            <PushPinOutlined />
                                            {/* <PushPinOutlined style={{ transform: 'scale(-1)' }} /> */}
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            )}
                            <Tooltip title={'Cancel'}>
                                <span>
                                    <IconButton onClick={handleCloseDrawer}>
                                        <Close style={{ transform: 'scale(-1)' }} />
                                    </IconButton>
                                </span>
                            </Tooltip>
                        </div>
                    </Toolbar>
                    <div style={{margin: '0 1.5rem .5rem 1.5rem'}}>
                    <Typography variant="overline">Sequence Progression</Typography>
                    <Grid container>
                        <Typography variant="h4">{ersDetails.sequence}</Typography>
                        <IconButton>
                            <ArrowForwardIcon style={{ color: "red", fontSize: ".8rem" }} />
                        </IconButton>
                        <Typography variant="h4">{nextSequence}</Typography>
                    </Grid>
                    <Typography paragraph variant="body2" textAlign="left" style={{ marginTop: "1rem" }}>{cutChitTopMessage}</Typography>
                    <Typography paragraph variant="caption" color={'textSecondary'} style={{ marginBottom: "1rem" }}>* Indicates
                        required fields</Typography>
                    </div>
                </AppBarStyled>
                <DrawerContainer $width={"100%"}>
                    {list()}
                </DrawerContainer>
                <div style={{ padding: '1rem 1.5rem' }}>
                    <Button
                        variant="contained"
                        fullWidth
                        startIcon={isLoading ? <CircularProgress size={25} /> : undefined}
                        onClick={handleCutChitReviewOpen} disabled={isLoading || isDisabled}>Submit</Button>
                </div>
            </Drawer>
        </>
    );
}
