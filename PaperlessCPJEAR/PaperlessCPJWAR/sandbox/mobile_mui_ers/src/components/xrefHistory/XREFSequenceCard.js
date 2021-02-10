import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import CommentsTableBySeq from "./CommentsTableBySeq";
import ImportantHeaderInfo from "./ImportantHeaderInfo";
import InformationBySeq from "./InformationBySeq";
import SignaturesTableBySeq from "./SignaturesTableBySeq";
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

export default function XREFSequenceCard({
  xrefSequenceDisplay,
  allJSONData,
  cpjSignaturesBySeq
}) {
  const classes = useStyles();

  const allCPJComments = allJSONData.ebGatherAllData ? allJSONData.ebGatherAllData.comments : [];

  console.log("CPJ Comments");
  console.log(allCPJComments);

  console.log("Current Displayed sequence Number");
  console.log(xrefSequenceDisplay);

  console.log("CPJ Signatures");
  console.log(cpjSignaturesBySeq);

  const showSignatures = () => {
    const signaturesSection = [];

    let newCounter = 0;

    // {
    //   "success": true,
    //   "message": "Transaction completed successfully.",
    //   "data": [
    //     {
    //       "signature": {
    //         "id": 28,
    //         "badge": "908044",
    //         "comments": null,
    //         "dateTime": "2021-02-05T10:44:48Z",
    //         "routingType": "REFIT",
    //         "xrefSeq": "05",
    //         "signType": "S",
    //         "username": "eqacpjsign",
    //         "xrefId": "9BP6Y",
    //         "changeNumber": 1,
    //         "modifiedTime": null,
    //         "adminSignType": null,
    //         "pending": null,
    //         "correctiveSignerId": null,
    //         "correctiveSignerBadge": null,
    //         "kicked": null,
    //         "subRoute": null
    //       },
    //       "oqes": [
    //         {
    //           "id": {
    //             "name": "IS_THIS_REFIT",
    //             "signatureId": 28,
    //             "_persistence_fetchGroup": null
    //           },
    //           "counter": 0,
    //           "value": "Yes"
    //         },
    //         {
    //           "id": {
    //             "name": "5X_VT_PERF_MEMBER1",
    //             "signatureId": 28,
    //             "_persistence_fetchGroup": null
    //           },
    //           "counter": 1,
    //           "value": "Yes"
    //         },
    //         {
    //           "id": {
    //             "name": "5X_VT_PERF_MEMBER2",
    //             "signatureId": 28,
    //             "_persistence_fetchGroup": null
    //           },
    //           "counter": 2,
    //           "value": "Yes"
    //         }
    //       ],
    //       "fillers": []
    //     },

    if (cpjSignaturesBySeq) {
      console.log(cpjSignaturesBySeq);

      cpjSignaturesBySeq.map((signature, index) => {
        newCounter++,
          signaturesSection.push(
            index,
            <div>
              <Container maxWidth="md">
                <h4 align="left">
                  {newCounter}. {signature.signature.routingType}
                </h4>
                {/* <ul align="center"> */}
                <ul>
                  <li align="left">
                    <b>Badge:</b> {signature.signature.badge}
                  </li>
                  <li align="left">
                    <b>Name:</b> {signature.signature.username}
                  </li>
                  <li align="left">
                    <b>Sign Date:</b> {signature.signature.dateTime}
                  </li>
                  <li align="left">
                    <b>Kicked:</b> {signature.signature.kicked}
                  </li>
                </ul>
              </Container>
            </div>
          );
      });
    }

    return signaturesSection.length > 0 ? (
      signaturesSection
    ) : (
      <Container maxWidth="md">
        <b>No Signatures for this sequence</b>
      </Container>
    );
  };

  const getAllERSandCPJFilteredComments = () => {
    const cpjCommentsBySeq = allCPJComments.filter(
      cpjComment =>
        parseInt(cpjComment.xrefSeq) === parseInt(xrefSequenceDisplay)
    );

    debugger
    const ersCommentsBySeq = allJSONData.comments.filter(
      ersComment =>
      parseInt(ersComment.sequence) === parseInt(xrefSequenceDisplay)
      );
      debugger
      
      const allCPJandERSCommentsBySeq = [...cpjCommentsBySeq, ...ersCommentsBySeq];
      
      debugger
    // allCPJandERSCommentsBySeq.push(
    //   allJSONData.comments.filter(
    //     ersComment =>
    //       parseInt(ersComment.sequence) === parseInt(xrefSequenceDisplay)
    //   )
    // );

    // allCPJandERSCommentsBySeq.push(
    //   allCPJComments.filter(
    //     cpjComment =>
    //       parseInt(cpjComment.sequence) === parseInt(xrefSequenceDisplay)
    //   )
    // );

    return allCPJandERSCommentsBySeq;
  };

  const showComments = () => {
    const commentsSection = [];

    let newCounter = 0;

    allCPJComments
      .filter(
        cpjComment =>
          parseInt(cpjComment.sequence) === parseInt(xrefSequenceDisplay)
      )
      .map((comment, index) => {
        newCounter++,
          commentsSection.push(
            index,
            <div>
              <Container maxWidth="md">
                <h4 align="left">
                  {newCounter}. {comment.comment}
                </h4>
                {/* <ul align="center"> */}
                <ul>
                  <li align="left">
                    <b>Badge:</b> {comment.badge}
                  </li>
                  <li align="left">
                    <b>Name:</b> {comment.name}
                  </li>
                  <li align="left">
                    <b>Created:</b> {comment.date}
                  </li>
                  <li align="left">
                    <b>Sequence:</b> {comment.sequence}
                  </li>
                </ul>
              </Container>
            </div>
          );
      });

    return commentsSection.length > 0 ? (
      commentsSection
    ) : (
      <Container maxWidth="lg">
        <b>No Comments for this sequence</b>
      </Container>
    );
  };

  return (
    <>
      <Paper className={classes.paper}>
        <Grid container wrap="nowrap" spacing={2} direction="column">
          <ImportantHeaderInfo
            userInfo={allJSONData.userInfo}
            xref={allJSONData.xref}
            sequence={allJSONData.sequence}
            joint={allJSONData.jointNum}
            hull={allJSONData.hull}
            drawing={allJSONData.drawing}
            drawingRev={allJSONData.rev}
          />

          <SignaturesTableBySeq
            tableTitle="CPJ Signatures"
            tableHeader=""
            records={cpjSignaturesBySeq}
          />
          <CommentsTableBySeq
            tableTitle="Comments"
            tableHeader=""
            records={getAllERSandCPJFilteredComments()}
          />
          <WeldProceduresBySeq
            tableTitle="Weld Procedures"
            tableHeader=""
            records={allJSONData.weldProcedures}
          />

          <InformationBySeq info={allJSONData.Info} />
        </Grid>
      </Paper>
    </>
  );
}
