import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Typography from "@material-ui/core/Typography";
import Toolbar from "@material-ui/core/Toolbar";
import Paper from "@material-ui/core/Paper";
import Divider from "@material-ui/core/Divider";
import {convertUTCDateToLocalDate} from "../helpers/cpjUtils";

const useStyles = makeStyles({
  table: {
    minWidth: 650
  }
});

export default function CommentsTableBySeq({
  tableTitle,
  tableHeader,
  records
}) {
  const classes = useStyles();

  // console.log("SEQ VIEWER TABLE DATA:" + records)

  if (!records) return null;

  // console.log("Records Length:" + records.length);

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
              <TableCell></TableCell>
              <TableCell align="left">Comment</TableCell>
              <TableCell align="left">Process</TableCell>
              <TableCell align="left">Deficiency</TableCell>
              <TableCell align="left">Sequence</TableCell>
              <TableCell align="left">ES Name</TableCell>
              <TableCell align="left">Badge</TableCell>
              <TableCell align="left">Department</TableCell>
              <TableCell align="left">Created Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records.length > 0 ? (
              records.map((row, index) => (
                <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {index + 1}
                  </TableCell>
                  <TableCell align="left">{row.comment ? row.comment : row.comments}</TableCell>  
                  <TableCell align="left">{row.processCode ? row.processCode + " " + row.processDescription : ""}</TableCell>  
                  <TableCell align="left">{row.deficiencyCode ? row.deficiencyCode + " " + row.deficiencyDescription: ""}</TableCell>  
                  <TableCell align="left">{row.sequence ? row.sequence : row.xrefSeq}</TableCell>  
                  <TableCell align="left">{row.name ? row.name : row.username}</TableCell>
                  <TableCell align="left">{row.badge}</TableCell>
                  <TableCell align="left">{row.dept ? row.dept : row.department}</TableCell>
                  <TableCell align="left">{row.date ? row.date : convertUTCDateToLocalDate(new Date(row.dateTime))}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell align="left">No Records Found</TableCell>{" "}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
