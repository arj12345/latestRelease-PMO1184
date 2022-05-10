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
import WeldProcedureCard from "./WeldProcedureCard";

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

const WeldProceduresTable = ({weldProcedures, xref, handleSubmit, setLoadingState, activateSelect, setOpenSignDrawer}) => {

  const classes = useStyles();

  return (
    <TableContainer component={Paper}>
      {/* <Table className={classes.table} aria-label="customized table"> */}
      <Table>
        <TableHead>
          <TableRow>
            {activateSelect ? (
              <StyledTableCell align="left">Select/Deselect</StyledTableCell>
              ):null}
            <StyledTableCell align="left">ACT</StyledTableCell>
            <StyledTableCell align="left">Technique Sheet</StyledTableCell>
            <StyledTableCell align="left">Rev</StyledTableCell>
            <StyledTableCell align="left">Electrode</StyledTableCell>
            <StyledTableCell align="left">Procedure</StyledTableCell>
            <StyledTableCell align="left">Position 1</StyledTableCell>
            <StyledTableCell align="left">Position 2</StyledTableCell>
            <StyledTableCell align="left">Position 3</StyledTableCell>
            <StyledTableCell align="left">Position 4</StyledTableCell>
            <StyledTableCell align="left">Position 5</StyledTableCell>
            <StyledTableCell align="left">Position 6</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {weldProcedures.map((weldProcedure, index) => (
                <WeldProcedureCard  
                key={index} 
                xref={xref}
                selected={weldProcedure.wp_selected}
                wp_prev_sel={weldProcedure.wp_prev_sel}
                techniqueSheet={weldProcedure.wp_tech_sht}
                revision={weldProcedure.wp_revision}
                electrode={weldProcedure.wp_consum}
                procedure={weldProcedure.wp_proc}
                position1={weldProcedure.wp_pos1}
                position2={weldProcedure.wp_pos2}
                position3={weldProcedure.wp_pos3}
                position4={weldProcedure.wp_pos4}
                position5={weldProcedure.wp_pos5}
                position6={weldProcedure.wp_pos6}
                sql_org_valu={weldProcedure.sql_org_valu}
                setLoadingState={setLoadingState}
                activateSelect={activateSelect}
                handleSubmit={handleSubmit}
                setOpenSignDrawer={setOpenSignDrawer}
                />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default WeldProceduresTable;
