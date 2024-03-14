import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    FormControlLabel,
    Menu,
    MenuItem,
    Switch,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {RoutingAccordionsProps} from "./RoutingAccordionsProps";
import React, {useCallback, useEffect, useMemo, useState} from "react";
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
    selectCutChitDrawerOpenState,
    selectEditorialDrawerOpenState,
    selectReworkDrawerOpenState,
    selectSignDrawerState
} from "../../../../../redux/selectors";
import {Drawers} from "../../../../../constants/Strings";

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

    const {routings, title} = props;
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"));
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
    }, [hideCompleted, isExpanded, routingsExpanded]);

    const GetCurrentIndex = useCallback((index: number) => {

        let i = index;

        if (hideCompleted && filteredRoutings?.length) {

            i = filteredRoutings.findIndex(x => x.routingType === filteredRoutings[index].routingType)
        }
        return i
    }, [hideCompleted, filteredRoutings]);

    const isMenuItemsDisabled = routings?.some((x)=> x.nextJob === 'COMPLM')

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
            <MenuItem disabled={isMenuItemsDisabled} onClick={handleReworkDrawerMenuItemClick}>Rework...</MenuItem>
            <MenuItem disabled={isMenuItemsDisabled} onClick={handleEditorialDrawerMenuItemClick}>Editorial...</MenuItem>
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
                    <Typography style={{marginRight: '1.5rem'}} variant={'h6'}>
                        {title}
                    </Typography>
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
                {filteredRoutings?.map((routing, i) => {
                    return (
                        <React.Fragment key={`${routing.routingType}-${i}`}>
                            <RoutingAccordion
                                onEllipseClick={handleEllipseClick}
                                routing={routing}
                                index={GetCurrentIndex(i)}
                                onExpand={handleAccordionExpand}
                                hideCompleted={hideCompleted}
                                borderRadius={borderRadius(GetCurrentIndex(i), filteredRoutings?.length ? GetCurrentIndex(i) === filteredRoutings.length - 1 : false)}
                            />
                        </React.Fragment>
                    );
                })}
            </AccordionDetails>
        </Accordion>
    </>
}