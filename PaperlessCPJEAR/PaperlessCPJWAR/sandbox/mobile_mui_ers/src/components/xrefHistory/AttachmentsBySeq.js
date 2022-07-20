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
import { convertUTCDateToLocalDate } from '../helpers/cpjUtils';

const useStyles = makeStyles({
  table: {
    minWidth: 650
  }
});

export default function AttachmentsBySeq({
  tableTitle,
  tableHeader,
  sequence,
  records
}) {
  const classes = useStyles();

  if (!records) return null;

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
              <TableCell>Attachment</TableCell>
              <TableCell align="left">Sequence</TableCell>
              <TableCell align="left">Badge</TableCell>
              <TableCell align="left">File Type</TableCell>
              <TableCell align="left">Time Added</TableCell>
              <TableCell align="left">Status</TableCell>
              <TableCell align="left">Comment</TableCell>
              <TableCell align="left">Modified Time</TableCell>
              <TableCell align="left">Modified Badge</TableCell>
              <TableCell align="left">Modified Comment</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records.length > 0 ? (
              records.map((row, index) => (
                  (row.xrefSeq === sequence ? 
                    <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {row.attachmentTitle}
                  </TableCell>
                  <TableCell align="left">{row.xrefSeq}</TableCell>
                  <TableCell align="left">{row.badge}</TableCell>
                  <TableCell align="left">{row.attachmentType}</TableCell>
                  <TableCell align="left">{convertUTCDateToLocalDate(new Date(row.createdTime))}</TableCell>
                  <TableCell align="left">{row.status}</TableCell>
                  <TableCell align="left">{row.attachmentComment}</TableCell>
                  <TableCell align="left">{(row.modifiedTime ? convertUTCDateToLocalDate(new Date(row.modifiedTime)) : "")}</TableCell>
                  <TableCell align="left">{row.modifiedBadge}</TableCell>
                  <TableCell align="left">{row.modifiedComment}</TableCell>
                </TableRow>
                    : null)
                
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
