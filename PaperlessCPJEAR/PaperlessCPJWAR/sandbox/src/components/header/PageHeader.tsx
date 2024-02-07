import {OriginBreadcrumbs} from "@d604/origin-ui";
import React from "react";
import {PageHeaderProps} from "./PageHeaderProps";
import {BreadcrumbsAdapter} from "./helper/BreadcrumbsAdapter";
import {Grid, Typography} from "@mui/material";


export function PageHeader(props: PageHeaderProps) {

    const {title, toolbar} = props

    return (
        <Grid container style={{margin: '2.5rem 0', display: 'flex', alignItems: 'center'}}>
            <Grid item xs={6}>
                <Typography variant={'h4'}>{title}</Typography>
                <OriginBreadcrumbs crumbs={BreadcrumbsAdapter()}/>
            </Grid>
            <Grid item flex={1}/>
            {toolbar}
        </Grid>
    )
}