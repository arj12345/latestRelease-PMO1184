import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    FormControlLabel,
    LinearProgress,
    Menu,
    MenuItem,
    Switch,
    Tooltip,
    Typography
} from "@mui/material";
import {RoutingAccordionsProps} from "./RoutingAccordionsProps";
import React, {useCallback, useContext, useEffect, useMemo, useState} from "react";
import {ExpandMore} from "@mui/icons-material";
import {RoutingAccordion} from "./accordion/RoutingAccordion";
import {AccordionRouting} from "../../../../../model/general/AccordionRouting";
import {useDispatch, useSelector} from "react-redux";
import {
    openEditorialDrawer,
    openReworkDrawer,
    setIncomingDrawer,
    setIncomingReworkRoutings,
    setIncomingSelectedRouting
} from "../../../../../redux/actions";
import {RootState} from "../../../../../redux/store";
import {
    selectCPJSignatures,
    selectCutChitDrawerOpenState,
    selectEditorialDrawerOpenState,
    selectErsDetails, selectPermissions,
    selectProcessData,
    selectReworkDrawerOpenState,
    selectReworkSignatures,
    selectSignDrawerState,
    selectStopLightStatus
} from "../../../../../redux/selectors";
import {Drawers, PROCESS_TYPES} from "../../../../../constants/Strings";
import {GatherAllData} from "../../../../../model/internal/Miscellaneous";
import getProcessType, {anyValidSignsCurrentRouting, getCurrentRouting, getPreviousSeq} from "../../../../../utils/ers";
import {ErsDetailsState, ReworkSignaturesState, Routing, SignatureWithOQESAndFiller} from "../../../../../model";
import {findPendingSigns, isGoodSign} from "../../../signatures/utils";
import {useParams} from "react-router-dom";
import {ThemeProviderContext} from "@d604/origin-ui";
import TrafficOutlinedIcon from '@mui/icons-material/TrafficOutlined';
import {isFlexHose, isStructural} from "../../../../../utils/processTypeChecks";

const defaultRouting: AccordionRouting = {
    activated: "",
    nextJob: "",
    creationDate: "",
    currentRouting: "",
    displayOrder: 0,
    hull: "",
    processType: "",
    routingType: "",
    signatures: [],
    status: "",
    xrefId: "",
    xrefSeq: ""
};

export function RoutingAccordions(props: RoutingAccordionsProps) {

    let {xref} = useParams();

    const {routings, title, ersDetails, loading} = props;
    const {isMobile} = useContext(ThemeProviderContext)
    const dispatch = useDispatch();
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [hideCompleted, setHideCompleted] = useState(false);
    const [isExpanded, setIsExpanded] = useState(!!routings?.length);
    const [routingsExpanded, setRoutingsExpanded] = useState<(number)[]>([]);
    const [clickedRouting, setClickedRouting] = useState<AccordionRouting>(defaultRouting);

    const isFirstAccordionExpanded = routingsExpanded.find(x => 0 === x) !== undefined;

    const filteredRoutings = useMemo(() => {
        return hideCompleted ?
            routings?.filter((routing) => routing.status !== "S" && routing.status !== "P" && routing.status !== "Z")
            : routings
    }, [routings, hideCompleted]);

    const reworkDrawerOpen = useSelector((state: RootState) => selectReworkDrawerOpenState(state));
    const editorialDrawerOpen = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const cutChitDrawerOpen = useSelector((state: RootState) => selectCutChitDrawerOpenState(state));
    const signDrawerOpen = useSelector((state: RootState) => selectSignDrawerState(state));

    // const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xref || ''));
    // const ersDetails = ersDetailsResponse?.data as ErsDetails;
    const processType = (ersDetails && getProcessType(ersDetails)) || PROCESS_TYPES.OTHER;
    const processTypeFH = getProcessType(ersDetails)
    const overallDataResponse = useSelector((state: RootState) => selectProcessData(state, xref || '', ersDetails?.sequence || '', processType));
    const overallData = overallDataResponse?.data as GatherAllData;
    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref || ''));
    const currentRouting = getCurrentRouting(processType, overallData, ersDetails) || '';
    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
    const signatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails.sequence);
    const routingPendingSign = findPendingSigns(signatures, currentRouting)
    const correctiveSign = signatures && routingPendingSign.length > 0 ? true : false;
    const allRoutingSignatures = overallData?.signatures
    const permissions = useSelector((state: RootState) => selectPermissions(state, processType))?.data;

    const isSuperUser = !!(permissions?.isSuperUser === "Y")
    const isAuthorizedForRework = !!(permissions?.isAuthorizedForRework === "Y")
    const isAuthorizedForEditorial = !!(permissions?.isAuthorizedForEditorial === "Y")

    anyValidSignsCurrentRouting(allRoutingSignatures || [], clickedRouting)
    const previousSeq = getPreviousSeq(ersDetails?.sequence || "");
    const previousSeqErsDetailsRequest = useSelector<RootState, ErsDetailsState | undefined>(
        (state: RootState) => selectErsDetails(state, xref || '', previousSeq)
    );
    const previousSeqErsDetails = previousSeqErsDetailsRequest?.data;
    const reworkSignaturesRequest = useSelector<RootState, ReworkSignaturesState | undefined>(
        (state: RootState) => selectReworkSignatures(state, xref || '', ersDetails?.sequence, processType)
    );
    const reworkSignatures = reworkSignaturesRequest?.data;
    const signaturesThatCanBePreved = useMemo(() => {
        if (!reworkSignatures) {
            return [];
        }
        return reworkSignatures.filter((reworkSignature: SignatureWithOQESAndFiller) => {
            return (reworkSignature.signature.xrefSeq === previousSeq ||
                (reworkSignature.signature.signType === "K" && reworkSignature.signature.adminSignType === "Rework" && reworkSignature.signature.xrefSeq === ersDetails?.sequence));
        });
    }, [reworkSignatures]);
    const canPrevAtAllCPJ = useMemo(() => {
        if ((clickedRouting.status === "S" || clickedRouting.status === "P") || anyValidSignsCurrentRouting(allRoutingSignatures, clickedRouting)) {
            return false;
        }
        return true;
    }, [clickedRouting, allRoutingSignatures]);

    const desktopRoutings = previousSeqErsDetails?.routings || [];

    const filteredDesktopRoutingsRework = desktopRoutings?.filter((r: Routing) => {
        const currentSeqRouting = ersDetails?.routings?.find((r2) => r2.operation === r.operation);
        return r.status === "S" &&
            r.signatures?.length > 0 &&
            currentSeqRouting?.status !== "S" &&
            currentSeqRouting?.status !== "P";
    }) ?? [];

    const stopLightResponse = useSelector((state: RootState) => selectStopLightStatus(state, xref || '', ersDetails.sequence));
    const stopLightStatus = stopLightResponse?.data;

    useEffect(() => {
        if (filteredRoutings?.length) {
            setRoutingsExpanded(new Array(filteredRoutings?.length).fill(-1));
            setIsExpanded(true)
        }
    }, [filteredRoutings?.length]);

    function handleAccordionHeaderClick(_: any, expanded: boolean) {
        setIsExpanded(expanded)
    }

    function handleAccordionExpand(index: number, expanded: boolean) {

        let temp = structuredClone(routingsExpanded);
        if (expanded) {
            temp[index] = index

        } else {
            temp[index] = -1
        }
        setRoutingsExpanded(temp)
    }

    const handleEllipseClick = (event: React.MouseEvent<HTMLButtonElement>, routing: AccordionRouting) => {
        event.stopPropagation();
        setEllipseAnchorEl(event.currentTarget);
        setClickedRouting(routing);
    };

    const handleEllipseClose = () => {
        setEllipseAnchorEl(null);
    };

    function handleReworkDrawerMenuItemClick() {
        if (editorialDrawerOpen || cutChitDrawerOpen || signDrawerOpen) {
            dispatch(setIncomingDrawer(Drawers.REWORK));
            dispatch(setIncomingSelectedRouting(clickedRouting));
            dispatch(setIncomingReworkRoutings(routings || []));
        } else {
            dispatch(openReworkDrawer(clickedRouting, routings || []));
        }
        setEllipseAnchorEl(null);
    }

    function handleEditorialDrawerMenuItemClick() {
        if (reworkDrawerOpen || cutChitDrawerOpen || signDrawerOpen) {
            dispatch(setIncomingDrawer(Drawers.EDITORIAL));
            dispatch(setIncomingSelectedRouting(clickedRouting));
        } else {
            dispatch(openEditorialDrawer(clickedRouting));
        }
        setEllipseAnchorEl(null);
    }

    function handleHideCompletedClick(e: React.SyntheticEvent<Element, Event>) {
        e.stopPropagation();
        setHideCompleted((e as React.ChangeEvent<HTMLInputElement>).target.checked)
    }

    const borderRadius = useCallback((index: number, lastRouting?: boolean) => {

        const isExpanded = routingsExpanded.find(x => index === x) !== undefined;

        if (index === 0) {

            if (lastRouting) {
                return isExpanded ? '1rem' : '0 0 1rem 1rem'
            }

            if (routingsExpanded[index + 1] === (index + 1)) {
                return isExpanded ? '1rem' : '0 0 1rem 1rem'
            }
            return isExpanded ? '1rem' : '0'
        }

        if (lastRouting) {
            if (routingsExpanded[index - 1] === (index - 1)) {
                return '1rem'
            }
            return isExpanded ? '1rem' : "0 0 1rem 1rem"
        }

        if (routingsExpanded[index + 1] === (index + 1)) {

            if (routingsExpanded[index - 1] === (index - 1)) {
                return '1rem'
            }
            return isExpanded ? '1rem' : '0 0 1rem 1rem'
        }

        if (routingsExpanded[index - 1] === (index - 1)) {

            if (routingsExpanded[index + 1] === (index + 1)) {
                return '1rem'
            }
            return isExpanded ? '1rem' : '1rem 1rem 0 0'
        }
        return isExpanded ? '1rem' : '0'
    }, [hideCompleted, isExpanded, routingsExpanded, loading]);

    const GetCurrentIndex = useCallback((index: number) => {

        let i = index;

        if (hideCompleted && filteredRoutings?.length) {

            i = filteredRoutings.findIndex(x => x.routingType === filteredRoutings[index].routingType)
        }
        return i
    }, [hideCompleted, filteredRoutings]);

    const kickOrPrev = (clickedRouting.status === "S" || clickedRouting.status === "P") ? "KICK" : "PREV"
    //PMO-798 - Flexhose added a disable check for Rework hybrid conditions, prevent any rework PREVs to be performed with FLEXHOSEs
    //          Allow flexhose rework to done on COMPLM records
    const isReworkDisabled = (routings?.some((x) => x.nextJob === 'COMPLM') && !isFlexHose(processType)) || (title.startsWith("Electronic Desktop") && !isStructural(processType)) || correctiveSign
    || (isFlexHose(processType) && kickOrPrev === "PREV")
    || (!isStructural(processType) && signaturesThatCanBePreved.length === 0 && canPrevAtAllCPJ) 
    || (isStructural(processType) && filteredDesktopRoutingsRework.length === 0 && (clickedRouting.status !== "S" && clickedRouting.status !== "P"))
    const isEditorialDisabled = routings?.some((x) => x.nextJob === 'COMPLM') || isFlexHose(processType) || (!isStructural(processType) && (!signatures.some((sig) => (clickedRouting.routingType === sig.signature.routingType) && isGoodSign(sig.signature) && sig.signature.pending !== "P")) || (isStructural(processType) && ((clickedRouting.status !== "S" && clickedRouting.status !== "P") || clickedRouting.routingType === "REVISED JT APPROVAL")))
    


    return <>
        <Menu
            anchorEl={ellipseAnchorEl}
            open={Boolean(ellipseAnchorEl)}
            onClose={handleEllipseClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
        >
            {(isSuperUser || isAuthorizedForRework || isStructural(processType)) &&
            //PMO-1184 Drop 3 in the case where kickOrPrev is set to PREV, meaning we have prevable signatures, show PREV Signatures option unless its flex hose or structural. Then show the Rework PREV/KICK option.
            // This also means if kickOrPrev variable on non-structural and non-flexhose (ex. P1,P2,POLY,LEAD etc) is set to KICK, we will not see the menu option anymore. They do not want rework kick to be an option for those process types
            (!isStructural(processType) && !isFlexHose(processType) && kickOrPrev === "PREV") ? (

                <MenuItem disabled={isReworkDisabled} onClick={handleReworkDrawerMenuItemClick}>{kickOrPrev} Signatures...</MenuItem>

                )
                :
                (
                    (isStructural(processType) || isFlexHose(processType)) &&
                    <MenuItem disabled={isReworkDisabled} onClick={handleReworkDrawerMenuItemClick}>Rework {kickOrPrev}...</MenuItem>
                )
            }

            {/* CR35087 - Drop 2 PMO-ll165 request to remove ability to AUE on Structural XREFs */}
            {/* {(isSuperUser || isAuthorizedForEditorial || isStructural(processType)) && */}
            {(isSuperUser || isAuthorizedForEditorial) &&
            <MenuItem disabled={isEditorialDisabled}
                      onClick={handleEditorialDrawerMenuItemClick}>Editorial...</MenuItem>
            }
        </Menu>
        <Accordion
            disableGutters
            defaultExpanded
            onChange={handleAccordionHeaderClick}
            sx={{
                backgroundColor: 'transparent',
                borderRadius: '1rem',
                boxShadow: "none",
                '::before': {
                    backgroundColor: 'transparent'
                }
            }}
        >
            <AccordionSummary
                sx={(theme) => ({
                    padding: '0 1.5rem',
                    alignItems: 'center',
                    height: '4.5rem',
                    borderRadius: !isExpanded || isFirstAccordionExpanded ? "1rem" : '1rem 1rem 0 0',
                    backgroundColor: 'background.paper',
                    boxShadow: !isExpanded || isFirstAccordionExpanded ? theme.shadows[1] : ''
                })}
                expandIcon={<ExpandMore/>}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                    }}
                >
                    <div style={{
                        display: "flex",
                        alignItems: 'center',
                    }}>
                        <Typography style={{marginRight: '.5rem'}} variant={'h6'}>
                            {title}
                        </Typography>
                        {!title.startsWith("Electronic Desktop") && stopLightStatus ?
                            <Tooltip title={'Stoplight Status'}>
                                <TrafficOutlinedIcon
                                    color={stopLightStatus === "RED" ? "error" : stopLightStatus === "YELLOW" ? "warning" : stopLightStatus === "GREEN" ? "success" : "disabled"}
                                />
                            </Tooltip>
                            :
                            null
                        }
                    </div>
                    <div style={{display: 'flex', marginRight: '1.5rem'}}>
                        <FormControlLabel
                            disabled={!(routings || []).some((routing) => routing.status === "S" || routing.status === "P" || routing.status === "Z")}
                            onClick={handleHideCompletedClick}
                            value={hideCompleted}
                            control={<Switch sx={{marginLeft: '.5rem'}} color="primary"/>}
                            label={<Typography color={'text.secondary'}>{isMobile ? '' : 'Hide completed'}</Typography>}
                            labelPlacement="start"
                        />
                    </div>
                </div>
            </AccordionSummary>
            <AccordionDetails sx={{padding: 0, backgroundColor: 'none'}}>
                {loading ? <Box sx={{
                        height: '31.25rem',
                        backgroundColor: 'background.paper',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '0 0 1rem 1rem'
                    }}>
                        <LinearProgress style={{width: "10rem"}}/>
                    </Box> :
                    filteredRoutings?.map((routing, i) => {
                        return (
                            <React.Fragment key={`${routing.routingType}-${i}`}>
                                <RoutingAccordion
                                    onEllipseClick={handleEllipseClick}
                                    routing={routing}
                                    index={GetCurrentIndex(i)}
                                    onExpand={handleAccordionExpand}
                                    hideCompleted={hideCompleted}
                                    borderRadius={borderRadius(GetCurrentIndex(i), filteredRoutings?.length ? GetCurrentIndex(i) === filteredRoutings.length - 1 : false)}
                                    ersDetails={ersDetails}
                                />
                            </React.Fragment>
                        );
                    })}
            </AccordionDetails>
        </Accordion>
    </>
}