import React from 'react'
import { Box, Container, Divider, Grid, LinearProgress, Typography } from "@material-ui/core/";
import { XREFContext } from "../contextStore/xref-context";

export default function AdminPageHeader({ pageTitle }) {

    const ctx = React.useContext(XREFContext);

    return (
        <>
            <Typography style={{ fontSize: "1.2rem" }} align="center">
                Welcome {ctx.userInfo.givenname} to {pageTitle}
            </Typography>
            <Typography style={{ fontSize: "1.2rem" }} align="center">
                {ctx.xref} Sequence {ctx.thisXREF.sequence}
            </Typography>
            <Typography style={{ fontSize: "1.2rem" }} align="center">
                Current Routing: {ctx.thisXREF.currentRouting ? ctx.thisXREF.currentRouting : ctx.thisXREF.nextJob}
            </Typography>
        </>
    )
}
