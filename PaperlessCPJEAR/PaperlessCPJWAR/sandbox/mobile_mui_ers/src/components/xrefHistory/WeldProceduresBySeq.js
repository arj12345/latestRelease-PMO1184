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
import Divider from "@material-ui/core/Divider";
import React from "react";

const useStyles = makeStyles({
  table: {
    minWidth: 650
  }
});

export default function WeldProceduresBySeq({
  tableTitle,
  tableHeader,
  records
}) {
  const classes = useStyles();

  if (!records) return null;

  if (records.responseCode === "FAIL")
  return (
    <>
      <Paper
        style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}
      >
        <Toolbar style={{ color: "#130f40" }}>
          <Typography
            variant="h6"
            component="div"
            style={{ fontStyle: "italic" }}
          >
            Weld Procedures
          </Typography>
        </Toolbar>
        <Divider style={{ backgroundColor: "darkBlue" }} />
        <Typography variant="h6" style={{ color: "red" }}>
          {records.message}
        </Typography>
      </Paper>
    </>
  );

  return (
    <Paper style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}>
      <Toolbar style={{ color: "#130f40" }}>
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
              <TableCell>ACT</TableCell>
              <TableCell align="right">Technique Sheet</TableCell>
              <TableCell align="right">Rev</TableCell>
              <TableCell align="right">Electrode</TableCell>
              <TableCell align="right">Procedure</TableCell>
              <TableCell align="right">Position 1</TableCell>
              <TableCell align="right">Position 2</TableCell>
              <TableCell align="right">Position 3</TableCell>
              <TableCell align="right">Position 4</TableCell>
              <TableCell align="right">Position 5</TableCell>
              <TableCell align="right">Position 6</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records.length > 0 ? (
              records.map((row, index) => (
                <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {row.wp_selected}
                  </TableCell>
                  <TableCell align="right">{row.wp_tech_sht}</TableCell>
                  <TableCell align="right">{row.wp_revision}</TableCell>
                  <TableCell align="right">{row.wp_consum}</TableCell>
                  <TableCell align="right">{row.wp_proc}</TableCell>
                  <TableCell align="right">{row.wp_pos1}</TableCell>
                  <TableCell align="right">{row.wp_pos2}</TableCell>
                  <TableCell align="right">{row.wp_pos3}</TableCell>
                  <TableCell align="right">{row.wp_pos4}</TableCell>
                  <TableCell align="right">{row.wp_pos5}</TableCell>
                  <TableCell align="right">{row.wp_pos6}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell align="left">No Records Found</TableCell>{" "}
              </TableRow>
            )}{" "}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
