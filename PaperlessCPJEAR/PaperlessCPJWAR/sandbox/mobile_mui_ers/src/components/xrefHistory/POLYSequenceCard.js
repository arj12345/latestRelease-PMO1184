import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import CommentsTableBySeq from "./CommentsTableBySeq";
import ImportantHeaderInfo from "./ImportantHeaderInfo";
import InformationPolyBySeq from "./InformationPolyBySeq";
import SignaturesTableBySeq from "./SignaturesTableBySeq";
import RoutingsSummaryBySeq from "./RoutingsSummaryBySeq";
import ThicknessSummary from "../thicknessSummary/ThicknessSummary";
import AttachmentsBySeq from "./AttachmentsBySeq";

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

export default function POLYSequenceCard({
  xrefSequenceDisplay,
  allJSONData,
  signaturesBySeq,
  routingsSummaryBySeq,
  extraDetailsInformation,
  bayDesignDataBySeq,
  thicknessSummaryDataBySeq,
  stopLightStatusBySeq,
  showOQEs
}) {
  const classes = useStyles();

  const allCPJComments = allJSONData.ebGatherAllData
    ? allJSONData.ebGatherAllData.comments
    : [];

  // console.log("CPJ Comments");
  // console.log(allCPJComments);

  // console.log("Current Displayed sequence Number");
  // console.log(xrefSequenceDisplay);

  // console.log("CPJ Signatures");
  // console.log(signaturesBySeq);

  const showSignatures = () => {
    const signaturesSection = [];

    let newCounter = 0;

    if (signaturesBySeq) {
      console.log(signaturesBySeq);

      signaturesBySeq.map((signature, index) => {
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
    const cpjCommentsBySeq = allCPJComments ? (allCPJComments.filter(
      cpjComment =>
        parseInt(cpjComment.xrefSeq) === parseInt(xrefSequenceDisplay)
    )): [];

    const ersCommentsBySeq = allJSONData.comments ? (allJSONData.comments.filter(
      ersComment =>
        parseInt(ersComment.sequence) === parseInt(xrefSequenceDisplay)
    )):[];

    const allCPJandERSCommentsBySeq = [
      ...cpjCommentsBySeq,
      ...ersCommentsBySeq
    ];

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
            processType={allJSONData.processType}
            userInfo={allJSONData.userInfo}
            xref={allJSONData.xref}
            sequence={xrefSequenceDisplay}  //Needs to show the currently selected sequence in viewer
            joint={allJSONData.jointNum}
            hull={allJSONData.hull}
            drawing={allJSONData.drawing}
            drawingRev={allJSONData.rev}
            info={extraDetailsInformation}
          />

          <SignaturesTableBySeq
            tableTitle="POLY Signatures"
            tableHeader=""
            records={signaturesBySeq}
            showOQEs={showOQEs}
          />
          <AttachmentsBySeq
            tableTitle="Attachments"
            tableHeader=""
            sequence={xrefSequenceDisplay}
            attachments={allJSONData.attachments}
            signaturesBySeq={signaturesBySeq}
            showOQEs={showOQEs}
          />
          <CommentsTableBySeq
            tableTitle="Comments"
            tableHeader=""
            records={getAllERSandCPJFilteredComments()}
          />
          <RoutingsSummaryBySeq
            tableTitle="Routings Summary"
            tableHeader=""
            records={routingsSummaryBySeq.filter(routingSummary => routingSummary.activated === "Y")}  //Only grab the routing summary records that have been activated.
          />
          
          <Paper style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}>
          <ThicknessSummary thicknessSummaryData={thicknessSummaryDataBySeq}/>
          </Paper>

          <InformationPolyBySeq info={extraDetailsInformation} bayDesignReq={bayDesignDataBySeq} stopLightStatusBySeq={stopLightStatusBySeq}/>

        </Grid>
      </Paper>
    </>
  );
}
