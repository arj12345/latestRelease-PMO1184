import React, {useEffect, useState} from "react";
import {PageHeader} from "../../components/header/PageHeader";
import {Labels, NO_PROCEDURES_MESSAGE, NO_PROCEDURES_TITLE, PROCESS_TYPES, SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE} from "../../constants/Strings";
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
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {RoutingsContent} from "./content/RoutingsContent";
import {InformationContent} from "./content/InformationContent";
import {ProceduresContent} from "./content/ProceduresContent";
import {AttachmentsContent} from "./content/AttachmentsContent";
import {AttachFileOutlined, ContentPasteOutlined, InfoOutlined, ListAltOutlined} from "@mui/icons-material";
import {ErsRecordDetailsCard} from "./card/ErsRecordDetailsCard";
import {HistoricalViewAlert} from "./alert/HistoricalViewAlert";
import {ViewErsRecordToolbar} from "./toolbar/ViewErsRecordToolbar";
import {ErsDetails, ErsInfo} from "../../model";
import {ViewErsRecordSkeleton} from "./skeleton/ViewErsRecordSkeleton";
import {DispatchType, RootState} from "../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {loadAllErsRelatedData, updateRecentErslist} from "../../redux/actions/super-thunks";
import {selectErsDetails, selectErsInfo} from "../../redux/selectors";
import {getERSDetails, setAlertDialogProps} from "../../redux/actions";
import {AlertDialogProps} from "@d604/origin-ui";
import {ROUTES} from "../../constants/Urls";
import getProcessType from "../../utils/ers";


interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

const BottomNavigationContainer = styled(Paper)(({theme}) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1
})) as typeof Paper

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
    INFORMATION = "#information",
    PROCEDURES = "#procedures",
    ATTACHMENTS = "#attachments"
}

export default function ViewErsRecordPage() {

    const dispatch: DispatchType = useDispatch();

    let { xref } = useParams();

    const loc = useLocation()
    const nav = useNavigate()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref || ""))
    const ersInfoState = useSelector((state: RootState) => selectErsInfo(state, xref || ""))
    const ersDetails: ErsDetails | null = ersDetailsState?.data
    const processType = ersDetails ? getProcessType(ersDetails): '';

    const [value, setValue] = React.useState(0);
    const [selectedSequence, setSelectedSequence] = useState(ersDetails?.sequence || '')

    const isCurrentSequence = ersDetails?.sequence === selectedSequence;

    const LIST_OF_TABS = {
        ROUTINGS: 0,
        INFORMATION: 1,
        PROCEDURES: processType === PROCESS_TYPES.POLY ? 0 : 2,
        ATTACHMENTS: processType === PROCESS_TYPES.POLY ? 2: 3
    }

    useEffect(()=>{
        if(ersDetails?.sequence)
       setSelectedSequence((ersDetails?.sequence))
    },[ersDetails])

    useEffect(()=>{
        (async()=> {
            if(!ersDetails && xref) {
                try {
                    await dispatch(loadAllErsRelatedData({cancelTokenSource: null}, xref.toUpperCase()));
                    await dispatch(updateRecentErslist({cancelTokenSource: null}, xref.toUpperCase()));
                } catch (error) {
                    const alertDialogProps: AlertDialogProps = {
                        title: SEARCH_ERROR_ALERT_TITLE,
                        message: SEARCH_ERROR_ALERT_MESSAGE,
                        action: "Take me home",
                        onAction: () => nav(ROUTES.HOME),
                        open: true,
                        onClose: handleCloseAlertDialog,
                        variant: "error"
                    };
                    dispatch(setAlertDialogProps(alertDialogProps));
                }
            }
        })()
    },[])


    useEffect(()=>{
        if(ersDetails){
            const processType = getProcessType(ersDetails);

            if(loc.hash === Anchors.PROCEDURES && processType === PROCESS_TYPES.POLY){
                const alertDialogProps: AlertDialogProps = {
                    title: NO_PROCEDURES_TITLE,
                    message: NO_PROCEDURES_MESSAGE,
                    action: "OK",
                    onAction: () =>  {window.history.replaceState("", "", loc.pathname); setValue(0)},
                    open: true,
                    onClose: handleCloseAlertDialog,
                    variant: "error"
                };
                dispatch(setAlertDialogProps(alertDialogProps));
            }
    }

    },[ersDetails])

    useEffect(() => {
        if(ersDetails){
            switch (loc.hash) {
                case Anchors.INFORMATION:
                    setValue(LIST_OF_TABS.INFORMATION);
                    break;
                case Anchors.PROCEDURES:
                    setValue(LIST_OF_TABS.PROCEDURES)
                    break;
                case Anchors.ATTACHMENTS:
                    setValue(LIST_OF_TABS.ATTACHMENTS)
                    break;
                default:
                    setValue(0);
                    break;
            }
        }
    }, [loc, ersDetails])

    useEffect(() => {
        if(ersDetails){
            switch (value) {
                case 1:
                    window.history.replaceState("", "", loc.pathname + Anchors.INFORMATION)
                    break;
                case 2:
                    if(processType === PROCESS_TYPES.POLY){
    
                        window.history.replaceState("", "", loc.pathname + Anchors.ATTACHMENTS)
                    }else{
                        window.history.replaceState("", "", loc.pathname + Anchors.PROCEDURES)
                    }
                    break;
                case 3:
                    window.history.replaceState("", "", loc.pathname + Anchors.ATTACHMENTS)
                    break;
                default:
                    window.history.replaceState("", "", loc.pathname)
                    break;
            }
            window.scrollTo(0, 0);
        }
    }, [value, ersDetails])

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (ersDetails && selectedSequence ?
            <>
                <div style={{display: "flex", justifyContent: 'space-between', alignItems: 'center'}}>
                    <PageHeader title={Labels.VIEW_ERS_RECORD_TITLE}/>
                    <ViewErsRecordToolbar ersDetails={ersDetails} isCurrentSequence={isCurrentSequence} selectedSequence={selectedSequence} setSelectedSequence={setSelectedSequence}/>
                </div>
                <HistoricalViewAlert open={!isCurrentSequence}/>
                <ErsRecordDetailsCard ersDetails={ersDetails} isCurrentSequence={isCurrentSequence}/>
                {isMobile ? <BottomNavigationContainer elevation={3}>
                        <BottomNavigation value={value} onChange={handleChange}>
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_ROUTINGS}
                                value={0}
                                icon={<ListAltOutlined/>}
                            />
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_INFORMATION}
                                value={1}
                                icon={<InfoOutlined/>}
                            />
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_PROCEDURES}
                                value={2}
                                icon={<ContentPasteOutlined/>}
                            />
                            <BottomNavigationAction
                                label={Labels.VIEW_ERS_RECORD_ATTACHMENTS}
                                value={3}
                                icon={<AttachFileOutlined/>}
                            />
                        </BottomNavigation>
                    </BottomNavigationContainer>
                    :
                    <Box sx={{borderBottom: 1, borderColor: 'divider', mb: "1.5rem"}}>
                        <Tabs value={value} onChange={handleChange}>
                            <Tab icon={<ListAltOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_ROUTINGS} {...a11yProps(0)} />
                            <Tab icon={<InfoOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_INFORMATION} {...a11yProps(1)} />
                            {processType !== PROCESS_TYPES.POLY?<Tab icon={<ContentPasteOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_PROCEDURES} {...a11yProps(2)} />: undefined}
                            <Tab icon={<AttachFileOutlined/>} iconPosition="start"
                                 label={Labels.VIEW_ERS_RECORD_ATTACHMENTS} {...a11yProps(3)} />
                        </Tabs>
                    </Box>
                }
                <TabPanel value={value} index={0}>
                    <RoutingsContent ersDetails={ersDetails}/>
                </TabPanel>
                <TabPanel value={value} index={1}>
                    <InformationContent ersDetails={ersDetails}/>
                </TabPanel>
                <TabPanel value={value} index={2}>
                {processType === PROCESS_TYPES.POLY?
                    <AttachmentsContent ersDetails={ersDetails}/>:
                    <ProceduresContent ersDetails={ersDetails}/>}
                </TabPanel>
                <TabPanel value={value} index={3}>
                    <AttachmentsContent ersDetails={ersDetails}/>
                </TabPanel>
            </>
            :
            <ViewErsRecordSkeleton/>
    );
}