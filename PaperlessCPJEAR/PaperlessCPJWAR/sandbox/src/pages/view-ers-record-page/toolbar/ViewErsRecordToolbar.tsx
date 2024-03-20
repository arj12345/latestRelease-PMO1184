import {ViewErsRecordToolbarProps} from "./ViewErsRecordToolbarProps";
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
    useMediaQuery,
    useTheme
} from "@mui/material";
import React, {useEffect, useState} from "react";
import {
    ArrowDropDown,
    DriveFileRenameOutlineOutlined,
    Favorite,
    FavoriteBorder,
    MoreVert,
    Restore
} from "@mui/icons-material";
import {
    getERSInfo,
    getERSOverallData,
    setCutChitDrawerOpen,
    setIncomingDrawer,
    setSignDrawerOpen,
    updateFavoriteErslist
} from "../../../redux/actions";
import {DispatchType, RootState} from "../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {
    selectCutChitDrawerOpenState,
    selectEditorialDrawerOpenState,
    selectErsInfo,
    selectPermissions,
    selectPreferences,
    selectProcessData,
    selectReworkDrawerOpenState, selectSignDrawerState
} from "../../../redux/selectors";
import {useNavigate, useParams} from "react-router-dom";
import {ROUTES} from "../../../constants/Urls";
import {
    COMPLM,
    DEFAULT_ERROR_ALERT_MESSAGE,
    Drawers,
    FINAL_CPJ_ROUTING,
    INITIAL_CPJ_ROUTING,
    JFP1,
    JFP2,
    PROCESS_TYPES
} from "../../../constants/Strings";
import {CutChitDrawer} from "./drawer/CutChitDrawer";
import {InitializeXREF} from "./adminActions/InitializeXREF";
import {ConvertToDesktop} from "./adminActions/ConvertToDesktop";
import getProcessType, { getCurrentRouting } from "../../../utils/ers";
import {paperlessProcessType} from "../../../utils/processTypeChecks";
import SignRoutingStepDrawer from "../signatures/SignRoutingStepDrawer";
import { PrintPDFReport } from "../../../pdfReports/PrintPDFReport";

const IconWrapper = styled(Icon)(({theme}) => ({
    color: theme.palette.text.secondary
}));

export function ViewErsRecordToolbar(props: ViewErsRecordToolbarProps) {

    const dispatch: DispatchType = useDispatch();
    const nav = useNavigate();
    let {xref} = useParams();

    const {ersDetails, setSelectedSequence, cpjSignaturesState, selectedSequence, isCurrentSequence, addAlert} = props;
    const processType = getProcessType(ersDetails);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"));
    const ersInfo = useSelector((state: RootState) => selectErsInfo(state, xref || ""))?.data;
    const preferencesData = useSelector((state: RootState) => selectPreferences(state)).data;
    const permissions = useSelector((state: RootState) => selectPermissions(state, processType))?.data;
    const processData = useSelector(
        (state: RootState) => selectProcessData(state, ersDetails.xref, ersDetails.sequence, processType)
    )?.data;
    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [printReport, setPrintReport] = useState(false);
    const [initializeXREF, setInitializeXREF] = useState(false);
    const [disableInitializeXREF, setDisableInitializeXREF] = useState(false);
    const [convertToDesktop, setConvertToDesktop] = useState(false);
    const [disableConvertToDesktop, setShowConvertToDesktop] = useState(false);
    const favoriteERS = preferencesData?.favoritesErs || [];

    const sequences: string[] = (() => {
        return [...(Array(+ersDetails.sequence).keys())].map(k => (k + 1).toString().padStart(2, '0')).reverse()
    })();

    const reworkDrawerOpen = useSelector((state: RootState) => selectReworkDrawerOpenState(state));
    const editorialDrawerOpen = useSelector((state: RootState) => selectEditorialDrawerOpenState(state));
    const cutChitDrawerOpen = useSelector((state: RootState) => selectCutChitDrawerOpenState(state));
    const signDrawerOpen = useSelector((state: RootState) => selectSignDrawerState(state));

    useEffect(() => {

        if(checkDisableConvertToDesktopStates()){
            setShowConvertToDesktop(true)
        }

        if(checkDisableInitializeXREFStates()){
            setDisableInitializeXREF(true)
        }

    }, [initializeXREF, convertToDesktop ]);

    useEffect(() => {
        (async () => {
            if (xref) {
                try {
                    await dispatch(getERSOverallData({cancelTokenSource: null}, xref.toUpperCase()));
                } catch (error) {

                }
            }
        })()
    }, [xref, dispatch]);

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
                setSelectedSequence(sequence)
            } catch (error) {
                const title = "Sequence failed to load!";
                addAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
            }
        })()
    }

    function handleFavoriteClick() {
        dispatch(updateFavoriteErslist({cancelTokenSource: null}, ersDetails.xref));
    }

    function handlePrintReportClick() {
        handleEllipseClose();
        setPrintReport(true);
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
        xref && nav(ROUTES.MANAGE_OVERRIDES_FUNC(xref))
    }

    function handleSignRecordClick() {
        if (reworkDrawerOpen || editorialDrawerOpen || cutChitDrawerOpen) {
            dispatch(setIncomingDrawer(Drawers.SIGN));
        } else {
            dispatch(setSignDrawerOpen(true));
        }
    }

    function canUserSignRecord() {
        const currentRouting = getCurrentRouting(processType, processData, ersDetails)
        if(currentRouting === 'COMPLETE'){
            return false;
        }

        if (!paperlessProcessType(processType) || (paperlessProcessType(processType) && permissions?.isSuperUser)) {
            return true;
        }

        const cpjStatusTrimmed = ersInfo?.cpjStatus?.trim();
        const ersStatusTrimmed = ersInfo?.soStatus?.trim();
        const nextJobTrimmed = ersInfo?.nextJob?.trim();

        return currentRouting === INITIAL_CPJ_ROUTING ||
            currentRouting === FINAL_CPJ_ROUTING ||
            (cpjStatusTrimmed === "SOLD" && currentRouting !== "FILE RT FILM PACKS") ||
            (ersStatusTrimmed === "SOLD" && currentRouting !== "FILE RT FILM PACKS") ||
            cpjStatusTrimmed === INITIAL_CPJ_ROUTING ||
            nextJobTrimmed === JFP1 ||
            nextJobTrimmed === JFP2 ||
            nextJobTrimmed === COMPLM;
    }

    const SequenceMenuItems = (() => {

        const SequenceMenuItemContent = ((sequence: string) =>
                <div style={{display: 'flex', gap: '.5rem'}}>
                    <IconWrapper children={<Restore/>}/>
                    {`Sequence ${sequence}`}
                </div>
        );

        return sequences.map((sequence: string) => {
            return <MenuItem key={sequence} selected={sequence === selectedSequence}
                             onClick={() => handleMenuItemClick(sequence)}>
                {SequenceMenuItemContent(sequence)}
            </MenuItem>
        })
    });

    const checkDisableInitializeXREFStates = () => {

        if (!paperlessProcessType(processType)) {
            return true
        }

        const cpjStatusT = ersInfo?.cpjStatus.trim();
        const nextJobT = ersDetails?.nextJob?.trim();

        return nextJobT !== "NONWELD" && ((nextJobT !== "JFP1" && nextJobT !== "JFP2" ) || !isCurrentSequence);  //disable conditions
    };
    
    const checkDisableConvertToDesktopStates = () => {

        //Disable if Structural or if we have any cpj signatures already.
        if (!paperlessProcessType(processType) || cpjSignaturesState?.data) {
            return true
        }

        const nextJobT = ersDetails?.nextJob?.trim();

        return nextJobT === "JFP1" || nextJobT === "JFP2" || nextJobT === "NONWELD" || !isCurrentSequence;
    };

    return <>
        <PrintPDFReport printReport={printReport} ersDetails={ersDetails} setPrintReport={setPrintReport} addAlert={addAlert}/>
        <CutChitDrawer ersDetails={ersDetails}/>
        <InitializeXREF initializeXREF={initializeXREF} ersDetails={ersDetails} setInitializeXREF={setInitializeXREF}/>
        <ConvertToDesktop open={convertToDesktop} ersDetails={ersDetails} setConvertToDesktop={setConvertToDesktop}/>
        <Grid item style={{display: 'flex', gap: '.5rem', alignItems: 'center'}}>
            <SignRoutingStepDrawer/>
            {!isMobile && <>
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
            <Tooltip
                title={"Favorite"}
            >
            <span>
                <Checkbox checked={favoriteERS.findIndex(ers => ers.xref === ersDetails.xref) !== -1}
                          onClick={handleFavoriteClick}
                          icon={<FavoriteBorder/>}
                          color={"error"}
                          checkedIcon={<Favorite/>}
                />
            </span>
            </Tooltip>
            <Divider orientation={'vertical'} variant={'middle'} flexItem/>
            <Tooltip
                title={"More"}
            >
            <span>
                <IconButton onClick={handleEllipseClick}>
                    <MoreVert/>
                </IconButton>
            </span>
            </Tooltip>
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
                {isMobile && <div>
                    {SequenceMenuItems()}
                    <Divider/>
                </div>}
                <MenuItem
                    onClick={handlePrintReportClick}
                >
                    Print Report
                </MenuItem>
                <Divider/>
                <MenuItem
                    onClick={handleCutChitClick}
                >
                    Cut Chit...
                </MenuItem>
                <Divider/>
                <MenuItem
                    disabled={disableInitializeXREF}
                    onClick={handleInitializeJointClick}
                >
                    Initialize Joint
                </MenuItem>
                <MenuItem
                    disabled={disableConvertToDesktop}
                    onClick={handleConvertToDesktopClick}
                >
                    Convert to Desktop
                </MenuItem>
                {permissions?.isSuperUser === "Y" &&
                    <Divider/>
                }
                {permissions?.isSuperUser === "Y" &&
                    <MenuItem
                        onClick={handleManageOverridesClick}
                    >
                        Manage Overrides...
                    </MenuItem>
                }
            </Menu>
        </Grid>
        <Grid item xs={isMobile ? 12 : undefined}
              style={{paddingLeft: isMobile ? '' : '.5rem', paddingTop: isMobile ? '1.5rem' : ''}}
        >
            <Button
                style={{width: '100%'}}
                onClick={handleSignRecordClick}
                disabled={!isCurrentSequence || !canUserSignRecord()}
                startIcon={<DriveFileRenameOutlineOutlined/>}
                variant={'contained'}
            >
                Sign Record
            </Button>
        </Grid>
    </>
}