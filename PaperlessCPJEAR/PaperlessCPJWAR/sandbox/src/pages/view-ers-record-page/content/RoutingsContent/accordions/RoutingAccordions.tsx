import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    FormControlLabel,
    Menu,
    MenuItem,
    Switch,
    Typography
} from "@mui/material";
import {RoutingAccordionsProps} from "./RoutingAccordionsProps";
import React, {useMemo, useState} from "react";
import {ExpandMore} from "@mui/icons-material";
import {ReworkDrawer} from "./accordion/drawer/ReworkDrawer";
import {EditorialDrawer} from "./accordion/drawer/EditorialDrawer";
import {RoutingAccordion} from "./accordion/RoutingAccordion";
import {AccordionRouting} from "../../../../../model/general/AccordionRouting";

const defaultRouting: AccordionRouting = {
    activated: "",
    creationDate: "",
    currentRouting: "",
    displayOrder: 0,
    hull: "",
    processType: "",
    routingType: "S",
    signatures: [],
    status: "",
    xrefId: "",
    xrefSeq: ""
};

export function RoutingAccordions(props: RoutingAccordionsProps) {

    const {routings, title} = props;

    const [openReworkDrawer, setOpenReworkDrawer] = useState(false);
    const [openEditorialDrawer, setOpenEditorialDrawer] = useState(false);
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [hideCompleted, setHideCompleted] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [clickedRouting, setClickedRouting] = useState<AccordionRouting>(defaultRouting);

    const filteredRoutings = useMemo(() => {
        return hideCompleted ?
            routings?.filter((routing) => routing.status !== "S" && routing.status !== "P" && routing.status !== "Z")
            : routings
    }, [routings, hideCompleted]);

    function handleAccordionHeaderClick(_: any, expanded: boolean) {
        setIsExpanded(expanded)
    }

    const handleEllipseClick = (event: React.MouseEvent<HTMLButtonElement>, routing: AccordionRouting) => {
        event.stopPropagation();
        setEllipseAnchorEl(event.currentTarget);
        setClickedRouting(routing)
    };

    const handleEllipseClose = () => {
        setEllipseAnchorEl(null);
    };

    function handleReworkDrawerMenuItemClick() {
        setOpenReworkDrawer(true);
        setEllipseAnchorEl(null);
    }

    function handleEditorialDrawerMenuItemClick() {
        setOpenEditorialDrawer(true);
        setEllipseAnchorEl(null);
    }

    function handleReworkDrawerClose() {
        setOpenReworkDrawer(false)
    }

    function handleEditorialDrawerClose() {
        setOpenEditorialDrawer(false)
    }

    function handleHideCompletedClick(e:  React.SyntheticEvent<Element, Event>) {
        e.stopPropagation();
        setHideCompleted((e as React.ChangeEvent<HTMLInputElement>).target.checked)
    }

    return <>
        <ReworkDrawer
            open={openReworkDrawer}
            onClose={handleReworkDrawerClose}
            selectedRouting={clickedRouting}
            routings={filteredRoutings || []}
        />
        <EditorialDrawer open={openEditorialDrawer} onClose={handleEditorialDrawerClose} selectedRouting={clickedRouting}/>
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
            <MenuItem onClick={handleReworkDrawerMenuItemClick}>Rework...</MenuItem>
            <MenuItem onClick={handleEditorialDrawerMenuItemClick}>Editorial...</MenuItem>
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
                sx={{
                    padding: '0 1.5rem',
                    alignItems: 'center',
                    height: '4.5rem',
                    borderRadius: isExpanded ? '1rem 1rem 0 0' : '1rem',
                    backgroundColor: 'background.paper'
                }}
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
                            onClick={handleHideCompletedClick}
                            value={hideCompleted}
                            control={<Switch sx={{marginLeft: '.5rem'}} color="primary"/>}
                            label={<Typography color={'text.secondary'}>Hide completed</Typography>}
                            labelPlacement="start"
                        />
                    </div>
                </div>
            </AccordionSummary>
            <AccordionDetails sx={{padding: 0, backgroundColor: 'none'}}>
                {filteredRoutings?.map((routing, i) => <RoutingAccordion
                    onEllipseClick={handleEllipseClick}
                    routing={routing}
                    index={i}
                />)}
            </AccordionDetails>
        </Accordion>
    </>
}