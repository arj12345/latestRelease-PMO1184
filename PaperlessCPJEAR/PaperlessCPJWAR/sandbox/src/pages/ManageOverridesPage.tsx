import React, {useEffect, useState} from "react";
import {AlertDialogProps, PillTab} from "@d604/origin-ui";
import {useNavigate, useParams} from "react-router-dom";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {
    DEFAULT_ERROR_ALERT_MESSAGE,
    DEFAULT_ERROR_ALERT_TITLE,
    Labels,
    SEARCH_ERROR_ALERT_MESSAGE,
    SEARCH_ERROR_ALERT_TITLE
} from "../constants/Strings";
import {
    Alert,
    Button,
    Card,
    CardContent,
    CardHeader,
    Divider,
    Grid,
    IconButton,
    Skeleton,
    Snackbar,
    Tabs,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {selectErsDetails, selectMyInfo, selectOverrides, selectProcessData} from "../redux/selectors";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../redux/store";
import AddIcon from '@mui/icons-material/Add';
import getProcessType from "../utils/ers";
import {ErsDetails} from "../model/ers/ersDetails";
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined';
import CategoryIcon from '@mui/icons-material/Category';

import {DisableOverride, GatherAllData, Overrides} from "../model/internal/Miscellaneous";
import AddOverridesDialog from "../components/dialogs/AddOverridesDialog";

import {loadAllErsRelatedData, updateRecentErslist} from "../redux/actions/super-thunks";
import {disableOverride, getOverrides, setAlertDialogProps} from "../redux/actions";
import {User} from "../model";
import {Options} from "../redux/common";
import axios from "../utils/axiosInstance";
import {D604DateFormat} from "../utils/DateFormatter";
import {OverridesBlankCanvasState} from "../svg/OverridesBlankCanvasState";

export default function ManageOverridesPage() {

    const dispatch: DispatchType = useDispatch();

    const theme = useTheme()

    const nav = useNavigate()

    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const {xref = ""} = useParams();

    const userInfoState = useSelector((state: RootState) => selectMyInfo(state))

    const userInfo: User | null = userInfoState?.data

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref))

    const ersDetails: ErsDetails | null = ersDetailsState?.data

    const processType = ersDetails ? getProcessType(ersDetails) : ""

    const sequence = ersDetails ? ersDetails.sequence : ""

    const gatherAllDataState = useSelector((state: RootState) => selectProcessData(state, xref, sequence, processType))

    const gatherAllData: GatherAllData | null = gatherAllDataState?.data

    const overridesState = useSelector((state: RootState) => selectOverrides(state, xref, sequence, processType));

    const overrides: Overrides[] | null = overridesState?.data

    const [isOpenAdd, setIsOpenAdd] = useState<boolean>(false);

    const [displayOverrides, setDisplayOverrides] = React.useState(overrides)

    const isLoading = (ersDetailsState?.isFetching || gatherAllDataState?.isFetching || overridesState?.isFetching) || (!ersDetailsState || !gatherAllDataState || !overridesState)


    const [openSnackBar, setOpenSnackBar] = React.useState(false)

    const [snackBarMessage, setSnackBarMessage] = React.useState("")

    const [valuePillTabs, setValuePillTabs] = React.useState('0');

    const cancelTokenSource = axios.CancelToken.source();

    useEffect(() => {
        (async () => {
            if (!ersDetails && xref) {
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
    }, [])

    useEffect(() => {
        setDisplayOverrides(overrides)
    }, [overrides]);

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    const handleAllClick = () => {
        setDisplayOverrides(overrides)
    }

    const handleActiveClick = () => {
        const activeOverrides = overrides?.filter(override => override.active === "Y")

        if (activeOverrides) {
            setDisplayOverrides(activeOverrides)
        }
    }

    const handleInactiveClick = () => {
        const inactiveOverrides = overrides?.filter(override => override.active === "N")

        if (inactiveOverrides) {
            setDisplayOverrides(inactiveOverrides)
        }
    }

    const handleDisableOverrideService = (item: Overrides) => {

        const payload: DisableOverride = {
            xrefId: item.id.xrefId,
            xrefSeq: item.id.xrefSeq,
            badge: item.id.badge,
            processType: item.id.processType,
            routingType: item.id.routingType,
            validationType: item.id.validationType,
            disabledUsername: userInfo?.userid || "",
            disabledBadge: userInfo?.badge || ""
        }

        const alertDialogProps: AlertDialogProps = {
            title: DEFAULT_ERROR_ALERT_TITLE,
            message: DEFAULT_ERROR_ALERT_MESSAGE,
            open: true,
            onClose: handleCloseAlertDialog,
            variant: "error"
        };


        const getOptions: Options = {
            cancelTokenSource,
            forceRefresh: true
        };

        dispatch(disableOverride(getOptions, payload, xref)).then((value) => {
            if (value?.success) {
                setSnackBarMessage("Override disabled!")
                setOpenSnackBar(true)
                dispatch(getOverrides(getOptions, xref, sequence, processType)).then((value) => {
                }).catch((_) => {
                    throw Error
                });
            } else {
                dispatch(setAlertDialogProps(alertDialogProps));
            }
        }).catch((_) => {
            dispatch(setAlertDialogProps(alertDialogProps));
        });


    }


    const handleDisableOverride = (item: Overrides) => {
        // set open to true on disable override dialog
        // set selected override to the one the button was pressed on

        const alertDialogProps: AlertDialogProps = {
            title: 'Disable Override?',
            message: 'You are about to disable this Override. This action can\'t be undone.',
            open: true,
            onClose: handleCloseAlertDialog,
            action: "Cancel",
            secondaryAction: "Disable",
            onAction: handleCloseAlertDialog,
            onSecondaryAction: () => handleDisableOverrideService(item),
            variant: 'warning'
        };

        dispatch(setAlertDialogProps(alertDialogProps));
    }

    const handleSnackBarClose = () => {
        setOpenSnackBar(false)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setValuePillTabs(newValue)
    }

    return (
        <>
            {!isLoading ?
                <>
                    {ersDetails && gatherAllData && processType ?
                        <AddOverridesDialog isOpen={isOpenAdd} setIsOpen={setIsOpenAdd} processType={processType}
                                            gatherAllData={gatherAllData} sequence={sequence}
                                            setOpenSnackBar={setOpenSnackBar} setSnackBarMessage={setSnackBarMessage}/>
                        :
                        null
                    }
                    <PageHeader title={Labels.MANAGE_OVERRIDES_TITLE} toolbar={<Grid item xs={isMobile ? 12 : undefined}
                                                                                     style={{
                                                                                         paddingLeft: isMobile ? '' : '.5rem',
                                                                                         paddingTop: isMobile ? '1.5rem' : ''
                                                                                     }}
                    >
                        <Button
                            style={{width: '100%', paddingLeft: ".5rem"}}
                            onClick={() => setIsOpenAdd(true)}
                            variant={'contained'}>
                            <AddIcon style={{marginRight: ".5rem"}}/> ADD OVERRIDE
                        </Button>
                    </Grid>}/>
                    {overrides && overrides.length > 0 ?
                        <>
                            <Tabs TabIndicatorProps={{
                                style: {display: 'none'}
                            }} value={valuePillTabs} onChange={handleChange}>
                                <PillTab value={"0"} label={"All " + "(" + overrides?.length + ")"}
                                         onClick={handleAllClick}/>
                                <PillTab
                                    value={"1"}
                                    label={"Active " + "(" + overrides?.filter(override => override.active === "Y").length + ")"}
                                    onClick={handleActiveClick}/>
                                <PillTab
                                    value={"2"}
                                    label={"Inactive " + "(" + overrides?.filter(override => override.active === "N").length + ")"}
                                    onClick={handleInactiveClick}/>
                            </Tabs>
                            <Grid container spacing={3}>
                                {displayOverrides?.map((item: Overrides, index: number) => {
                                    return (
                                        <Grid key={index} item xs={isMobile ? 12 : 4} sx={{paddingTop: "0"}}>
                                            <Card style={{height: "100%"}}>
                                                <CardHeader
                                                    style={{paddingBottom: "0"}}
                                                    action={<Tooltip title={item.active == "N" ? "" : "Disable"}>
                                                        <span>
                                                            <IconButton disabled={item.active == "N"}
                                                                    onClick={() => handleDisableOverride(item)}>
                                                                <PersonOffOutlinedIcon/>
                                                            </IconButton>
                                                        </span>
                                                    </Tooltip>
                                                    }
                                                    title={
                                                        <Typography variant={"subtitle1"}
                                                                    color={item.active == "N" ? "text.disabled" : ""}>
                                                            Badge: {item.id.badge}
                                                        </Typography>
                                                    }
                                                    subheader={
                                                        <Typography variant={"body2"}
                                                                    color={item.active == "N" ? "text.disabled" : "textPrimary"}>
                                                            Override for {item.id.routingType}
                                                        </Typography>


                                                    }

                                                />

                                                <CardContent>
                                                    <div style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        marginBottom: "1rem"
                                                    }}>
                                                        <CategoryIcon
                                                            style={{color: item.active == "N" ? theme.palette.text.disabled : theme.palette.primary.dark}}/>
                                                        <Typography variant="body2"
                                                                    color={item.active == "N" ? "text.disabled" : "primary.dark"}
                                                                    style={{marginLeft: ".5rem"}}>
                                                            {"Type: " + item.id.validationType}
                                                        </Typography>
                                                    </div>

                                                    <Typography variant="overline" style={{marginTop: "1.5rem"}}
                                                                color={item.active == "N" ? "text.disabled" : "textSecondary"}>
                                                        OVERRIDE COMMENTS
                                                    </Typography>
                                                    <Typography variant="body1"
                                                                color={item.active == "N" ? "text.disabled" : ""}
                                                                style={{overflowWrap: "anywhere"}}>
                                                        {item.overrideComment}
                                                    </Typography>
                                                    <Divider style={{
                                                        marginLeft: "-1.5rem",
                                                        marginRight: "-1.5rem",
                                                        marginTop: "1rem",
                                                        marginBottom: "1rem"
                                                    }}/>

                                                    <div style={{display: "flex"}}>
                                                        <div style={{display: "flex", flexDirection: "column"}}>
                                                            <Typography variant="caption" color="text.disabled"
                                                                        marginBottom={"1rem"}>
                                                                {"Created: " + (item.enabledTime ? D604DateFormat(item.enabledTime) : "--")}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.disabled">
                                                                {"Creator Badge: " + (item.enabledBadge || "--")}
                                                            </Typography>
                                                        </div>

                                                        <div style={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            marginLeft: "1.5rem"
                                                        }}>
                                                            <Typography variant="caption" color="text.disabled"
                                                                        marginBottom={"1rem"}>
                                                                {"Disabled: " + (item.disabledTime ? D604DateFormat(item.disabledTime) : "--")}
                                                            </Typography>

                                                            <Typography variant="caption" color="text.disabled">
                                                                {"Disabled by badge: " + (item.disabledBadge || "--")}
                                                            </Typography>
                                                        </div>
                                                    </div>


                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    )
                                })}
                            </Grid>
                            <Snackbar
                                anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
                                open={openSnackBar}
                                onClose={handleSnackBarClose}
                                //message={snackBarMessage}
                                autoHideDuration={6000}
                            >
                                <Alert
                                    onClose={handleSnackBarClose}
                                    severity="success"

                                    sx={{width: '100%'}}
                                >
                                    {snackBarMessage}
                                </Alert>
                            </Snackbar>
                        </>
                        :
                        <Grid
                            sx={{marginTop: '20rem'}}
                            item
                            container
                            textAlign={'center'}
                            justifyContent={'center'}
                            alignItems={'center'}
                            direction={'column'}
                        >
                            <Grid item><OverridesBlankCanvasState/></Grid>
                            <Grid item><Typography variant="h5">No Overrides Yet! </Typography></Grid>
                            <Grid item><Typography color={'textSecondary'} variant="subtitle2" sx={{maxWidth: '28rem'}}>There
                                are currently no Overrides for this record. Use the button in the toolbar above to start
                                adding them. </Typography></Grid>

                        </Grid>
                    }


                </>
                :
                <Skeleton width={"100%"} height={"80vh"}/>}
        </>
    );
}


