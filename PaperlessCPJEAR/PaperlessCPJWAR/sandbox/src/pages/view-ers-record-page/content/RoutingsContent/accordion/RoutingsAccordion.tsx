import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    Tooltip,
    Typography
} from "@mui/material";
import {RoutingsAccordionProps} from "./RoutingsAccordionProps";
import React, {useState} from "react";
import {ArrowCircleLeftOutlined, BuildCircleOutlined, CheckCircleOutlined, MoreVert} from "@mui/icons-material";
import {ReworkDrawer} from "./drawer/ReworkDrawer";
import {EditorialDrawer} from "./drawer/EditorialDrawer";
import {RoutingsSummary} from "../../../../../model";


export function RoutingsAccordion(props: RoutingsAccordionProps) {

    const {routings} = props

    const [openReworkDrawer, setOpenReworkDrawer] = useState(false)
    const [openEditorialDrawer, setOpenEditorialDrawer] = useState(false)
    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);


    const handleEllipseClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setEllipseAnchorEl(event.currentTarget);
    };

    const handleEllipseClose = () => {
        setEllipseAnchorEl(null);
    };

    function handleReworkDrawerMenuItemClick() {
        setOpenReworkDrawer(true)
    }

    function handleEditorialDrawerMenuItemClick() {
        setOpenEditorialDrawer(true)
    }

    function handleReworkDrawerClose() {
        setOpenReworkDrawer(false)
    }

    function handleEditorialDrawerClose() {
        setOpenEditorialDrawer(false)
    }

    const MoreMenuButton = ((routing: RoutingsSummary) =>
            <Tooltip title={"More"}>
                <span>
                    <IconButton onClick={handleEllipseClick}>
                        <MoreVert/>
                    </IconButton>
                </span>
            </Tooltip>
    )

    const StatusIcon = ((routing: RoutingsSummary, index: number) => {

        if(routing.currentRouting === "Y") {
            return <BuildCircleOutlined/>
        }

        switch(routing.status){
            case ("S" || "P" || "Z"): return <CheckCircleOutlined/>
            case "K": return <ArrowCircleLeftOutlined/>
            default: return <Avatar>{index}</Avatar>
        }
    })

    return <>
        <ReworkDrawer open={openReworkDrawer} onClose={handleReworkDrawerClose} record={{}}/>
        <EditorialDrawer open={openEditorialDrawer} onClose={handleEditorialDrawerClose} record={{}}/>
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
            <MenuItem onClick={handleReworkDrawerMenuItemClick}> Rework...</MenuItem>
            <MenuItem onClick={handleEditorialDrawerMenuItemClick}> Editorial...</MenuItem>
        </Menu>
        {routings?.map((routing, i) => <Accordion>
                <AccordionSummary>
                    {StatusIcon(routing, i)}
                        <>
                            <Typography>
                                {routing.routingType}
                            </Typography>
                            <Typography>
                                {`Created`}
                            </Typography>
                        </>
                    {MoreMenuButton(routing)}
                </AccordionSummary>
                <AccordionDetails>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>
        )}
    </>
}