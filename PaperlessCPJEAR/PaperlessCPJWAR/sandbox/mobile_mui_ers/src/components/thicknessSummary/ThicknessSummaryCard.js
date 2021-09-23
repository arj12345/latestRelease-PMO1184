import { CircularProgress } from "@material-ui/core/";
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Switch from "@material-ui/core/Switch";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import axios from "axios";
import React, { useState } from "react";
import { EBDT_BASE } from "../../Constants";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";

const theme = createMuiTheme({});

const StyledTableCell = withStyles(theme => ({
    head: {
        // backgroundColor: "#ECF0F1",
        // color: theme.palette.common.blue
    },
    body: {
        fontSize: 14
    }
}))(TableCell);

const StyledTableRow = withStyles(theme => ({
    root: {
        // "&:nth-of-type(odd)": {
        // backgroundColor: theme.palette.background.default
        // }
    }
}))(TableRow);

const useStyles = makeStyles({
    table: {
        minWidth: 700
    },
});

theme.overrides = {
    MuiSwitch: {
        track: {
            '$checked$checked + &': {
                backgroundColor: '#3498db !important'
            }
        },
        switchBase: {
            '&$checked': {
                color: '#3498db !important'
            }
        }
    },
};


const ThicknessSummaryCard = props => {
    const {
        layer,
        washer,
        t1,
        t2,
        t3,
        kind,
        type
    } = props;

    const classes = useStyles();

    return (
        <>
            <StyledTableRow>
                <StyledTableCell align="left">{layer}</StyledTableCell>
                <StyledTableCell align="left">{washer}</StyledTableCell>
                <StyledTableCell align="left">{t1}</StyledTableCell>
                <StyledTableCell align="left">{t2}</StyledTableCell>
                <StyledTableCell align="left">{t3}</StyledTableCell>
                <StyledTableCell align="left">{kind}</StyledTableCell>
                <StyledTableCell align="left">{type}</StyledTableCell>
            </StyledTableRow>
        </>
    );
};

export default ThicknessSummaryCard;
