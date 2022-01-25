import Divider from "@material-ui/core/Divider";
import Paper from "@material-ui/core/Paper";
import Box from "@material-ui/core/Box";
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
import { convertUTCDateToLocalDate, getLayer } from "../helpers/cpjUtils";
import { showOQEDetails } from "../helpers/UI/signatureUI";

const useStyles = makeStyles({
  table: {
    minWidth: 650
  }
});

export default function SignaturesTableBySeq({
  tableTitle,
  tableHeader,
  records,
  showOQEs
}) {
  const classes = useStyles();

  if (!records) return null;

  const showSignatureRow = (row, index) => {
    return (
      <>
        <TableRow key={index}>
          {/* <TableCell align="left">{index + 1}</TableCell> */}
          <TableCell align="left" style={{ color: "#130f40" }}>
            {index + 1}. {row.signature.routingType + getLayer(row) }
          </TableCell>
          <TableCell align="left">{row.signature.signType}</TableCell>
          <TableCell align="left">{row.signature.username}</TableCell>
          <TableCell align="left">{row.signature.badge}</TableCell>
          <TableCell align="left">
            {convertUTCDateToLocalDate(new Date(row.signature.dateTime))}
          </TableCell>
          <TableCell align="left">{row.signature.comments}</TableCell>
        </TableRow>
        <TableRow>
          <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
            {showOQEs.state ? (
              <Box margin={1}>{showOQEDetails(row)}</Box>
            ) : null}
          </TableCell>
        </TableRow>
      </>
    );
  };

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
              {/* <TableCell align="left"></TableCell> */}
              <TableCell align="left">Routing</TableCell>
              <TableCell align="left">Sign Type</TableCell>
              <TableCell align="left">ES Name</TableCell>
              <TableCell align="left">Badge</TableCell>
              <TableCell align="left">Date Signed</TableCell>
              <TableCell align="left">Comments</TableCell>
              {/* <TableCell align="right">Protein&nbsp;(g)</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {records.length > 0 ? (
              records.map((row, index) => showSignatureRow(row, index))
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
