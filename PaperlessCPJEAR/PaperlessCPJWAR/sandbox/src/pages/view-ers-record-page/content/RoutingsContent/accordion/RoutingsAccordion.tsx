import {
    Accordion,
    AccordionActions,
    AccordionDetails,
    AccordionSummary,
    Button,
    Card,
    CardHeader,
    Paper
} from "@mui/material";
import {RoutingsAccordionProps} from "./RoutingsAccordionProps";
import React, {useState} from "react";
import {ExpandMore} from "@mui/icons-material";
import {ReworkDrawer} from "./drawer/ReworkDrawer";
import {EditorialDrawer} from "./drawer/EditorialDrawer";


export function RoutingsAccordion(props: RoutingsAccordionProps) {

    const [openReworkDrawer, setOpenReworkDrawer] = useState(false)
    const [openEditorialDrawer, setOpenEditorialDrawer] = useState(false)

    function handleReworkDrawerClose() {
        setOpenReworkDrawer(false)
    }

    function handleEditorialDrawerClose() {
        setOpenEditorialDrawer(false)
    }

    return <>
        <ReworkDrawer open={openReworkDrawer} onClose={handleReworkDrawerClose} record={{}}/>
        <EditorialDrawer open={openEditorialDrawer} onClose={handleEditorialDrawerClose} record={{}}/>
        <Accordion>
        <AccordionSummary
            expandIcon={<ExpandMore/>}
            aria-controls="panel1-content"
            id="panel1-header"
        >
            <Button onClick={() => setOpenReworkDrawer(true)}>
                Rework...
            </Button>
            <Button onClick={() => setOpenEditorialDrawer(true)}>
                Editorial...
            </Button>
        </AccordionSummary>
        <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
    </Accordion><Accordion>
        <AccordionSummary
            expandIcon={<ExpandMore/>}
            aria-controls="panel2-content"
            id="panel2-header"
        >
            Accordion 2
        </AccordionSummary>
        <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
    </Accordion><Accordion defaultExpanded>
        <AccordionSummary
            expandIcon={<ExpandMore/>}
            aria-controls="panel3-content"
            id="panel3-header"
        >
            Accordion Actions
        </AccordionSummary>
        <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
        <AccordionActions>
            <Button>Cancel</Button>
            <Button>Agree</Button>
        </AccordionActions>
    </Accordion>
    </>
}