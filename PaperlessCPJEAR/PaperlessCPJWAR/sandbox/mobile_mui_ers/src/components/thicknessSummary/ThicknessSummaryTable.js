import Checkbox from "@material-ui/core/Checkbox";
import { green } from "@material-ui/core/colors";
import Paper from "@material-ui/core/Paper";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import React, { useState } from "react";
import ThicknessSummaryCard from "./ThicknessSummaryCard";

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
        "&:nth-of-type(odd)": {
            // backgroundColor: theme.palette.background.default
        }
    }
}))(TableRow);

const useStyles = makeStyles({
    table: {
        minWidth: 700
    }
});

const ThicknessSummaryTable = ({ thicknessSummaryData }) => {

    const classes = useStyles();

    return (
        <TableContainer component={Paper}>
            {/* <Table className={classes.table} aria-label="customized table"> */}
            <Table>
                <TableHead>
                    <TableRow>
                        <StyledTableCell align="left">Layer</StyledTableCell>
                        <StyledTableCell align="left">Washer</StyledTableCell>
                        <StyledTableCell align="left">T1</StyledTableCell>
                        <StyledTableCell align="left">T2</StyledTableCell>
                        <StyledTableCell align="left">T3</StyledTableCell>
                        <StyledTableCell align="left">Kind</StyledTableCell>
                        <StyledTableCell align="left">Type</StyledTableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {thicknessSummaryData.layers.map((layerData, index) => (
                        <ThicknessSummaryCard
                            layer={index + 1}
                            washer={layerData.washer}
                            t1={layerData.T1}
                            t2={layerData.T2}
                            t3={layerData.T3}
                            kind={layerData.kind}
                            type={layerData.type}
                        />
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default ThicknessSummaryTable;
