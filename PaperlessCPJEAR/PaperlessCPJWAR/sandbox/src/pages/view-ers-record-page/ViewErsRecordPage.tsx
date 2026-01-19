import React, {useContext, useEffect, useLayoutEffect, useState} from "react";
import {PageHeader} from "../../components/header/PageHeader";
import {
    BUDDYCHECK,
    BURN_JS_RTI_B4,
    BURN_JS_TFA_B4,
    CAULK_JS_RTI_C4,
    DEFAULT_ERROR_ALERT_MESSAGE, INITIAL_CPJ_ROUTING,
    Labels,
    NO_PROCEDURES_MESSAGE,
    NO_PROCEDURES_TITLE, P2_FIT, PIP_TRADE_RTI_P1,
    PROCESS_TYPES, ROASSIGN,
    SEARCH_ERROR_ALERT_MESSAGE,
    SEARCH_ERROR_ALERT_TITLE
} from "../../constants/Strings";
import {
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Paper,
    styled,
    Tab,
    Tabs,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {useLocation, useNavigate, useOutletContext, useParams} from "react-router-dom";
import {RoutingsContent} from "./content/RoutingsContent/RoutingsContent";
import {InformationContent} from "./content/InformationContent";
import {ProceduresContent} from "./content/ProceduresContent";
import {AttachmentsContent} from "./content/AttachmentsContent";
import {AttachFileOutlined, ContentPasteOutlined, InfoOutlined, ListAltOutlined} from "@mui/icons-material";
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';
import {ErsRecordDetailsCard} from "./card/ErsRecordDetailsCard";
import {ViewErsRecordToolbar} from "./toolbar/ViewErsRecordToolbar";
import {ErsDetails, Log, RelatedXref, SignatureWithOQESAndFiller} from "../../model";
import {ViewErsRecordSkeleton} from "./skeleton/ViewErsRecordSkeleton";
import {DispatchType, RootState} from "../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {loadAllErsRelatedData, updateRecentErslist} from "../../redux/actions/super-thunks";
import {
    selectAllErrorCodes,
    selectCPJSignatures,
    selectErsDetails,
    selectErsInfo,
    selectErsLeadInstallRequirements,
    selectERSOverallSeqData,
    selectErsPolyInstallRequirements,
    selectErsRelatedShielding, selectMyInfo, selectNumberOfLayers, selectNumberOfLeadLayers, selectPermissions,
    selectProcessData, selectRequiredValidations,
    selectStopLightStatus,
    selectSummaryThicknessData,
    selectThicknessSummarysData, selectValidateMultipleSignersRequest
} from "../../redux/selectors";
import {
    gatherAllProcessData,
    getAllCPJSignatures,
    getAttachments, getERSShieldingPolyReq, getNumberOfLeadLayers, getPendingSignatures,
    getStopLightStatus, getThicknessSummary,
    setAlertDialogProps,
    setNumberOfLayers, validateCpjPqs
} from "../../redux/actions";
import {AlertDialogProps, ThemeProviderContext} from "@d604/origin-ui";
import {ROUTES} from "../../constants/Urls";
import getProcessType, {allLEADTypes, getCurrentRouting, getRelatedXREFsUNSAT} from "../../utils/ers";
import {ReworkDrawer} from "./content/RoutingsContent/accordions/accordion/drawer/ReworkDrawer";
import {EditorialDrawer} from "./content/RoutingsContent/accordions/accordion/drawer/EditorialDrawer";
import {AppContext} from "../../utils/LayoutWrapper";
import { allCPJ, isFlexHose, poly } from "../../utils/processTypeChecks";
import {getRelatedXREFAndSeqAtStatusLevel, handleF1} from "./signatures/helpers";
import {buddyCheckSameBadge, getNumberOfStations, isGoodSign, isSuperUser} from "./signatures/utils";
import {ValidateCpjPqsParameters} from "../../model/ers/Ers";
import { SignaturesContent } from "./content/SignaturesContent/SignatureContent";
import {isN811InspectionRouting, isN834InspectionRouting} from "../../utils/signatures";
import { getErrorByCode, processErrorByCodeAndLog } from "../../redux/selectors/errorCodes/errorCodeUtil";


interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

const BottomNavigationContainer = styled(Paper)(({}) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 999
})) as typeof Paper;

function TabPanel(props: TabPanelProps) {
    const {children, value, index, ...other} = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}

            {...other}
        >
            {value === index && (
                <>
                    {children}
                </>
            )}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

enum Anchors {
    ROUTINGS = "#routings",
    SIGNATURES = "#signatures",
    PROCEDURES = "#procedures",
    ATTACHMENTS = "#attachments"
}

export default function ViewErsRecordPage() {

    const dispatch: DispatchType = useDispatch();
    const {handleAddAlert} = useContext(AppContext)
    let {xref} = useParams();
    xref = xref?.toUpperCase();

    const loc = useLocation();
    const nav = useNavigate();
    const {isMobile} = useContext(ThemeProviderContext)

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref || ""));
    const ersDetails: ErsDetails | null = ersDetailsState?.data;
    const processType = ersDetails ? getProcessType(ersDetails) : '';

    const [value, setValue] = React.useState(0);
    const [selectedSequence, setSelectedSequence] = useState(ersDetails?.sequence || '');
    const [isCurrentSequence, setIsCurrentSequence] = useState(true);
    const cpjSignaturesState = useSelector((state: RootState) => selectCPJSignatures(state, xref || ""));

    const allSignatures = (cpjSignaturesState?.data as SignatureWithOQESAndFiller[]) || [];
    const signatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails?.sequence);

    const ersDetailsBySeqState = useSelector((state: RootState) => selectErsDetails(state, xref || "", selectedSequence));
    const ersDetailsBySeq: ErsDetails | null = ersDetailsBySeqState?.data;
    const ersInfoState = useSelector((state: RootState) => selectErsInfo(state, xref || "", selectedSequence));
    const ersInfoData = ersInfoState?.data;
    const overallDataResponse = useSelector((state: RootState) => selectProcessData(state, xref || '', selectedSequence || '', processType));
    const overallData = overallDataResponse?.data
    const ersDetailsSelected = !isCurrentSequence ? ersDetailsBySeq : ersDetails

    const relatedXrefsReponse = useSelector((state: RootState) => selectErsRelatedShielding(state, xref || ''));
    const relatedXrefs: RelatedXref[] = relatedXrefsReponse?.data?.relatedXref || [];
    const relatedP1 = getRelatedXREFAndSeqAtStatusLevel('P1', relatedXrefs);
    const relatedF1 = getRelatedXREFAndSeqAtStatusLevel('F1', relatedXrefs);
    const numberOfF1LeadLayersResponse = useSelector((state: RootState) => selectNumberOfLeadLayers(state, relatedF1?.[0]?.xref || '', relatedF1?.[0]?.seq || ''))

    const numberOfLayers = useSelector((state: RootState) => selectNumberOfLayers(state))

    const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data

    const stopLightResponse = useSelector((state: RootState) => selectStopLightStatus(state, xref || '', selectedSequence || ''));

    const polyBayReqsResponse = useSelector((state: RootState) => selectErsPolyInstallRequirements(state, xref || '', selectedSequence));
    const polyBayReqData = polyBayReqsResponse?.data

    const leadBayReqsResponse = useSelector((state: RootState) => selectErsLeadInstallRequirements(state, xref || '', selectedSequence));

    const thicknessSummaryResponse = useSelector((state: RootState) => selectSummaryThicknessData(state, xref || '', selectedSequence || ''));

    const relatedXrefResponse = useSelector((state: RootState) => selectErsRelatedShielding(state, xref || ''));
    const relatedXrefData = relatedXrefResponse?.data

    const overallDataBySeqResponse = useSelector((state: RootState) => selectERSOverallSeqData(state, xref || ''));

    const currentRouting = ersDetails ? getCurrentRouting(processType, overallData, ersDetails) : '';

    const multipleSignersResponse = useSelector((state: RootState) => selectValidateMultipleSignersRequest(state, xref || '', selectedSequence || '', processType, currentRouting || "", userInfo?.badge || ""));

    const permissionsData = useSelector((state: RootState) => selectPermissions(state, processType || ''))?.data;

    const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));

    const isSuper = (permissionsData && isSuperUser(permissionsData)) || false

    const [alerts, setAlerts]: any = useOutletContext()

    const [isSequenceLoading, setIsSequenceLoading] = useState(false)
    const isLoading = isLoadingChecks()

    const LIST_OF_TABS = {
        INFORMATION: 0,
        ROUTINGS: 1,
        SIGNATURES: 2,
        PROCEDURES: processType === PROCESS_TYPES.POLY ? 0 : 3,
        ATTACHMENTS: processType === PROCESS_TYPES.POLY ? 3 : 4
    };

    useLayoutEffect(() => {
        if (ersDetails?.sequence) {
            setSelectedSequence(ersDetails?.sequence)
        }
    }, [ersDetails]);

    function isLoadingChecks () {

        if((!ersDetailsState || ersDetailsState.isFetching)){
            return true
        }
        if((!ersInfoState || ersInfoState.isFetching)){
            return true
        }
        if((!isCurrentSequence && (!ersDetailsBySeqState || ersDetailsBySeqState.isFetching))){
            return true
        }
        if(processType !== PROCESS_TYPES.OTHER){
            if(!overallDataResponse || overallDataResponse.isFetching){
                return true
            }
            if(!cpjSignaturesState || cpjSignaturesState.isFetching){
                return true
            }
            if(!overallDataBySeqResponse || overallDataBySeqResponse.isFetching){
                return true
            }
        }
        if(processType === PROCESS_TYPES.POLY){
            if((!stopLightResponse || stopLightResponse.isFetching) || (!polyBayReqsResponse || polyBayReqsResponse.isFetching) || (!thicknessSummaryResponse || thicknessSummaryResponse.isFetching) ||  (isCurrentSequence && (!relatedXrefResponse || relatedXrefResponse.isFetching))){
                return true
            }
        }
        if(allLEADTypes(processType)){
            if((!leadBayReqsResponse || leadBayReqsResponse.isFetching) || (!relatedXrefResponse || relatedXrefResponse.isFetching)){
                return true
            }
            if((currentRouting === PIP_TRADE_RTI_P1 || currentRouting === CAULK_JS_RTI_C4 || currentRouting === BURN_JS_RTI_B4) && (!multipleSignersResponse || multipleSignersResponse.isFetching)){
                return true
            }
        }
        // if it is lead L3 and we have no P1 related but 1 F1 related, we need to wait for layers web service call
        if((processType === PROCESS_TYPES.LEADL3 && relatedP1.length === 0 && relatedF1.length === 1) && (!numberOfF1LeadLayersResponse || numberOfF1LeadLayersResponse.isFetching)){
            return true
        }

        return false
    }

    //Handling number of layers
    React.useEffect(() => {
        if (ersDetails && processType) {
            if (processType === PROCESS_TYPES.LEADP1) {
                dispatch(setNumberOfLayers(1));
            }
            if (PROCESS_TYPES.LEADF1 === processType) {
                signatures  && dispatch(setNumberOfLayers(handleF1(signatures)));
            }
            if (PROCESS_TYPES.P1 === processType) {
                signatures  && dispatch(setNumberOfLayers(getNumberOfStations(signatures)));
            }
            if (processType === PROCESS_TYPES.LEADL3) {
                if (relatedXrefs && relatedXrefs.length > 0) {

                    if (relatedP1.length > 0) {
                        dispatch(setNumberOfLayers(1));
                    } else {

                        if (relatedF1.length === 1) {
                            const xref = relatedF1[0].xref;
                            const sequence = relatedF1[0].seq;

                            dispatch(getNumberOfLeadLayers({cancelTokenSource: null }, xref, sequence)).then((data) => {
                                dispatch(setNumberOfLayers(data || 0));
                            });

                        }
                    }
                }
            }
        }
    }, [ersDetails, relatedXrefs, allSignatures, currentRouting]);

    useEffect(() => {

        if (multipleSignersResponse && !multipleSignersResponse.isFetching && multipleSignersResponse?.data) {
            if(!multipleSignersResponse?.data?.badges.includes(userInfo?.badge || "") && !isSuper){
                handleAddAlert({
                    severity: 'warning',
                    key: "Multiple Badge Validation Warning",
                    title: "You're not authorized to sign!",
                    message: `Your credentials don't match any of those entered in the ROASSIGN step.`
                })
            }
            else if(multipleSignersResponse?.data?.badges.includes(userInfo?.badge || "") && !isSuper ){
                const roAssignSig = signatures.find((sig) => sig.signature.routingType === ROASSIGN && isGoodSign(sig.signature))
                const leadTechSheet = roAssignSig?.oqesCollection.find(oqe => oqe.name === "PROCEDURE")?.value || ""
                const leadPosition = roAssignSig?.oqesCollection.find(oqe => oqe.name === "POSITION")?.value || ""

                const techSheetArray = leadTechSheet.split(" ");

                const formattedTechSheet = techSheetArray[0];
                const formattedPosition = leadPosition.charAt(0);//formatPosition(leadPosition)

                const payload: ValidateCpjPqsParameters = {
                    badge: userInfo?.badge || "",
                    leadtrade: "000",
                    qualidlist: [
                        {
                            qualid: formattedTechSheet,
                            attribute: "D", //P = Process and D = Procedure
                            position: formattedPosition
                        }
                    ]
                }

                dispatchPQSCheck(payload)
            }
        }

    }, [multipleSignersResponse])

    useEffect(()=> {
        if (currentRouting === BUDDYCHECK) { //P1 and P2
            if(userInfo && buddyCheckSameBadge(userInfo, signatures)){
                handleAddAlert({
                    severity: 'warning',
                    key: "Buddy Check Same Signer",
                    title: "You're not authorized to sign!",
                    message: `Buddy Check cannot be signed by the same person who signed for the FIT step.`
                })
            }

        }
    },[currentRouting, cpjSignaturesState])

    useEffect(() => {
        if(currentRouting){
            let n834routing = isN834InspectionRouting(currentRouting)
            let n811routing = isN811InspectionRouting(currentRouting)
            if(n834routing || n811routing){
                const procedure = n834routing ? "N834" : "N811"

                const payload: ValidateCpjPqsParameters = {
                    badge: userInfo?.badge || "",
                    leadtrade: "000",
                    qualidlist: [
                        {
                            qualid: procedure,
                            attribute: "D", //P = Process and D = Procedure
                        }
                    ]
                }

                dispatchPQSCheck(payload)

            }



        }




    }, [currentRouting])


    useEffect(() => {

        if (multipleSignersResponse && !multipleSignersResponse.isFetching && multipleSignersResponse?.data) {
            if(multipleSignersResponse?.data?.badges.includes(userInfo?.badge || "") && !isSuper){
                handleAddAlert({
                    severity: 'warning',
                    key: "Multiple Badge Validation Warning",
                    title: "You're not authorized to sign!",
                    message: `Your credentials don't match any of those entered in the ROASSIGN step.`
                })
            }
        }

    }, [multipleSignersResponse])

    useEffect(() => {

        if (numberOfF1LeadLayersResponse && !numberOfF1LeadLayersResponse.isFetching && numberOfLayers === 0 && currentRouting !== INITIAL_CPJ_ROUTING) {
            handleAddAlert({
                severity: 'warning',
                key: "Layer Retrieval Error",
                title: "This record can't be worked!",
                message: `Failed to get layers from level 1 xref. Please double check to make sure it has been signed through.`
            })

        }


    }, [numberOfLayers, numberOfF1LeadLayersResponse, currentRouting])

    useEffect(() => {

        if (relatedP1.length === 0 && relatedF1.length > 1 && currentRouting !== INITIAL_CPJ_ROUTING) {
            handleAddAlert({
                severity: 'warning',
                key: "Related F1 Retrieval Error",
                title: "This record can't be worked!",
                message: `There are multiple related F1 status level XREFs. Can not determine which to use.`
            })
        }


    }, [relatedXrefs, currentRouting])

    useEffect(() => {
        if (selectedSequence) setIsCurrentSequence(ersDetails?.sequence === selectedSequence)

        if (xref && selectedSequence && processType && processType !== PROCESS_TYPES.OTHER) {
            (async () => {
                try {
                    setIsSequenceLoading(true)
                    await dispatch(gatherAllProcessData({cancelTokenSource: null}, xref.toUpperCase(), selectedSequence, processType));
                    if(poly(processType)){
                        await dispatch(getStopLightStatus({cancelTokenSource: null}, xref, selectedSequence));
                        await dispatch(getThicknessSummary({cancelTokenSource: null}, xref, selectedSequence));
                        await dispatch(getERSShieldingPolyReq({cancelTokenSource: null}, xref, selectedSequence));
                    }
                } catch {

                } finally {
                    setIsSequenceLoading(false)
                }
            })()
        }

    }, [selectedSequence]);

    useEffect(() => {
        (async () => {
            if (xref) {
                try {
                    await dispatch(loadAllErsRelatedData({cancelTokenSource: null}, xref.toUpperCase()));
                    await dispatch(updateRecentErslist({cancelTokenSource: null}, xref.toUpperCase())).catch(Error);

                } catch (error) {

                    const alertDialogProps: AlertDialogProps = {
                        action: "Take me home",
                        onAction: () => nav(ROUTES.HOME),
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error",
                    };

                    const logEntry: Log  = {
                        username: userInfo?.givenname,
                        badge: userInfo?.badge,
                        comments: `Invalid Toolbar Entry: ${xref}`,
                        errorCode: ``
                    }
                    processErrorByCodeAndLog(dispatch, alertDialogProps, allErrorCodes, "XREF001", logEntry)

                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            }
        })()
    }, [xref]);

    useEffect(() => {
        (async () => {
            const isStructural = processType === PROCESS_TYPES.OTHER;
            if (!isStructural && ersDetails?.sequence && xref) {
                try {
                    // ERS
                    await dispatch(getAllCPJSignatures({cancelTokenSource: null}, xref.toUpperCase(), ersDetails.sequence));
                } catch (error) {
                    const title = "Signatures failed to load!";
                    handleAddAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
                }
            }
            // If it is structural or EDT routing, you already get the data from ErsDetails
        })()
    }, [ersDetails]);

    useEffect(() => {
        (async () => {
            if (processType && xref && processType !== PROCESS_TYPES.OTHER) {
                try {
                    await dispatch(getAttachments({cancelTokenSource: null}, xref.toUpperCase(), processType));
                } catch (error: any) {

                    if (error.response.status !== 404) {
                        const title = "Attachments failed to load!";
                        handleAddAlert({
                            key: title,
                            severity: "error",
                            title: title,
                            message: DEFAULT_ERROR_ALERT_MESSAGE
                        })
                    }
                }
            }
        })()
    }, [processType]);

    useEffect(() => {
        const title = "Historical View!";
        if (isCurrentSequence) {
            setAlerts(alerts.filter((alert: any) => alert.title !== title))
        } else {
            handleAddAlert({
                severity: 'info',
                key: title,
                title: title,
                message: "You are viewing a previous sequence of this record. " +
                    "Please be aware that interactions will be limited."
            })
        }
    }, [isCurrentSequence]);

    useEffect(() => {

        if(processType === PROCESS_TYPES.POLY && polyBayReqData && polyBayReqData?.polyInstallReq?.bayStatus !== "AP"){
            const isInitialized = (currentRouting !== INITIAL_CPJ_ROUTING)
            const title = isInitialized ? "This record can't be worked!" : "This record can't be initialized!"


            handleAddAlert({
                severity: 'warning',
                key: "Bay Status Error",
                title: title,
                message: `The Bay Status needs to be at AP in order to ${isInitialized ? 'continue working on' : 'initialize'} the record. Please contact NQCE for support.`
            })
        }

    }, [polyBayReqData, currentRouting]);

    useEffect(() => {
        //Only on POLY and LEAD XREFS if there are related XREFS with lower status level that are still not SOLD then add to alert stack. Notify user of error with a list of Unsat XREFs

        if((processType === PROCESS_TYPES.POLY || allLEADTypes(processType)) && currentRouting !== INITIAL_CPJ_ROUTING){

            if(relatedXrefResponse && !relatedXrefResponse.isFetching){
                if(relatedXrefData){
                    const unsatXrefs = getRelatedXREFsUNSAT(relatedXrefData.relatedXref || [], ersDetails)

                    if(unsatXrefs.length > 0){
                        const unsatDisplay = unsatXrefs.join(', ')

                        handleAddAlert({
                            severity: 'warning',
                            key: "Related Xrefs Error",
                            title: "This record can't be worked!",
                            message: `Prior shielding lines are not complete for bay(s): ${unsatDisplay}`
                        })
                    }
                }
                else{
                    handleAddAlert({
                        severity: 'error',
                        key: "Related Xrefs Retrieval Error",
                        title: "This record can't be worked!",
                        message: "There was a problem retrieving related XREFs. Please wait a few minutes and try refreshing this page. If this issue persists please contact Production Support at 860-433-LUNG (5864)."
                    })
                }
            }
        }

    }, [relatedXrefData, ersDetails, currentRouting]);

    //PMO-FLEXHOSE -798 - Validation checks if there is a NONWELD and NON WELD INSPECTION Sign
    useEffect(() => {
        if(isFlexHose(processType)&& currentRouting === "QA NQC REVIEW" && ersDetails?.sequence && xref){
            dispatch(getAllCPJSignatures({cancelTokenSource: null}, xref.toUpperCase(), ersDetails.sequence)).then((signatures)=>{
                const buildFlexHoseNonWeldValidSigns =  signatures.filter((s :any) => s.signature.signType === "S" && s.signature.kicked !== "K" && s.signature.routingType === "NONWELD");     
                const buildFlexHoseNonWeldInspectionValidSigns =  signatures.filter((s :any) => s.signature.signType === "S" && s.signature.kicked !== "K" && s.signature.routingType === "NON WELD INSPECTION");     
                
                if(buildFlexHoseNonWeldValidSigns?.length > 0  && buildFlexHoseNonWeldInspectionValidSigns?.length > 0){

                    let validationStringBuilder = "";

                    const latestNonWeld = buildFlexHoseNonWeldValidSigns.at(-1)
                    const nonWeldOQEs = latestNonWeld?.oqesCollection

                    const NW_L1Value = nonWeldOQEs.filter((oqe: any) => oqe?.name === "L1")[0]?.value
                    const NW_L2Value = nonWeldOQEs.filter((oqe: any) => oqe?.name === "L2")[0]?.value
                    const NW_F1Value = nonWeldOQEs.filter((oqe: any) => oqe?.name === "FL1")[0]?.value
                    const NW_F2Value = nonWeldOQEs.filter((oqe: any) => oqe?.name === "FL2")[0]?.value
                    const NW_mfrL1DateQTR = nonWeldOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L1")[0]?.value
                    const NW_mfrL1DateYear = nonWeldOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L1")[0]?.value
                    const NW_mfrL2DateQTR = nonWeldOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L2")[0]?.value
                    const NW_mfrL2DateYear = nonWeldOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L2")[0]?.value

                    const latestNonWeldInspection = buildFlexHoseNonWeldInspectionValidSigns.at(-1)
                    const nonWeldInspOQEs = latestNonWeldInspection?.oqesCollection

                    const NWI_L1Value = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "L1")[0]?.value
                    const NWI_L2Value = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "L2")[0]?.value
                    const NWI_F1Value = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "FL1")[0]?.value
                    const NWI_F2Value = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "FL2")[0]?.value
                    const NWI_mfrL1DateQTR = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L1")[0]?.value
                    const NWI_mfrL1DateYear = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L1")[0]?.value
                    const NWI_mfrL2DateQTR = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L2")[0]?.value
                    const NWI_mfrL2DateYear = nonWeldInspOQEs.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L2")[0]?.value

                    if(NW_L1Value !== " " && (NW_L1Value !== NWI_L1Value)){
                        validationStringBuilder = `L1 `
                    }
                    if(NW_L2Value !== " " && (NW_L2Value !== NWI_L2Value)){
                        validationStringBuilder = validationStringBuilder + `L2 `
                    }
                    if(NW_F1Value !== " " && (NW_F1Value !== NWI_F1Value)){
                        validationStringBuilder = validationStringBuilder + `FL1 `
                    }
                    if(NW_F2Value !== " " && (NW_F2Value !== NWI_F2Value)){
                        validationStringBuilder = validationStringBuilder + `FL2 `
                    }
                    if((NW_mfrL1DateQTR !== " " && NW_mfrL1DateQTR?.toUpperCase() !== "NA") && (NW_mfrL1DateQTR !== NWI_mfrL1DateQTR)){
                        validationStringBuilder = validationStringBuilder + `MQTR1 `
                    }
                    if((NW_mfrL1DateYear !== " " && NW_mfrL1DateYear?.toUpperCase() !== "NA" && NW_mfrL1DateYear?.toUpperCase() !== "N/A") && (NW_mfrL1DateYear !== NWI_mfrL1DateYear)){
                        validationStringBuilder = validationStringBuilder + `MYR1 `
                    }
                    if((NW_mfrL2DateQTR !== " " && NW_mfrL2DateQTR?.toUpperCase() !== "NA") && (NW_mfrL2DateQTR !== NWI_mfrL2DateQTR)){
                        validationStringBuilder = validationStringBuilder + `MQTR2 `
                    }
                    if((NW_mfrL2DateYear !== " " && NW_mfrL2DateYear?.toUpperCase() !== "NA"  && NW_mfrL2DateYear?.toUpperCase() !== "N/A") && (NW_mfrL2DateYear !== NWI_mfrL2DateYear)){
                        validationStringBuilder = validationStringBuilder + `MYR1 `
                    }
                    if(validationStringBuilder !== "" ){
                        handleAddAlert({
                            severity: 'warning',
                            key: "Flexhose OQEs check error",
                            title: "FLEXHOSE OQE Conflicts",
                            message: `OQE conflicts NONWELD vs NON WELD INSPECTION: ${validationStringBuilder}`
                        })
                    }
                }

            })
        }

    }, [ersDetails, currentRouting]);

    useEffect(() => {
        if (ersDetails) {
            switch (window.location.hash) {
                case Anchors.ROUTINGS:
                    setValue(LIST_OF_TABS.ROUTINGS);
                    break;
                case Anchors.SIGNATURES:
                    setValue(LIST_OF_TABS.SIGNATURES);
                    break;
                case Anchors.PROCEDURES:
                    setValue(LIST_OF_TABS.PROCEDURES);
                    break;
                case Anchors.ATTACHMENTS:
                    setValue(LIST_OF_TABS.ATTACHMENTS);
                    break;
                default:
                    setValue(0);
                    break;
            }

            const processType = getProcessType(ersDetails);

            if (window.location.hash === Anchors.PROCEDURES && processType === PROCESS_TYPES.POLY) {
                const alertDialogProps: AlertDialogProps = {
                    title: NO_PROCEDURES_TITLE,
                    message: NO_PROCEDURES_MESSAGE,
                    action: "Close",
                    onAction: () => {
                        window.history.replaceState("", "", loc.pathname);
                        setValue(0)
                    },
                    open: true,
                    onClose: handleCloseAlertDialog,
                    variant: "error"
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            }
        }
    }, [loc, ersDetails]);

    useEffect(() => {
        if (ersDetails) {
            switch (value) {
                case 1:
                    window.history.replaceState("", "", loc.pathname + Anchors.ROUTINGS);
                    break;
                case 2:
                    window.history.replaceState("", "", loc.pathname + Anchors.SIGNATURES);
                    break;
                case 3:
                    if (processType === PROCESS_TYPES.POLY) {

                        window.history.replaceState("", "", loc.pathname + Anchors.ATTACHMENTS)
                    } else {
                        window.history.replaceState("", "", loc.pathname + Anchors.PROCEDURES)
                    }
                    break;
                case 4:
                        window.history.replaceState("", "", loc.pathname + Anchors.ATTACHMENTS);
                    break;
                default:
                    window.history.replaceState("", "", loc.pathname);
                    break;
            }
            window.scrollTo(0, 0);
        }
    }, [value, ersDetails]);


    function dispatchPQSCheck(payload: ValidateCpjPqsParameters){

        const procedure = payload?.qualidlist[0]?.qualid
        const position = payload?.qualidlist[0]?.position

        dispatch(validateCpjPqs({forceRefresh: true, cancelTokenSource: null}, payload, !!position))
            .then((response: any) => {
                if(response?.isqualifiedoutput?.isqualifiedlist[0]?.isqualified == false){
                    handleAddAlert({
                        severity: 'warning',
                        key: "PQS Not Found Qualified or Error",
                        title: "You're not authorized to sign!",
                        message: `It appears that you don't have the proper qualifications in the Personnel Qualification System (PQS) for Procedure ${procedure}${position ? ` with Position ${position}.` : '.'}`
                    })
                }
            })
            .catch((e)=>{
                const errorResponse = e?.response?.data?.responseMsg || e?.message
                let title = ""
                let message = ""
                let error = false
                if(errorResponse === "null: BADGE ID NOT ON DATABASE."){
                    title = "You're not authorized to sign!"
                    message = `It appears that Badge Number ${userInfo?.badge} doesn't exist in the Personnel Qualification System (PQS). You won't be able to sign for this record until this issue is resolved.`
                }
                else{
                    title = "This record can't be worked!"
                    message = "There was a problem validating your credentials in the Personnel Qualification System (PQS). Please wait a few minutes and try refreshing this page. If this issue persists please contact Production Support at 860-433-LUNG (5864)."
                    error = true
                }

                handleAddAlert({
                    severity: error ? "error" : "warning",
                    key: "PQS Not Found Qualified or Error",
                    title: title,
                    message: message
                })

            })
    }

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (!isLoading && ersDetailsSelected && ersInfoData && selectedSequence ?
            <>
                {ersDetails ?
                    <PageHeader
                        title={Labels.VIEW_ERS_RECORD_TITLE}
                        toolbar={<ViewErsRecordToolbar
                            addAlert={handleAddAlert}
                            ersDetails={ersDetails}
                            isCurrentSequence={isCurrentSequence}
                            cpjSignaturesState={cpjSignaturesState}
                            selectedSequence={selectedSequence}
                            setSelectedSequence={setSelectedSequence}/>}
                    />
                    :
                    null}
                <ReworkDrawer/>
                <EditorialDrawer/>
                {ersDetailsSelected ?
                    <ErsRecordDetailsCard processType={processType} seq={selectedSequence} ersInfoData={ersInfoData}
                                          isCurrentSequence={isCurrentSequence}
                                          ersDetails={ersDetailsSelected}/> : null}
                {isMobile ? <BottomNavigationContainer elevation={3}>
                        <BottomNavigation sx={{
                            "& .MuiBottomNavigationAction-label" :{
                                whiteSpace: "nowrap",
                                width: "100%",
                                textOverflow: "ellipsis",
                                overflow: "hidden"
                            }
                        }}  value={value} onChange={handleChange}>
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_INFORMATION}
                                value={0}
                                icon={<InfoOutlined/>}
                            />
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_ROUTINGS}
                                value={1}
                                icon={<ListAltOutlined/>}
                            />
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_SIGNATURES}
                                value={2}
                                icon={<BorderColorOutlinedIcon/>}
                            />
                            {!poly(processType) ?
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_PROCEDURES}
                                value={3}
                                icon={<ContentPasteOutlined/>}
                            />: undefined}
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_ATTACHMENTS}
                                value={4}
                                icon={<AttachFileOutlined/>}
                            />
                        </BottomNavigation>
                    </BottomNavigationContainer>
                    :
                    <Box sx={{borderBottom: 1, borderColor: 'divider', mb: "1.5rem"}}>
                        <Tabs variant="scrollable" value={value} onChange={handleChange}>
                            <Tab icon={<InfoOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_INFORMATION} {...a11yProps(0)} />
                            <Tab icon={<ListAltOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_ROUTINGS} {...a11yProps(1)} />
                            <Tab icon={<BorderColorOutlinedIcon/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_SIGNATURES} {...a11yProps(2)} />
                            {processType !== PROCESS_TYPES.POLY ?
                                <Tab icon={<ContentPasteOutlined/>} iconPosition="start"
                                     label={Labels.VIEW_ERS_RECORD_PROCEDURES} {...a11yProps(3)} /> : undefined}
                            <Tab icon={<AttachFileOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_ATTACHMENTS} {...a11yProps(4)} />
                        </Tabs>
                    </Box>
                }
                <TabPanel value={value} index={0}>
                    <InformationContent
                        ersDetails={ersDetailsSelected}
                        selectedSequence={selectedSequence}
                        isCurrentSequence={isCurrentSequence}
                    />
                </TabPanel>
                <TabPanel value={value} index={1}>
                    <RoutingsContent ersDetails={ersDetailsSelected}
                                     isCurrentSequence={isCurrentSequence}
                                     selectedSequence={selectedSequence}
                                     isSequenceLoading={isSequenceLoading}
                    />
                </TabPanel>
                <TabPanel value={value} index={2}>
                    <SignaturesContent isResponsive={true} xref={xref || ""} xrefSequence={selectedSequence}/>
                </TabPanel>
                <TabPanel value={value} index={3}>
                    {processType === PROCESS_TYPES.POLY ?
                        <AttachmentsContent ersDetails={ersDetailsSelected} selectedSequence={selectedSequence} processType={processType}/> :
                        <ProceduresContent ersDetails={ersDetailsSelected} selectedSequence={selectedSequence}
                                           isCurrentSequence={isCurrentSequence}/>}
                </TabPanel>
                <TabPanel value={value} index={4}>
                    <AttachmentsContent selectedSequence={selectedSequence} processType={processType}
                                        ersDetails={ersDetailsSelected}/>
                </TabPanel>
            </>
            :
            <ViewErsRecordSkeleton/>
    );
}