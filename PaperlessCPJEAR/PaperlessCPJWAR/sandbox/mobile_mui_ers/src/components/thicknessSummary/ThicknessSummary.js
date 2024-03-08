import { Typography } from "@material-ui/core";
import { Divider, Grid } from "@material-ui/core/";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Fab from "@material-ui/core/Fab";
import Tooltip from "@material-ui/core/Tooltip";
import { Edit, MenuBook } from "@material-ui/icons/";
import AccountTreeOutlinedIcon from "@material-ui/icons/AccountTreeOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React, { useState } from "react";
import styled from "styled-components";
import { makeStyles } from '@material-ui/core/styles';
import ThicknessSummaryTable from "./ThicknessSummaryTable";

const UserInfoStyle = styled.a`
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
`;

const useStyles = makeStyles((theme) => ({
    fab: {
        left: theme.spacing(1),
        color: "white",
        backgroundColor: "#3498db",
        "&:hover": {
            backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
        }
    },
}));

const ThicknessSummary = ({
    thicknessSummaryData
}) => {
    const classes = useStyles();
    const title = "Thickness Summary";

    return (
        <>
            <Divider />
            <Accordion defaultExpanded style={{ marginTop: "10px" }}>
                <AccordionSummary expandIcon={
                    <Tooltip title="Hide/Show" placement="bottom">
                        <ExpandMoreIcon />
                    </Tooltip>
                }>
                    <AccountTreeOutlinedIcon style={{ marginRight: "10px" }} />
                    <Typography variant="h6"> {title}</Typography>
                </AccordionSummary>
                {thicknessSummaryData && thicknessSummaryData.layers && thicknessSummaryData.layers.length > 0 ? (
                    <Grid container direction="column">
                        <ThicknessSummaryTable
                            thicknessSummaryData={thicknessSummaryData}
                        />
                    </Grid>
                ) : null}
            </Accordion>
        </>
    );
};

export default ThicknessSummary;
