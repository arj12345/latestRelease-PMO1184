import Paper from "@material-ui/core/Paper";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import React from "react";

const StyledTableCell = withStyles(theme => ({
  head: {
    backgroundColor: "#ECF0F1",
    color: theme.palette.common.blue
  },
  body: {
    fontSize: 14
  }
}))(TableCell);

const StyledTableRow = withStyles(theme => ({
  root: {
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.background.default
    }
  }
}))(TableRow);

const useStyles = makeStyles({
  table: {
    minWidth: 700
  }
});

const WeldProceduresTable = ({ weldProcedures }) => {
  const classes = useStyles();

  return (
    <TableContainer component={Paper}>
      <Table className={classes.table} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="left">ACT</StyledTableCell>
            <StyledTableCell align="left">Actions</StyledTableCell>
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
            <StyledTableRow key={index}>
              <StyledTableCell align="left">
                {weldProcedure.wp_selected}
              </StyledTableCell>
              <StyledTableCell align="left">
                ACTIONS S or D ?
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_tech_sht}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_revision}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_consum}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_proc}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos1}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos2}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos3}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos4}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos5}
              </StyledTableCell>
              <StyledTableCell align="left">
                {weldProcedure.wp_pos6}
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default WeldProceduresTable;
