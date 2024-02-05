import React, { useEffect } from "react";
import { OriginBreadcrumbs, UnderConstructionPage } from "@d604/origin-ui";
import { useParams } from "react-router-dom";
import { ROUTES } from "../constants/Urls";
import { PageHeader } from "../components/header/PageHeader";
import { Labels } from "../constants/Strings";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";
import { Alert, Autocomplete, Button, Card, CardContent, CardHeader, Chip, CircularProgress, Collapse, Grid, TextField, Typography, styled, useMediaQuery, useTheme } from "@mui/material";
import { selectErsDetails, selectOverrides } from "../redux/selectors";
import { useDispatch, useSelector } from "react-redux";
import { DispatchType, RootState } from "../redux/store";

import getProcessType from "../utils/ers";
import { ErsDetails } from "../model/ers/ersDetails";

import { Overrides } from "../model/internal/Miscellaneous";

export default function ManageOverridesPage() {


    const CardHeaderStyle = styled('div')(({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        // position:'relative',
        // top:'-1.5rem',
        // float:'right',
        // borderRadius:'0 0 .5rem .5rem',
        // display:'inline',
        // padding:'.125rem 1rem'
    }));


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
                style={{width: '100%'}}
                onClick={undefined}
                //disabled={!isCurrentSequence}
                //startIcon={<DriveFileRenameOutlineOutlined/>}
                variant={'contained'}>
                ADD OVERRIDE
            </Button>
        </Grid>}/>
            {/* <UnderConstructionPage/> */}
            {overrides?.map((item: Overrides, index: number) => {
                return (
                    <Card style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                        <CardHeader
                            title={
                                <Grid container direction="row"justifyContent="flex-start" alignItems="center">
                                    <Typography variant="h5" >
                                        {item.id.badge}
                                    </Typography>

                                    <Chip label={item.id.validationType} size="small"  sx={{ backgroundColor: theme.palette.primary.main, color: "white", margin: "1rem"}} />
                                </Grid>
                            }
                            subheader="Routing: ${item.id.routingType}" 


                        />

                        <CardContent>


                        </CardContent>
                    </Card>
                )
            })}



        </>
    );
}