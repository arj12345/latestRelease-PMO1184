import { Typography } from "@material-ui/core";
import { Divider, Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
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
            backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
        }
    },
}));

const ThicknessSummary = ({
    thicknessSummaryData,
    bayDesignReqs
}) => {
    const classes = useStyles();
    const title = "Thickness Summary";
    debugger

    return (
        <>
            <Divider />
            <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
                <ExpansionPanelSummary expandIcon={
                    <Tooltip title="Hide/Show" placement="bottom">
                        <ExpandMoreIcon />
                    </Tooltip>
                }>
                    <AccountTreeOutlinedIcon style={{ marginRight: "10px" }} />
                    <Typography variant="h6"> {title}</Typography>
                </ExpansionPanelSummary>
                {thicknessSummaryData && thicknessSummaryData.layers.length > 0 ? (
                    <Grid container direction="column">
                        <ThicknessSummaryTable
                            thicknessSummaryData={thicknessSummaryData}
                        />
                    </Grid>
                ) : null}
            </ExpansionPanel>
        </>
    );
};

export default ThicknessSummary;
