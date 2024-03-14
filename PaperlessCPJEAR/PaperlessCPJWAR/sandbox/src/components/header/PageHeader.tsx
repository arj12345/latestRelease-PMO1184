import {AlertStack, OriginBreadcrumbs} from "@d604/origin-ui";
import React, {useContext} from "react";
import {PageHeaderProps} from "./PageHeaderProps";
import {BreadcrumbsAdapter} from "./helper/BreadcrumbsAdapter";
import {Grid, Typography} from "@mui/material";
import {AppContext} from "../../utils/LayoutWrapper";


export function PageHeader(props: PageHeaderProps) {

    const {title, toolbar} = props
    const {alerts} = useContext(AppContext)

    return <>
        <Grid container style={{margin: '2.5rem 0', display: 'flex', alignItems: 'center'}}>
            <Grid item xs={6}>
                <Typography variant={'h4'}>{title}</Typography>
                <OriginBreadcrumbs crumbs={BreadcrumbsAdapter()}/>
            </Grid>
            <Grid item flex={1}/>
            {toolbar}
        </Grid>
        <AlertStack style={{marginBottom: alerts.length ? '1.5rem' : ''}} alerts={alerts}/>
        </>
}