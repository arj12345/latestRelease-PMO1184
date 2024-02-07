import React, { useEffect } from "react";
import { OriginBreadcrumbs, UnderConstructionPage } from "@d604/origin-ui";
import { useParams } from "react-router-dom";
import { ROUTES } from "../constants/Urls";
import { PageHeader } from "../components/header/PageHeader";
import { Labels } from "../constants/Strings";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";
import {
    Alert,
    Autocomplete,
    Button,
    Card,
    CardContent,
    CardHeader,
    Chip,
    CircularProgress,
    Collapse,
    Grid,
    TextField,
    Typography,
    styled,
    useMediaQuery,
    useTheme,
    IconButton,
    Divider
} from "@mui/material";
import { selectErsDetails, selectOverrides } from "../redux/selectors";
import { useDispatch, useSelector } from "react-redux";
import { DispatchType, RootState } from "../redux/store";
import AddIcon from '@mui/icons-material/Add';
import getProcessType from "../utils/ers";
import { ErsDetails } from "../model/ers/ersDetails";
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined';
import CategoryIcon from '@mui/icons-material/Category';

import { Overrides } from "../model/internal/Miscellaneous";

export default function ManageOverridesPage() {


    // const CardHeaderStyle = styled('div')(({ theme }) => ({
    //     backgroundColor: theme.palette.primary.main,
    //     // position:'relative',
    //     // top:'-1.5rem',
    //     // float:'right',
    //     // borderRadius:'0 0 .5rem .5rem',
    //     // display:'inline',
    //     // padding:'.125rem 1rem'
    // }));


    //const dispatch: DispatchType = useDispatch();

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const { xref = "" } = useParams();
    //const xref = "9ZW4Q"

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref))

    const ersDetails: ErsDetails | null = ersDetailsState?.data

    const [processType, setProcessType] = React.useState("")

    const [sequence, setSequence] = React.useState("")

    //const [overrides, setOverrides] = React.useState([])

    const overridesState = useSelector((state: RootState) => selectOverrides(state, xref, sequence, processType));

    const overrides: Overrides[] | null = overridesState?.data

    //console.log(processType)
    // console.log(ersDetails)
    console.log(overridesState)
    console.log(overrides)
    console.log(xref)

    //Function to help convert DB timestamp to a more user friendly UI date and time.  This applies to CPJ DB records only and not ERS timestamps.
    const convertUTCDateToLocalDate = (dateString: string) => {
        const date = new Date(dateString)

        const localDate = new Date(
            date.getTime() + date.getTimezoneOffset() * 60 * 1000
        );

        const offset = date.getTimezoneOffset() / 60;
        const hours = date.getHours();

        localDate.setHours(hours + offset);
        const intlDateTime = new Intl.DateTimeFormat('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(localDate)
        // console.log(intlDateTime)

        return intlDateTime;
    };

    useEffect(() => {
        if (ersDetails) {
            setProcessType(getProcessType(ersDetails))

            setSequence(ersDetails.sequence)
        }
    }, []);

    return (
        <>
            <PageHeader title={Labels.MANAGE_OVERRIDES_TITLE} toolbar={<Grid item xs={isMobile ? 12 : undefined}
              style={{paddingLeft: isMobile ? '' : '.5rem', paddingTop: isMobile ? '1.5rem' : ''}}
        >
            <Button
                style={{width: '100%', paddingLeft: ".5rem"}}
                onClick={undefined}
                //disabled={!isCurrentSequence}
                //startIcon={<DriveFileRenameOutlineOutlined/>}
                variant={'contained'}>
                <AddIcon style={{marginRight: ".5rem"}}/> ADD OVERRIDE
            </Button>
        </Grid>}/>
            {/* <UnderConstructionPage/> */}
            <Grid container spacing={3}  >
            {overrides?.map((item: Overrides, index: number) => {
                return (
                    <Grid item xs={isMobile ? 12 : 4}  sx={{paddingTop:"0"}}>
                    <Card>
                        <CardHeader
                            style={{paddingBottom: "0"}}
                            action={<IconButton disabled={item.active=="N" ? true : false}>
                                <PersonOffOutlinedIcon/>
                                </IconButton>
                                }
                            title={
                                <Typography variant={"subtitle1"}>
                                    Badge: {item.id.badge}
                                </Typography>
                                }
                            subheader={
                                <Typography variant={"body2"} color={"textPrimary"}>
                                    Override for {item.id.routingType}
                                </Typography>


                            }

                        />

                        <CardContent>
                            {/*<Grid container direction="row"justifyContent="flex-start" alignItems="center">*/}
                            <div style={{display: "flex", alignItems: "center", marginBottom: "1rem"}}>
                                <CategoryIcon style={{color: theme.palette.primary.dark}}/>
                                <Typography variant="body2" color="primary.dark" style={{marginLeft: ".5rem"}}>
                                    {"Type: " + item.id.validationType}
                                </Typography>
                            </div>
                            {/*</Grid>*/}
                            <Typography variant="overline" style={{marginTop:"1.5rem"}} color="textSecondary">
                                OVERRIDE COMMENTS
                            </Typography>
                            <Typography variant="body1">
                                {item.overrideComment}
                            </Typography>
                            <Divider style={{marginLeft: "-1.5rem", marginRight: "-1.5rem", marginTop: "1rem", marginBottom: "1rem"}}/>
                            {/*<Grid container direction="row"justifyContent="flex-start">*/}
                            <div style={{display: "flex"}}>
                                <div style={{display: "flex", flexDirection: "column"}}>
                                <Typography variant="caption" color="textSecondary">
                                    {"Created: " + (item.enabledTime ? convertUTCDateToLocalDate(item.enabledTime) : "--")}
                                </Typography>
                                <Typography variant="caption" color="textSecondary">
                                    {"Creator Badge: " + (item.enabledBadge || "--")}
                                </Typography>
                                </div>

                                <div style={{display: "flex", flexDirection: "column", marginLeft:"2rem"}}>
                                <Typography variant="caption" color="textSecondary">
                                    {"Disabled: " + (item.disabledTime ? convertUTCDateToLocalDate(item.disabledTime) : "--")}
                                </Typography>

                                <Typography variant="caption" color="textSecondary">
                                    {"Disabled by badge: " + (item.disabledBadge || "--")}
                                </Typography>
                                </div>
                            </div>
                            {/*</Grid>*/}

                        </CardContent>
                    </Card>
                            </Grid>
                )
            })}
            </Grid>



        </>
    );
}