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

const attachmentInPrevSignature = (attachment, signaturesBySeq) => {
  let isAttachmentFound = false

  const attachmentTitle = attachment.attachmentTitle;
  const attachmentIDToLocate = attachment.id.attachmentId;

  //Travers through all valid signatures and return true if this attachment is still valid
  signaturesBySeq && signaturesBySeq.map(signature => {

    const oqes = signature.oqesCollection;
    oqes && oqes.map(oqe => {

      if(oqe.attachmentId === attachmentIDToLocate){
        isAttachmentFound = true;
        debugger
        return;
      }
    })
    
    
  })
  
  debugger
  return isAttachmentFound;
}

export default function AttachmentsBySeq({
  tableTitle,
  tableHeader,
  sequence,
  attachments,
  signaturesBySeq,
  showOQEs,
}) {
  const classes = useStyles();

  if (!attachments) return null;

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
            {attachments.length > 0 ? (
              attachments.map((attachment, index) => (
                // ((parseInt(row.xrefSeq) === parseInt(sequence) && attachmentInPrevSignature(attachments, signaturesBySeq, showOQEs )) ? 
                // (attachmentInPrevSignature(attachments, signaturesBySeq, showOQEs) ?
                // (parseInt(row.xrefSeq) === parseInt(sequence))&&
                (parseInt(attachment.xrefSeq) === parseInt(sequence) || attachmentInPrevSignature(attachment, signaturesBySeq)) &&
                <TableRow key={index}>
                  <TableCell component="th" scope="row">
                    {attachment.attachmentTitle}
                  </TableCell>
                  <TableCell align="left">{attachment.xrefSeq}</TableCell>
                  <TableCell align="left">{attachment.badge}</TableCell>
                  <TableCell align="left">{attachment.attachmentType}</TableCell>
                  <TableCell align="left">{convertUTCDateToLocalDate(new Date(attachment.createdTime))}</TableCell>
                  <TableCell align="left">{attachment.status}</TableCell>
                  <TableCell align="left">{attachment.attachmentComment}</TableCell>
                  <TableCell align="left">{(attachment.modifiedTime ? convertUTCDateToLocalDate(new Date(attachment.modifiedTime)) : "")}</TableCell>
                  <TableCell align="left">{attachment.modifiedBadge}</TableCell>
                  <TableCell align="left">{attachment.modifiedComment}</TableCell>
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
