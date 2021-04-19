import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import CommentsTableBySeq from "./CommentsTableBySeq";
import ImportantHeaderInfo from "./ImportantHeaderInfo";
import InformationBySeq from "./InformationBySeq";
import WeldProceduresBySeq from "./WeldProceduresBySeq";

const useStyles = makeStyles(theme => ({
  spacing: {
    position: "fixed",
    bottom: theme.spacing(11),
    right: theme.spacing(2)
  },
  fab: {
    color: "white",
    backgroundColor: "#33d9b2",
    "&:hover": {
      backgroundColor: "#218c74"
    }
  }
}));

export default function XREFSequenceCardLight({
  xrefSequenceDisplay,
  allJSONData,
  cpjSignaturesBySeq,
  cpjRoutingsSummaryBySeq,
  extraDetailsInformation,
  weldProcedures,
  showOQEs
}) {
  const classes = useStyles();

  const allCPJComments = allJSONData.ebGatherAllData
    ? allJSONData.ebGatherAllData.comments
    : [];

  const getAllERSandCPJFilteredComments = () => {
    const cpjCommentsBySeq = allCPJComments ? (allCPJComments.filter(
      cpjComment =>
        parseInt(cpjComment.xrefSeq) === parseInt(xrefSequenceDisplay)
    )) : [];

    const ersCommentsBySeq = allJSONData.comments ? (allJSONData.comments.filter(
      ersComment =>
        parseInt(ersComment.sequence) === parseInt(xrefSequenceDisplay)
    )) : [];

    const allCPJandERSCommentsBySeq = [
      ...cpjCommentsBySeq,
      ...ersCommentsBySeq
    ];

    return allCPJandERSCommentsBySeq;
  };


  return (
    <>
      <Paper className={classes.paper}>
        <Grid container wrap="nowrap" spacing={1} direction="column">
          <ImportantHeaderInfo
            userInfo={allJSONData.userInfo}
            xref={allJSONData.xref}
            sequence={xrefSequenceDisplay}  //Needs to show the currently selected sequence in viewer
            joint={allJSONData.jointNum}
            hull={allJSONData.hull}
            drawing={allJSONData.drawing}
            drawingRev={allJSONData.rev}
            info={extraDetailsInformation}
          />
          <InformationBySeq info={extraDetailsInformation} />

          <CommentsTableBySeq
            tableTitle="Comments"
            tableHeader=""
            records={getAllERSandCPJFilteredComments()}
          />
          <WeldProceduresBySeq
            tableTitle="Weld Procedures"
            tableHeader=""
            records={weldProcedures}
          />

        </Grid>
      </Paper>
    </>
  );
}
