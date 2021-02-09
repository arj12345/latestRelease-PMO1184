import Divider from "@material-ui/core/Divider";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import React from "react";

const useStyles = makeStyles({
  table: {
    minWidth: 650
  }
});

export default function SignaturesTableBySeq({
  tableTitle,
  tableHeader,
  records
}) {
  const classes = useStyles();

  if (!records) return null;

  return (
    <Paper style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}>
      <Toolbar>
        <Typography
          className={classes.title}
          variant="h6"
          id="tableTitle"
          component="div"
          style={{ fontStyle: "italic" }}
        >
          {tableTitle}
        </Typography>
      </Toolbar>

      <TableContainer component={Paper}>
        <Divider style={{ backgroundColor: "darkBlue" }} />

        <Table
          className={classes.table}
          size="small"
          aria-label="a dense table"
        >
          <TableHead>
            <TableRow>
              <TableCell>Routing</TableCell>
              <TableCell align="right">Sign Type</TableCell>
              <TableCell align="right">User</TableCell>
              <TableCell align="right">Date Signed</TableCell>
              {/* <TableCell align="right">Protein&nbsp;(g)</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {records.map(row => (
              <TableRow key={row.signature.dateTime}>
                <TableCell component="th" scope="row">
                  {row.signature.routingType}
                </TableCell>
                <TableCell align="right">{row.signature.signType}</TableCell>
                <TableCell align="right">{row.signature.username}</TableCell>
                <TableCell align="right">{row.signature.dateTime}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
