import { Box, DialogContentText, Divider, Grid } from "@material-ui/core/";
import React from "react";
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils";

export default function CommentsSimple({ ersComments, cpjComments }) {

  return (
    <>
      <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
        {ersComments ? `Comments (${ersComments.length + cpjComments.length})` : `Comments`}
      </DialogContentText>,
                  <Divider style={{ font: "18px", color: "#6D80B6" }} />
      <Grid container direction="row">
        <Box p={1}>
          {ersComments ? (ersComments.map((comment, index) => (
            <DialogContentText
              key={comment + index}
              style={{ font: "11px", color: "#000000" }}
            >
              <li>
                {comment.comment} (<b>{comment.name}</b> Seq:{" "}
                <b>{comment.sequence}</b> badge:{" "}
                <b>{comment.badge}</b> dept:
                              <b>{comment.dept}</b> date: <b>{comment.date}</b>)
                            </li>
            </DialogContentText>
          ))) : null}
          {cpjComments ? (cpjComments.map((cpjComment, index) => (
            <DialogContentText
              key={cpjComment + index}
              style={{ font: "11px", color: "#000000" }}
            >
              <li>
                {cpjComment.comments} (
                              <b>{cpjComment.username}</b>  Seq:{" "}
                <b>{cpjComment.xrefSeq}</b>  badge:{" "}
                <b>{cpjComment.badge}</b>  dept:{" "}
                <b>{cpjComment.department}</b>  date:{" "}
                <b>{convertUTCDateToLocalDate(new Date(cpjComment.dateTime))}</b>
                )
                              {cpjComment.processCode ? (`  Process Code & Description=${cpjComment.processCode} - ${cpjComment.processDescription},`) : null}
                {cpjComment.deficiencyCode ? (`   Deficiency Code & Description=${cpjComment.deficiencyCode} - ${cpjComment.deficiencyDescription}`) : null}
              </li>
            </DialogContentText>
          ))) : null}
        </Box>
      </Grid>
    </>
  );
}
