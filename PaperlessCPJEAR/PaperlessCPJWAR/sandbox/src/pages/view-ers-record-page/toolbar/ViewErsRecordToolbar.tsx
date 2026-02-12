import {ThemeProviderContext} from "@d604/origin-ui";
import {
    ArrowDropDown,
    DriveFileRenameOutlineOutlined,
    Favorite,
    FavoriteBorder,
    MoreVert,
    Restore
} from '@mui/icons-material';
import {
    Button,
    Checkbox,
    Chip,
    Divider,
    Grid,
    Icon,
    IconButton,
    Menu,
    MenuItem,
    styled,
    Tooltip,
    useTheme
} from '@mui/material';
import React, {useContext, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {
    AUTHORIZATION_TABLE_WP_VALIDATION,
    BUDDYCHECK,
    COMPLM,
    DEFAULT_ERROR_ALERT_MESSAGE,
    Drawers,
    FINAL_CPJ_ROUTING,
    INITIAL_CPJ_ROUTING,
    JFP1,
    JFP2, P1_CONSUMABLE_INSERT,
    P1_FILE_RT_FILM_PACKS, P2_FIT, P2_RECORDS_REVIEW, P2_REFIT, P2_TACK, PROCESS_TYPES
} from "../../../constants/Strings";
import {MapRoutes, ROUTES} from "../../../constants/Urls";
import {PrintPDFReport} from "../../../pdfReports/PrintPDFReport";
import {
    getCornerStoneExpired,
    getERSDetails,
    getERSInfo,
    getERSOverallData, getERSShieldingLeadReq, getERSShieldingPolyReq,
    getRequiredValidations,
    searchXREFsByHullOrSystemTypeOrLeadTrade,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen, updateCpjTestConsumable,
    updateFavoriteErslist
} from '../../../redux/actions';
import {
    selectCornerStoneExpired,
    selectCPJSignatures,
    selectCutChitDrawerOpenState,
    selectEditorialDrawerOpenState,
    selectErsDetails,
    selectErsInfo,
    selectERSOverallSeqData,
    selectErsPolyInstallRequirements,
    selectErsRelatedShielding,
    selectHullOrSystemTypeOrLeadTradeSearchRequest,
    selectMyInfo,
    selectNumberOfLayers,
    selectOverrides,
    selectPermissions,
    selectPreferences,
    selectProcessData,
    selectRequiredValidations,
    selectReworkDrawerOpenState,
    selectSignDrawerState,
    selectUpdateWelderQualRequest,
    selectValidateCpjPqsRequest,
    selectValidateMultipleSignersRequest
} from "../../../redux/selectors";
import {DispatchType, RootState} from '../../../redux/store';
import getProcessType, {
    allLEADTypes,
    checkForBadgeMismatchCorrective, filterComments,
    getCurrentRouting,
    getRelatedXREFsUNSAT
} from "../../../utils/ers";
import {AppContext} from '../../../utils/LayoutWrapper';
import {allCPJ, isFlexHose, isStructural, paperlessProcessType, poly, polyOrLead} from "../../../utils/processTypeChecks";
import SignRoutingStepDrawer from "../signatures/SignRoutingStepDrawer";
import {ConvertToDesktop} from "./adminActions/ConvertToDesktop";
import {InitializeXREF} from "./adminActions/InitializeXREF";
import {CutChitDrawer} from "./drawer/CutChitDrawer";
import {ViewErsRecordToolbarProps} from './ViewErsRecordToolbarProps';
import ThemedLink from "../../../components/custom-components/ThemedLink";
import {ExpiredCornerStone} from "../../../model/internal/Validations";
import {Override} from "../../../model/internal/Miscellaneous";
import {RelatedXref, SignatureWithOQESAndFiller} from "../../../model";
import {buddyCheckSameBadge, findPendingSigns} from "../signatures/utils";
import {getPQSErrors, pqsRoutingValidationRequired} from "../signatures/validations/PQSChecks";
import {cornerStoneValidationRequired} from "../signatures/validations/CornerstoneChecks";
import {
    getRequiredValidationForWeldProcedures,
    getWeldProceduresQualificationErrors
} from "../signatures/validations/WeldProcedureChecks";
import {getRelatedXREFAndSeqAtStatusLevel} from "../signatures/helpers";
import {isN811InspectionRouting, isN834InspectionRouting} from "../../../utils/signatures";
import { FlexHoseReport } from "../../../components/flexHoseReports/FlexHoseReport";
import { SystemTypeAndLeadTradeSearchResultsState } from "../../../model/ers/ErsSearch";
import FlexHoseDialog from "../../../components/flexHoseReports/FlexHoseDialog";

const IconWrapper = styled(Icon)(({theme}) => ({
    color: theme.palette.text.secondary,
}));

export function ViewErsRecordToolbar(props: ViewErsRecordToolbarProps) {

    const loc = useLocation()
    const theme = useTheme();
    const nav = useNavigate();
    let {xref} = useParams();
    const dispatch: DispatchType = useDispatch();
    const {handleAddAlert} = useContext(AppContext);

    const {ersDetails, setSelectedSequence, cpjSignaturesState, selectedSequence, isCurrentSequence} = props;
    const processType = getProcessType(ersDetails);
    const isStructural = processType === PROCESS_TYPES.OTHER;
    const processData = useSelector(
        (state: RootState) => selectProcessData(state, ersDetails.xref, ersDetails.sequence, processType)
    )?.data;

    const currentRouting = getCurrentRouting(processType, processData, ersDetails) || '';

    const {isMobile} = useContext(ThemeProviderContext)
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
    const ersInfo = useSelector((state: RootState) => selectErsInfo(state, xref || "", selectedSequence))?.data;
    const preferencesData = useSelector((state: RootState) => selectPreferences(state)).data;
    const permissions = useSelector((state: RootState) => selectPermissions(state, processType))?.data;

    const isSuperUser = !!(permissions?.isSuperUser === "Y")
    const isAuthorizedForCutChit = !!(permissions?.isAuthorizedForCutChit === "Y")

    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [printReport, setPrintReport] = useState(false);
    const [flexReport, setFlexReport] = useState(false);   //PMO-798 - Flex Hoses
    const [initializeXREF, setInitializeXREF] = useState(false);
    const [disableInitializeXREF, setDisableInitializeXREF] = useState(false);
    const [convertToDesktop, setConvertToDesktop] = useState(false);
    const [disableConvertToDesktop, setShowConvertToDesktop] = useState(false);
    const favoriteERS = preferencesData?.favoritesErs || [];
    // const userBadge = "107885"  //Test badge with many expired courses
    // const userBadge = "153226"  //cluzzi, is not pqs qualified
    // const userBadge = "150485"  //jdugas, 
    // const userBadge = "137847"  //ortiz out of date training, 
    // const userBadge = "149387"  //not qualified, 
    const userBadge = userData?.badge || "";

    // needed to add call to get ers details without sequence here
    const selectErsDetailsByXrefOnly = useSelector((state: RootState) => selectErsDetails(state, xref || ""))?.data;

    const selectedSequenceString = selectErsDetailsByXrefOnly?.sequence || "01"

    const sequences: string[] = (() => {
        return [...Array(+selectedSequenceString).keys()].map((k) => (k + 1).toString().padStart(2, '0')).reverse();
    })();

    const reworkDrawerOpen = useSelector((state: RootState) => selectReworkDrawerOpenState(state));
    const editorialDrawerOpen = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const cutChitDrawerOpen = useSelector((state: RootState) => selectCutChitDrawerOpenState(state));
    const signDrawerOpen = useSelector((state: RootState) => selectSignDrawerState(state));
    const requiredValidations = useSelector((state: RootState) => selectRequiredValidations(state, processType, currentRouting));
    const cornerStoneExpired = useSelector((state: RootState) => selectCornerStoneExpired(state, userBadge));
    const [expiredTraining, setExpiredTraining] = useState(false);
    const [pqsTraining, setPqsTraining] = useState(false);
    const [weldProceduresNotQualified, setWeldProceduresNotQualified] = useState(false);
    const numberOfLayers = useSelector((state: RootState) => selectNumberOfLayers(state))
    const relatedXrefsReponse = useSelector((state: RootState) => selectErsRelatedShielding(state, xref || ''));
    const relatedXrefs: RelatedXref[] = relatedXrefsReponse?.data?.relatedXref || [];
    const relatedF1 = getRelatedXREFAndSeqAtStatusLevel('F1', relatedXrefs);
    const relatedP1 = getRelatedXREFAndSeqAtStatusLevel('P1', relatedXrefs);

    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref || ''));
    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
    const signatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails.sequence);
    const routingPendingSign = findPendingSigns(signatures, currentRouting)
    const correctiveSign = signatures && routingPendingSign.length > 0 ? true : false;
    const disableCutChit = correctiveSign

    const overridesState = useSelector((state: RootState) => selectOverrides(state, xref || "", ersDetails.sequence, processType));
    const overrides: Override[] | null = overridesState?.data;

    const polyBayReqsResponse = useSelector((state: RootState) => selectErsPolyInstallRequirements(state, xref || "", selectedSequence));
    const polyBayReqData = polyBayReqsResponse?.data

    const isBadgeMismatchCorrective = correctiveSign && checkForBadgeMismatchCorrective(isSuperUser, routingPendingSign, userData, currentRouting, overrides || [])

    const overallSeqData = useSelector((state: RootState) => selectERSOverallSeqData(state, xref || ''))?.data;
    const pqsErrorsRequest = useSelector((state: RootState) => selectValidateCpjPqsRequest(state, userBadge, "000", false));
    const pqsErrorsRequestWithPosition = useSelector((state: RootState) => selectValidateCpjPqsRequest(state, userBadge, "000", true));
    const welderQualErrorsRequest = useSelector((state: RootState) => selectUpdateWelderQualRequest(state));

    const multipleSignersResponse = useSelector((state: RootState) => selectValidateMultipleSignersRequest(state, xref || '', selectedSequence || '', processType, currentRouting || "", userBadge));

    useEffect(() => {
        if(permissions && overrides && isBadgeMismatchCorrective){
            handleAddAlert({
                key: "CorrectiveMismatch",
                severity: "warning",
                title: "You're not authorized to sign!",
                message: "This record requires a Corrective Sign. Only the person who originally signed for the Routing is authorized to resign it."
            });
        }
    }, [isBadgeMismatchCorrective, permissions, overrides]);

    useEffect(() => {
        if (ersInfo && checkDisableConvertToDesktopStates()) {
            setShowConvertToDesktop(true);
        }

        if (ersInfo && checkDisableInitializeXREFStates()) {
            setDisableInitializeXREF(true);
        }
    }, [initializeXREF, convertToDesktop, ersInfo]);

    useEffect(() => {
        (async () => {
            if (xref && processType !== PROCESS_TYPES.OTHER) {
                try {
                    await dispatch(getERSOverallData({cancelTokenSource: null}, xref.toUpperCase()));
                } catch (error) {
                }
            }
        })();
    }, [xref, dispatch, processType]);

    useEffect(() => {
        (async () => {
            if (processType && currentRouting && (allCPJ(processType) || polyOrLead(processType))) {
                try {
                    await dispatch(getRequiredValidations({ cancelTokenSource: null }, processType, currentRouting));
                } catch (error) {
                }
            }
        })();
    }, [processType, currentRouting, dispatch]);

    useEffect(() => {
        (async () => {
            if (userBadge && requiredValidations?.data) {

                if (pqsRoutingValidationRequired(requiredValidations?.data)) {  //AUTHORIZATION table has PQS and pqsQualList for this routing

                    let pqsError = false;
                    let warningMessage: string | JSX.Element = "There was an error validating against badge " + userBadge + " in PQS.  You won't be able to sign this record."

                    let isServiceFailure = false

                    try {
                        const errorMessage = await getPQSErrors(userBadge, requiredValidations?.data,  dispatch);

                        if (errorMessage) { //Only show the PQS warning alert if errorMessages were returned.
                            pqsError = true;
                            if (errorMessage === "null: BADGE ID NOT ON DATABASE.") {
                                warningMessage = <div style={{ display: 'flex' }}> It appears that&nbsp;<strong>Badge Number {userBadge} </strong>&nbsp;doesn't exist in the Personnel Qualification System (PQS). You won't be able to sign for this record until this issue is resolved.</div >
                            }
                            else if (errorMessage === "Service Failure"){
                                isServiceFailure = true
                                warningMessage = "There was a problem validating your credentials in the Personnel Qualification System (PQS). Please wait a few minutes and try refreshing this page. If this issue persists please contact Production Support at 860-433-LUNG (5864)."
                            }
                            else{

                                warningMessage = <div style={{ display: 'flex' }}>{errorMessage}</div>
                            }
                        }

                    } catch (error) {
                        pqsError = true;
                    } finally {
                        if (pqsError) {
                            isSuperUser ? setPqsTraining(false) : setPqsTraining(true)

                            handleAddAlert({
                                key: "PQS",
                                severity: isServiceFailure ? "error" : "warning",
                                title: isServiceFailure? "This record can't be worked!" : "You're not authorized to sign!",
                                message: warningMessage
                            });
                        }
                    }
                }
            }
        })()

    }, [userBadge, requiredValidations, dispatch]);

    //Welder Procedure Qualified for all or selected  tech sheets and rev
    useEffect(() => {
        (async () => {
            if (userBadge && requiredValidations?.data) {

                let allProcedures = false  // Default case for REFIT_TECH_SHEET_QUALIFIED,  SELECTED_TECH_SHEET_QUALIFIED, ROOT_CORRECTED_TECH_SHEET_QUALIFIED

                //AUTHORIZATION table for WPs can be REFIT_TECH_SHEET_QUALIFIED,  SELECTED_TECH_SHEET_QUALIFIED, ROOT_CORRECTED_TECH_SHEET_QUALIFIED,  ALL_SELECTABLE_TECH_SHEET_QUALIFIED
                const wpValidationType = getRequiredValidationForWeldProcedures(requiredValidations?.data)

                //If no matches found in DB then wpValidationType is undefined and skip checks
                if (wpValidationType) {
                    allProcedures = (wpValidationType === AUTHORIZATION_TABLE_WP_VALIDATION.ALL_SELECTABLE_TECH_SHEET_QUALIFIED)

                    let warningMessage: string | JSX.Element

                    const errorMessage = await getWeldProceduresQualificationErrors(dispatch, userBadge, ersDetails, allProcedures);
                    if (errorMessage?.length > 0) {
                        isSuperUser ? setWeldProceduresNotQualified(false) : setWeldProceduresNotQualified(true)
                        warningMessage = errorMessage;
                        handleAddAlert({
                            key: "WPS",
                            severity: "warning",
                            title: "You're not authorized to sign!",
                            message: warningMessage
                        });
                    }
                }
            }
        })()

    }, [userBadge, requiredValidations, dispatch]);

    useEffect(() => {
        (async () => {
            //updated this code to only call the cornerstone service when the VALIDATION_CHECKS column from the AUTHORIZATION table actually calls for it
            //pass in blank for overrides because at this point we just want to hit the service, not check for if we should override yet
            if (requiredValidations?.data && cornerStoneValidationRequired(requiredValidations?.data, userBadge, currentRouting,  [])) {
                try {
                    dispatch(getCornerStoneExpired({cancelTokenSource: null}, userBadge));
                } catch (error) {

                }
            }
        })()

    }, [userBadge, currentRouting, dispatch, requiredValidations]);

    useEffect(() => {

        if (requiredValidations?.data && cornerStoneExpired?.data && overrides) {


            if (cornerStoneValidationRequired(requiredValidations?.data, userBadge, currentRouting, overrides || [])) {
                // Added the isArray check because when the service fails it returns a string. in that case we default to an empty array
                const expiredCornerStoneTrainings: ExpiredCornerStone[] = Array.isArray(cornerStoneExpired.data) ? cornerStoneExpired.data : [];

                // PMO-1184 Drop 3 CGOLDM-2727 we are now filtering these cornerstone expired courses down based on process type & routing type
                // if we are on FIT or REFIT we need to check against specific courses E176042, E176043, E176044, and E166280
                // if any of these are expired it is a hardstop error for the user
                // 2/11/26 - Added 2 more courses to this check per JT. A000657 – Nuclear Piping Training - QP.A000798 – Pipefitter Nuclear (NTT).
                if ((processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) && (currentRouting === P2_FIT || currentRouting === P2_REFIT)) { //FOR P2 as well as P1

                    const expiredFitRefitCourses = expiredCornerStoneTrainings.filter(s => s.id.courseCode === "E176042" || s.id.courseCode === "E176043" || s.id.courseCode === "E176044" || s.id.courseCode === "E166280" || s.id.courseCode === "A000657" || s.id.courseCode === "A000798");

                    if (expiredFitRefitCourses.length > 0) {
                        let errorMessage = "It appears that some of your training needs attention.  ";

                        setExpiredTraining(true);

                        const errorMessageComponent: JSX.Element = (
                            <>
                                {errorMessage}
                                <ThemedLink
                                    onClick={() => nav(MapRoutes.CORNERSTONE_TRAINING_REVIEW(ersDetails.xref))}
                                    linkMessage={"Learn More"}
                                    href={MapRoutes.CORNERSTONE_TRAINING_REVIEW(ersDetails.xref)}
                                />
                            </>
                        );
                        handleAddAlert({
                            key: "Cornerstone",
                            severity: "error",
                            title: "Cornerstone Training Expired or Incomplete!",
                            message: errorMessageComponent
                        });
                    }
                }
            }
        }
    }, [cornerStoneExpired, xref, overridesState]);


    const handleEllipseClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setEllipseAnchorEl(event.currentTarget);
    };

    const handleEllipseClose = () => {
        setEllipseAnchorEl(null);
    };

    const handleChipClick = (event: React.MouseEvent<HTMLDivElement>) => {
        setMenuAnchorEl(event.currentTarget);
    };

    function handleMenuClose() {
        setMenuAnchorEl(null);
    }

    function handleMenuItemClick(sequence: string) {
        setMenuAnchorEl(null);
        (async () => {
            try {
                await dispatch(getERSInfo({cancelTokenSource: null}, ersDetails.xref.toUpperCase(), sequence));
                await dispatch(getERSDetails({cancelTokenSource: null}, ersDetails.xref.toUpperCase(), sequence));

                
                if(poly(processType)){
                    await dispatch(getERSShieldingPolyReq({cancelTokenSource: null}, ersDetails.xref.toUpperCase(), sequence));
                }
                
                if(allLEADTypes(processType)){
                    await dispatch(getERSShieldingLeadReq({cancelTokenSource: null}, ersDetails.xref.toUpperCase(), sequence));
                }

                setSelectedSequence(sequence);
            } catch (error) {
                const title = 'Sequence failed to load!';
                handleAddAlert({key: title, severity: 'error', title: title, message: DEFAULT_ERROR_ALERT_MESSAGE});
            }
        })();
    }

    function handleFavoriteClick() {
        dispatch(updateFavoriteErslist({cancelTokenSource: null}, ersDetails.xref));
    }

    function handlePrintReportClick() {
        handleEllipseClose();
        setPrintReport(true);
    }

    //PMO-798 - FLEXHOSEF
    function handleFlexReportClick() {
        handleEllipseClose();
        setFlexReport(true);
    }

    function handleCutChitClick() {
        handleEllipseClose();
        if (reworkDrawerOpen || editorialDrawerOpen || signDrawerOpen) {
            dispatch(setIncomingDrawer(Drawers.CUT_CHIT));
        } else {
            dispatch(setCutChitDrawerOpen(true));
        }
    }

    function handleInitializeJointClick() {
        handleEllipseClose();
        setInitializeXREF(true);
    }

    function handleConvertToDesktopClick() {
        handleEllipseClose();
        setConvertToDesktop(true);
    }

    function handleManageOverridesClick() {
        xref && nav(ROUTES.MANAGE_OVERRIDES_FUNC(xref));
    }

    function handleSignRecordClick() {

        if((processType === PROCESS_TYPES.P1 && currentRouting === P1_CONSUMABLE_INSERT) || (processType === PROCESS_TYPES.P2 && (currentRouting === P2_FIT || currentRouting === P2_TACK))){
            retrieveConsumableInsertValuesForWeldProc()
        }

        if (reworkDrawerOpen || editorialDrawerOpen || cutChitDrawerOpen) {
            dispatch(setIncomingDrawer(Drawers.SIGN));
        } else {
            dispatch(setSignDrawerOpen(true));
        }
    }

    function retrieveConsumableInsertValuesForWeldProc(){
        let weldProcs = currentRouting === P2_TACK ? ersDetails?.weldProcs?.filter(weldProcedure => (weldProcedure.wp_selected === "S" || weldProcedure.wp_selected === "M")) : ersDetails.weldProcs

        if(weldProcs?.length){
            weldProcs.forEach((proc) => {
                dispatch(updateCpjTestConsumable({ cancelTokenSource: null }, {weldtechsheet: proc.wp_tech_sht?.trim(), weldrev: proc.wp_revision?.trim()})).catch(Error)
            })
        }
    }

    const canUserSignRecord = useMemo(() => {
        // const currentRouting = getCurrentRouting(processType, processData, ersDetails);
        const cpjStatusTrimmed = ersInfo?.cpjStatus?.trim();
        const ersStatusTrimmed = ersInfo?.soStatus?.trim();
        const nextJobTrimmed = ersInfo?.nextJob?.trim();

        if(!paperlessProcessType(processType)){
            return true
        }
        else{
            if (
                // first thing we check on: if we have not yet grabbed our required validations, keep the button disabled, this gets around the issue where
                // we saw the sign button being enabled before it needed to be disabled, giving the user a second or 2 window to bypass and click it
                (!requiredValidations || (requiredValidations && requiredValidations.isFetching)) ||
                isBadgeMismatchCorrective ||
                expiredTraining || pqsTraining || weldProceduresNotQualified ||
                (overridesState && overridesState.isFetching) ||
                (pqsErrorsRequest && pqsErrorsRequest.isFetching) ||
                (pqsErrorsRequestWithPosition && pqsErrorsRequestWithPosition.isFetching) ||
                (cornerStoneExpired && cornerStoneExpired.isFetching) ||
                (welderQualErrorsRequest && welderQualErrorsRequest.isFetching) ||
                currentRouting === INITIAL_CPJ_ROUTING ||
                currentRouting === FINAL_CPJ_ROUTING ||
                (cpjStatusTrimmed === 'SOLD' && ((processType === PROCESS_TYPES.P1 && currentRouting !== P1_FILE_RT_FILM_PACKS) || (processType === PROCESS_TYPES.P2 && currentRouting !== P2_RECORDS_REVIEW))) || // for p1 even with status sold we need to be able to sign on file rt film packs
                (ersStatusTrimmed === 'SOLD' && ((processType === PROCESS_TYPES.P1 && currentRouting !== P1_FILE_RT_FILM_PACKS) || (processType === PROCESS_TYPES.P2 && currentRouting !== P2_RECORDS_REVIEW))) || // and for p2 we need to be able to sign on sold for records review
                cpjStatusTrimmed === INITIAL_CPJ_ROUTING ||
                nextJobTrimmed === JFP1 ||
                nextJobTrimmed === JFP2 ||
                nextJobTrimmed === COMPLM
            ) {
                return false;
            }

            return true;
        }
    }, [ersInfo, currentRouting, expiredTraining, pqsTraining, weldProceduresNotQualified, isBadgeMismatchCorrective, cornerStoneExpired, pqsErrorsRequest, processType, welderQualErrorsRequest, overridesState, requiredValidations])

    const SequenceMenuItems = () => {
        const SequenceMenuItemContent = (sequence: string) => (
            <div style={{display: 'flex', gap: '.5rem'}}>
                <IconWrapper children={<Restore/>}/>
                {`Sequence ${sequence}`}
            </div>
        );

        return sequences.map((sequence: string) => {
            return (
                <MenuItem key={sequence} selected={sequence === selectedSequence}
                          onClick={() => handleMenuItemClick(sequence)}>
                    {SequenceMenuItemContent(sequence)}
                </MenuItem>
            );
        });
    };

    const checkDisableInitializeXREFStates = () => {
        if (!paperlessProcessType(processType)) {
            return true;
        }

        if(processType === PROCESS_TYPES.POLY && polyBayReqData?.polyInstallReq?.bayStatus !== "AP"){
            return true
        }

        const cpjStatusT = ersInfo?.cpjStatus.trim();

        return (cpjStatusT !== INITIAL_CPJ_ROUTING && currentRouting !== INITIAL_CPJ_ROUTING) ||  !isCurrentSequence; //disable conditions
    };

    const checkDisableConvertToDesktopStates = () => {

        let disableOption = false

        const existingCPJSiganturesSize = cpjSignaturesState?.data?.length

        //Disable if Structural or if we have any cpj signatures already.
        if (!paperlessProcessType(processType)) {
            disableOption = true;
        }
        else{
            const filteredComments = filterComments(ersDetails, overallSeqData || [])
            if(existingCPJSiganturesSize && filteredComments){
                if(existingCPJSiganturesSize > 0 || filteredComments.length > 0){
                    disableOption = true
                }
            }
        }


        const nextJobT = ersDetails?.nextJob?.trim();

        disableOption =  (!isSuperUser || nextJobT === 'JFP1' || nextJobT === 'JFP2' || nextJobT === 'NONWELD' || nextJobT === '' || !isCurrentSequence) || disableOption;

        if(!disableOption){
            if((poly(processType)|| allLEADTypes(processType)) && ersDetails.sequence !== "01"){
                disableOption = true
            }
        }

        return disableOption
    };

    const isSignButtonDisabled = () => {

        if(!isCurrentSequence || !canUserSignRecord){
            return true
        }

        if(processType === PROCESS_TYPES.POLY && (polyBayReqData?.polyInstallReq?.bayStatus !== "AP" || polyBayReqsResponse.isFetching)){
            return true
        }

        if(processType === PROCESS_TYPES.POLY || allLEADTypes(processType)){
            if(relatedXrefsReponse?.data){
                const unsatXrefs = getRelatedXREFsUNSAT(relatedXrefs, ersDetails)

                if(unsatXrefs.length > 0 || relatedXrefsReponse.isFetching){
                    return true
                }
            }
            else if(!isSuperUser){ // if we failed to retrieve the related xrefs, disable sign button for regular users
                return true
            }
        }

        if(processType === PROCESS_TYPES.LEADL3 && (numberOfLayers === 0 || (relatedP1.length === 0 && relatedF1.length > 1)) && currentRouting !== INITIAL_CPJ_ROUTING){
            return true
        }

        if (multipleSignersResponse && !multipleSignersResponse.isFetching && multipleSignersResponse?.data) {
            if(!multipleSignersResponse?.data?.badges.includes(userBadge || "") && !isSuperUser){
                return true
            }else if(multipleSignersResponse?.data?.badges.includes(userBadge || "") && !isSuperUser ){
                if(pqsErrorsRequestWithPosition && !pqsErrorsRequestWithPosition.isFetching){
                    const pqsData = pqsErrorsRequestWithPosition?.data
                    const error = pqsErrorsRequestWithPosition?.error
                    if(pqsData?.isqualifiedoutput?.isqualifiedlist[0]?.isqualified == false){
                        return true
                    }
                    else if(error){
                        return true
                    }
                }
            }
        }

        let n834routing = isN834InspectionRouting(currentRouting)
        let n811routing = isN811InspectionRouting(currentRouting)
        if((n834routing || n811routing) && !isSuperUser){
            if(pqsErrorsRequest && !pqsErrorsRequest.isFetching){
                const pqsData = pqsErrorsRequest?.data
                const error = pqsErrorsRequest?.error
                if(pqsData?.isqualifiedoutput?.isqualifiedlist[0]?.isqualified == false){
                    return true
                }
                else if(error){
                    return true
                }
            }
        }

        if(currentRouting === BUDDYCHECK && userData && buddyCheckSameBadge(userData, signatures) && !isSuperUser){
            return true
        }

        return false
    }

    return (
        <>
            <PrintPDFReport printReport={printReport} ersDetails={ersDetails} isStructural={isStructural} setPrintReport={setPrintReport}/>
            <FlexHoseDialog isOpen={flexReport} setIsOpen={setFlexReport}  ersDetails={ersDetails} isStructural={isStructural} />
            <CutChitDrawer ersDetails={ersDetails}/>
            <InitializeXREF initializeXREF={initializeXREF} ersDetails={ersDetails}
                            setInitializeXREF={setInitializeXREF}/>
            <ConvertToDesktop open={convertToDesktop} ersDetails={ersDetails}
                              setConvertToDesktop={setConvertToDesktop}/>
            <Grid item style={{display: 'flex', gap: '.5rem', alignItems: 'center'}}>
                {signDrawerOpen && <SignRoutingStepDrawer/>}
                {!isMobile &&
                <>
                        <Chip
                            label={`Sequence ${selectedSequence}`}
                            onClick={handleChipClick}
                            icon={<Restore/>}
                            onDelete={handleChipClick}
                            deleteIcon={<ArrowDropDown/>}
                            variant="outlined"
                        />
                    <Menu
                        style={{minWidth: '8.875rem'}}
                        anchorEl={menuAnchorEl}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        open={Boolean(menuAnchorEl)}
                        onClose={handleMenuClose}
                    >
                        {SequenceMenuItems()}
                    </Menu>
                </>
                }
                <Tooltip title={"Favorite"}>
                    <span>
                        <Checkbox
                            checked={favoriteERS.findIndex(ers => ers.xref === ersDetails.xref) !== -1}
                            onClick={handleFavoriteClick}
                            icon={<FavoriteBorder/>}
                            color={"error"}
                            checkedIcon={<Favorite/>}
                        />
                    </span>
                </Tooltip>
                <Divider orientation={'vertical'} variant={'middle'} flexItem/>
                <Tooltip title={"More"}>
                    <span>
                        <IconButton onClick={handleEllipseClick}>
                            <MoreVert/>
                        </IconButton>
                    </span>
                </Tooltip>
                <Menu
                    style={{minWidth: '8.875rem'}}
                    anchorEl={menuAnchorEl}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    open={Boolean(menuAnchorEl)}
                    onClose={handleMenuClose}
                >
                    {SequenceMenuItems()}
                </Menu>
                <Menu
                    id={''}
                    anchorEl={ellipseAnchorEl}
                    open={Boolean(ellipseAnchorEl)}
                    onClose={handleEllipseClose}
                    MenuListProps={{
                        'aria-labelledby': 'basic-button',
                    }}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                >
                    {isMobile &&  (
                        <div>
                            {SequenceMenuItems()}
                            <Divider/>
                        </div>
                    )}


                        <MenuItem onClick={handlePrintReportClick}>Print Report</MenuItem>
                        {isFlexHose(processType) && <MenuItem onClick={handleFlexReportClick}>Technical Review Report</MenuItem>}  
                    <Divider/>

                    {((isSuperUser || isAuthorizedForCutChit) || isStructural) &&
                        <>
                    <MenuItem disabled={disableCutChit} onClick={handleCutChitClick}>Cut Chit...</MenuItem>
                        <Divider/>
                        </>
                        }


                    <MenuItem disabled={disableInitializeXREF} onClick={handleInitializeJointClick}>
                        Initialize Joint
                    </MenuItem>
                    <MenuItem disabled={disableConvertToDesktop} onClick={handleConvertToDesktopClick}>
                        Convert to Desktop
                    </MenuItem>
                    {!isStructural && <Divider/>}
                    {!isStructural &&
                    <MenuItem onClick={handleManageOverridesClick}>Manage Overrides...</MenuItem>}
                </Menu>
            </Grid>
            <Grid item xs={isMobile ? 12 : undefined} style={{ paddingLeft: isMobile ? '' : '.5rem', paddingTop: isMobile ? '1.5rem' : '' }}>
                <Button style={{ width: '100%' }} onClick={handleSignRecordClick} disabled={isSignButtonDisabled()} startIcon={<DriveFileRenameOutlineOutlined />} variant={'contained'}>
                    Sign Record
                </Button>
            </Grid>
        </>
    );
}