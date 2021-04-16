import {
  Box,
  CircularProgress,
  Container,
  Divider,
  Grid,
  LinearProgress,
  Typography
} from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import { makeStyles } from "@material-ui/core/styles";
import ClosedCaption from "@material-ui/icons/ClosedCaption";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import ToggleButton from "@material-ui/lab/ToggleButton";
import ToggleButtonGroup from "@material-ui/lab/ToggleButtonGroup";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import RoutingsSummary from "../routings/RoutingsSummary";
import CutChitCPJSignatures from "./CutChitCPJSignatures";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import CutChitHelp from "./CutChitHelp";
import ReviewAndSubmitCutChit from "./ReviewAndSubmitCutChit";
import InformationBySeq from "../xrefHistory/InformationBySeq";
import HistoryPreviousSequencesLight from "../xrefHistory/HistoryPreviousSequencesLight";
import {convertUTCDateToLocalDate} from "../helpers/cpjUtils";


const useStyles = makeStyles(theme => ({
  buttonColor: {
    color: "#3498db !important"
  },
  root: {
    "& .MuiTextField-root": {
      margin: theme.spacing(1),
      width: "1000px"
    }
  }
}));

const CutChitUI = ({
  allJSONData,
  xref,
  xrefSequence,
  processType,
  currentRouting,
  nextJob,
  routings,
  userInfo,
  handleSubmit,
  info,
  comments,
  cpjComments,
  weldProcedures,
  joint,
  routingsSummary,
  jointNumber,
  hull,
  isJointButtWeld
}) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [prevRecords, setPrevRecords] = React.useState([]);
  const [openRecords, setOpenRecords] = React.useState([]);

  const [section, setSection] = React.useState(() => []);
  const [pendingSignatures, setPendingSignatures] = React.useState([]);
  const [validated, setValidate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const [signatures, setSignatures] = React.useState(null);


  const processDropDownList =
    "1 - DESIGN, 2 - PLANNING, 3 - MATERIAL, 4 - MACHINING, 5 - WELD, 6 - RECORD ENTRY ERROR, 7 - FABRICATION ERROR, 8 - INSTALLATION ERROR, 9 - OTHER";

  const deficiencyDropDownList =
    "A - ACCESS, B - OFF LOCATION, C - ORIENTATION, D - FAIRNESS/ALIGNMENT, E- CLEARANCE, F - SEQUENCE, G - DISTORTION, H - SIZE, I - TOLERANCE, J - VIOLATE SOLD NDT, K - TEST FAILURE, L - LOST, M - DAMAGED, N - VENDOR/GFE, O - OTHER";

  const changeReasonList = "Deprogress Joint, Other";

  const handleFormat = (event, newSection) => {
    // console.log(newSection);
    setSection(newSection);
  };

  const showSection = sectionName => {
    if (section.includes(sectionName)) return true;

    return false;
  };
  // alert(userInfo.givenname + " badge:" +userInfo.badge + " id:"+userInfo.userid)

  const updateRecordToOpen = rowData => {
    // setOpenRecords(openRecords.filter(openRecord => openRecord[0].record.key !== rowData[0].record.key));
    setPrevRecords(
      prevRecords.filter(
        prevRecord => prevRecord[0].record.key !== rowData[0].record.key
      )
    );

    const existingOpenRecord = openRecords.filter(
      openRecord => openRecord[0].record.key === rowData[0].record.key
    );

    //If a existing Kick Record already exists skip this part.
    existingOpenRecord.length === 0
      ? setOpenRecords([...openRecords, rowData])
      : null;
  };

  const updateRecordToPrev = rowData => {

    setOpenRecords(
      openRecords.filter(
        openRecord => openRecord[0].record.key !== rowData[0].record.key
      )
    );

    const existingPrevRecord = prevRecords.filter(
      prevRecord => prevRecord[0].record.key === rowData[0].record.key
    );

    existingPrevRecord.length === 0
      ? setPrevRecords([...prevRecords, rowData])
      : null;
  };

  const clearUnnecessaryRecords = rowData => {
    setOpenRecords(
      openRecords.filter(
        openRecord => openRecord[0].record.key !== rowData[0].record.key
      )
    );

    //Remove or filter out this record if it is in the  prevs list
    const updatedPrevList = prevRecords.filter(
      prevRecord => prevRecord[0].record.key !== rowData[0].record.key
    );

    setPrevRecords(updatedPrevList);
  };

  const handleClickOpen = () => {
    setLoading(true);

    //Cut Chit is only allowed to proceed if there are no pending AU kicked signatures.
    joint.getPendingSignatures(
      setPendingSignatures,
      setValidate,
      setLoading,
      setOpen
    );

    // if (pendingSignatures) {
    //   //Number of pending signatures
    //   const pendingSignLength = pendingSignatures.length;
    //   console.log("Length " + pendingSignLength);

    //   pendingSignLength > 0 ? setOpen(false) : setOpen(true);
    // }
  };

  const handleClose = () => {
    //If User chooses to exit Admin Update Dialog page then we need to reset all kick, prev and open selections back to empty
    setPrevRecords([]);
    setOpenRecords([]);

    setOpen(false);
  };

  return (
    <>
      <ClosedCaption onClick={handleClickOpen} />
      {!validated && loading ? (
        <Dialog
          // fullScreen
          // fullWidth={true}
          maxWidth="xl"
          open={true}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogContent>
            <LinearProgress />
            Validating Cut Chit Access.... {pendingSignatures.length}
          </DialogContent>
        </Dialog>
      ) : (
          <Dialog
            fullScreen
            fullWidth={true}
            maxWidth="xl"
            open={open}
            onClose={handleClose}
            aria-labelledby="form-dialog-title"
          >
            {/* alert(userInfo.givenname + " badge:" +userInfo.badge + " id:"+userInfo.userid) */}

            <DialogTitle
              style={{ font: "18px", color: "#6D80B6" }}
              id="form-dialog-title"
            >
              <Typography variant="h5" align="center">
                Welcome {userInfo.givenname} to CUT CHIT
            </Typography>
              <Typography variant="h6" align="center">
                {xref} Sequence {xrefSequence}
              </Typography>
              <Typography variant="h6" align="center">
                Current Routing: {currentRouting ? currentRouting : nextJob}
              </Typography>

              <ExpansionPanel defaultExpanded style={{ marginTop: "5px" }}>
                <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                  {/* <Typography variant="b1">Minimize Control Area</Typography> */}
                </ExpansionPanelSummary>

                <Container
                  maxWidth="md"
                  style={{
                    // backgroundColor: "#b2bec3",
                    // backgroundColor: "#dfe6e9",  //City Lights
                    paddingTop: "10px",
                    paddingBottom: "10px",
                    marginTop: "5px",
                    borderStyle: "dotted"
                  }}
                >
                  <Typography variant="h6" align="center">
                    <ToggleButtonGroup
                      value={section}
                      onChange={handleFormat}
                      aria-label="text formatting"
                      style={{
                        // backgroundColor: "#dfe6e9",  //City Lights
                        // borderStyle: "dotted"
                        padding: "10px",
                        marginBottom: "10px"
                      }}
                    >
                      <ToggleButton
                        value="information"
                        aria-label="information"
                        style={{ padding: "5px" }}
                      >
                        Information
                    </ToggleButton>
                      <ToggleButton
                        value="comments"
                        aria-label="comments"
                        style={{ padding: "5px" }}
                      >
                        Comments
                    </ToggleButton>
                      <ToggleButton
                        value="weldProcedures"
                        aria-label="weldProcedures"
                        style={{ padding: "5px" }}
                      >
                        Weld Procedures
                    </ToggleButton>

                      <HistoryPreviousSequencesLight allJSONData={allJSONData}/>

                      <CutChitHelp />
                    </ToggleButtonGroup>
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <CustomCPJDropDrown
                        id={"CC_PROCESS_DD"}
                        title={"Process"}
                        dropdownList={processDropDownList}
                        maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                        disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <CustomCPJDropDrown
                        id={"CC_DEFICIENCY_DD"}
                        title={"Deficiency"}
                        dropdownList={deficiencyDropDownList}
                        maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                        disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <CustomCPJDropDrown
                        id={"CC_CHANGEREASON_DD"}
                        title={"Enter reason for change"}
                        dropdownList={changeReasonList}
                        maxNumberCharacters="40" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                        textFieldRows={2}
                        disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                  </Grid>
                </Container>
              </ExpansionPanel>

              <DialogActions>
                <ReviewAndSubmitCutChit
                  xref={xref}
                  xrefSequence={xrefSequence}
                  currentRouting={currentRouting}
                  signatures={signatures}  //Filtered list in order of Signatures in displayed table.
                  routings={routings}
                  prevRecords={prevRecords}
                  openRecords={openRecords}
                  handleClose={handleClose}
                  userInfo={userInfo}
                  handleSubmit={handleSubmit}
                  jointNumber={jointNumber}
                  hull={hull}
                  isJointButtWeld={isJointButtWeld}
                  nextJob={nextJob}
                />
                <Button
                  onClick={handleClose}
                  classes={{ root: classes.buttonColor }}
                >
                  Exit
              </Button>
              </DialogActions>
              <Divider style={{ font: "18px", color: "#6D80B6" }} />
            </DialogTitle>
            <Divider style={{ font: "18px", color: "#6D80B6" }} />

            <DialogContent className={classes.root}>
              <Grid container spacing={3}>
                <Grid item xs={3}>
                  <>
                    {routingsSummary ? (
                      <RoutingsSummary routingsSummary={routingsSummary} />
                    ) : null}
                  </>
                </Grid>
                <Grid item xs={9}>
                  <CutChitCPJSignatures
                    xref={xref}
                    xrefSequence={xrefSequence}
                    processType={processType} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
                    updateRecordToPrev={updateRecordToPrev}
                    clearUnnecessaryRecords={clearUnnecessaryRecords}
                    signatures={signatures}
                    setSignatures={setSignatures}
                  />
                </Grid>
              </Grid>

              {showSection("information")
                ? [
                  <InformationBySeq info={info} />
                ]
                : null}

              {showSection("comments")
                ? [
                  <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                    {comments ? `Comments (${comments.length + cpjComments.length})` : `Comments`}
                  </DialogContentText>,
                  <Divider style={{ font: "18px", color: "#6D80B6" }} />,
                  comments ? (
                    <Grid container direction="row">
                      <Box p={1}>
                        {comments.map((comment, index) => (
                          <DialogContentText
                            key={index}
                            style={{ font: "11px", color: "#000000" }}
                          >
                            <li>
                              {comment.comment} (<b>{comment.name}</b> Seq:{" "}
                              <b>{comment.sequence}</b> badge:{" "}
                              <b>{comment.badge}</b> dept:
                              <b>{comment.dept}</b> date: <b>{comment.date}</b>)
                            </li>
                          </DialogContentText>
                        ))}
                        {cpjComments.map((cpjComment, index) => (
                          <DialogContentText
                            key={index}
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
                              {cpjComment.processCode ? (`  Process Code & Description=${cpjComment.processCode} - ${cpjComment.processDescription},`): null}
                              {cpjComment.deficiencyCode ? (`   Deficiency Code & Description=${cpjComment.deficiencyCode} - ${cpjComment.deficiencyDescription}`): null}
                            </li>
                          </DialogContentText>
                        ))}
                      </Box>
                    </Grid>
                  ) : null
                ]
                : null}

              {showSection("weldProcedures")
                ? [
                  <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                    {weldProcedures
                      ? `Weld Procedures (${weldProcedures.length})`
                      : `Weld Procedures`}
                  </DialogContentText>,
                  <Divider style={{ font: "18px", color: "#6D80B6" }} />,
                  weldProcedures ? (
                    <Grid container direction="row">
                      <Box p={1}>
                        {weldProcedures.map((wp, index) => (
                          <DialogContentText
                            key={index}
                            style={{ font: "11px", color: "#000000" }}
                          >
                            <li>
                              ACT: <b>{wp.wp_selected}</b> Tech. Sheet:{" "}
                              <b>{wp.wp_tech_sht}</b> Rev:{" "}
                              <b>{wp.wp_revision}</b> Electrode:{" "}
                              <b>{wp.wp_consum}</b> Procedure:{" "}
                              <b>{wp.wp_proc}</b> P1: <b>{wp.wp_pos1}</b> P2:{" "}
                              <b>{wp.wp_pos2}</b> P3: <b>{wp.wp_pos3}</b> P4:{" "}
                              <b>{wp.wp_pos4}</b> P5: <b>{wp.wp_pos5}</b> P6:{" "}
                              <b>{wp.wp_pos6}</b> P7: <b>{wp.wp_pos7}</b>
                            </li>
                          </DialogContentText>
                        ))}
                      </Box>
                    </Grid>
                  ) : null
                ]
                : null}
            </DialogContent>
          </Dialog>
        )}
    </>
  );
};

// key={index}
// xref={xref}
// selected={weldProcedure.wp_selected}
// wp_prev_sel={weldProcedure.wp_prev_sel}
// techniqueSheet={weldProcedure.wp_tech_sht}
// revision={weldProcedure.wp_revision}
// electrode={weldProcedure.wp_consum}
// procedure={weldProcedure.wp_proc}
// position1={weldProcedure.wp_pos1}
// position2={weldProcedure.wp_pos2}
// position3={weldProcedure.wp_pos3}
// position4={weldProcedure.wp_pos4}
// position5={weldProcedure.wp_pos5}
// position6={weldProcedure.wp_pos6}
// sql_org_valu={weldProcedure.sql_org_valu}

export default CutChitUI;
