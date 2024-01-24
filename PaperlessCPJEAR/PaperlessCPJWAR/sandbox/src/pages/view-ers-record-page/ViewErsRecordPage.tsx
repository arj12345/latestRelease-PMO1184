import React, {useEffect} from "react";
import {PageHeader} from "../../components/header/PageHeader";
import {Labels} from "../../constants/Strings";
import {Box, Tab, Tabs} from "@mui/material";
import {useLocation} from "react-router-dom";
import {RoutingsContent} from "./content/RoutingsContent";
import {AdditionalInfoContent} from "./content/AdditionalInfoContent";
import {WeldProceduresContent} from "./content/WeldProceduresContent";
import {AttachmentsContent} from "./content/AttachmentsContent";


interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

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
    ADDITIONAL_INFO = "#additional-info",
    WELD_PROCEDURES = "#weld-procedure",
    ATTACHMENTS = "#attachments"
}

export default function ViewErsRecordPage() {

    const loc = useLocation()

    const [value, setValue] = React.useState(0);
    const xref = {}

    useEffect(() => {
        switch (loc.hash) {
            case Anchors.ADDITIONAL_INFO:
                setValue(1);
                break;
            case Anchors.WELD_PROCEDURES:
                setValue(2);
                break;
            case Anchors.ATTACHMENTS:
                setValue(3);
                break;
            default:
                setValue(0);
                break;
        }
    }, [loc])

    useEffect(() => {
        switch (value) {
            case 1:
                window.history.replaceState( "", "", loc.pathname + Anchors.ADDITIONAL_INFO)
                break;
            case 2:
                window.history.replaceState("", "",loc.pathname + Anchors.WELD_PROCEDURES)
                break;
            case 3:
                window.history.replaceState("", "", loc.pathname + Anchors.ATTACHMENTS)
                break;
            default:
                window.history.replaceState("", "", loc.pathname)
                break;
        }
        window.scrollTo(0, 0);
    }, [value])

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <>
            <PageHeader title={Labels.VIEW_ERS_RECORD_TITLE}/>
            <Box sx={{borderBottom: 1, borderColor: 'divider', mb: "1.5rem"}}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Routings" {...a11yProps(0)} />
                    <Tab label="Additional Info" {...a11yProps(1)} />
                    <Tab label="Weld Procedures" {...a11yProps(2)} />
                    <Tab label="Attachments" {...a11yProps(3)} />
                </Tabs>
            </Box>
            <TabPanel value={value} index={0}>
                <RoutingsContent xref={xref}/>
            </TabPanel>
            <TabPanel value={value} index={1}>
                <AdditionalInfoContent xref={xref}/>
            </TabPanel>
            <TabPanel value={value} index={3}>
                <WeldProceduresContent xref={xref}/>
            </TabPanel>
            <TabPanel value={value} index={4}>
                <AttachmentsContent xref={xref}/>
            </TabPanel>
        </>
    );
}