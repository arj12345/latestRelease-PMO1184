import React from 'react';
import { withStyles, makeStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Paper from '@material-ui/core/Paper';

const StyledTableCell = withStyles(theme => ({
  head: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  body: {
    fontSize: 14,
  },
}))(TableCell);

const StyledTableRow = withStyles(theme => ({
  root: {
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.background.default,
    },
  },
}))(TableRow);

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

const useStyles = makeStyles({
  table: {
    minWidth: 700,
  },
});

const WeldProceduresTable =({weldProcedures}) => {
  const classes = useStyles();

  return (
    <TableContainer component={Paper}>
      <Table className={classes.table} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Dessert (100g serving)</StyledTableCell>
            <StyledTableCell align="right">Calories</StyledTableCell>
            <StyledTableCell align="right">Fat&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Carbs&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Protein&nbsp;(g)</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {weldProcedures.map((weldProcedure, index) => (
            <StyledTableRow key={index}>
              <StyledTableCell component="th" scope="row">
                {weldProcedure.wp_selected}
              </StyledTableCell>
              <StyledTableCell align="right">{weldProcedure.wp_tech_sht}</StyledTableCell>
              <StyledTableCell align="right">{weldProcedure.wp_revision}</StyledTableCell>
              <StyledTableCell align="right">{weldProcedure.wp_consum}</StyledTableCell>
              <StyledTableCell align="right">{weldProcedure.wp_proc}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

// {weldProcedures.map((weldProcedure, index) => (

//     <h6>{index} {weldProcedure.wp_selected} {weldProcedure.wp_tech_sht} {weldProcedure.wp_revision} {weldProcedure.wp_consum} {weldProcedure.wp_proc}
//      {weldProcedure.wp_pos1} {weldProcedure.wp_pos2} {weldProcedure.wp_pos3} {weldProcedure.wp_pos4} {weldProcedure.wp_pos5} {weldProcedure.wp_pos6}</h6>

// //   <RoutingCard
// //     key={index}
// //     operation={routing.operation}
// //     status={routing.status}
// //     dateCompleted={routing.dateCompleted}
// //     signatures={routing.signatures}
// //   />
// ))}


export default WeldProceduresTable;
