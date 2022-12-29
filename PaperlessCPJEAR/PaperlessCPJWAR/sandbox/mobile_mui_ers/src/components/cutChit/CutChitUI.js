import { Box, Container, Divider, Grid, LinearProgress, Typography } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { makeStyles } from "@material-ui/core/styles";
import ClosedCaption from "@material-ui/icons/ClosedCaption";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import ToggleButton from "@material-ui/lab/ToggleButton";
import ToggleButtonGroup from "@material-ui/lab/ToggleButtonGroup";
import React, { useState } from "react";
import CommentsSimple from "../comments/CommentsSimple";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import RoutingsSummary from "../routings/RoutingsSummary";
import HistoryPreviousSequencesLight from "../xrefHistory/HistoryPreviousSequencesLight";
import InformationBySeq from "../xrefHistory/InformationBySeq";
import CutChitCPJSignatures from "./CutChitCPJSignatures";
import CutChitHelp from "./CutChitHelp";
import ReviewAndSubmitCutChit from "./ReviewAndSubmitCutChit";
import Tooltip from "@material-ui/core/Tooltip";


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
  isJointButtWeld,
  stopLightStatus,
  overallData,
  bayDesignReqs,
  specialConditions,
  overrides
}) => {

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [prevRecords, setPrevRecords] = React.useState([]);
  const [openRecords, setOpenRecords] = React.useState([]);
  const [fullListOfRecords, setFullListOfRecords] = React.useState([]);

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


  if (validated && !loading && !routings) {  //If this XREF has no ERS routings for any reason we cannot cut chit properly.  Let the user know.  
    return (<>
      <Dialog
        fullScreen
        fullWidth={true}
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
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
          <Typography variant="h4" align="center" style={{ color: "red" }} >
            This XREF currently has no ERS routings.  Cut Chit Cannot be performed.
              </Typography>

          <DialogActions>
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

      </Dialog>
    </>)
  }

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

              <Accordion defaultExpanded style={{ marginTop: "5px" }}>
                <AccordionSummary expandIcon={
                  <Tooltip title="Hide/Show" placement="bottom">
                    <ExpandMoreIcon />
                  </Tooltip>
                }>
                  {/* <Typography variant="b1">Minimize Control Area</Typography> */}
                </AccordionSummary>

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

                      <HistoryPreviousSequencesLight allJSONData={allJSONData} />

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
              </Accordion>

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
                  fullListOfRecords={fullListOfRecords}
                  processType={processType}
                  stopLightStatus={stopLightStatus}
                  overallData={overallData}
                  bayDesignReqs={bayDesignReqs}
                  leadTrade={info.leadTrade}
                  jointType={info.jointType}
                  info={info}
                  specialConditions={specialConditions}
                  overrides={overrides}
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
                      <RoutingsSummary routingsSummary={routingsSummary} processType={processType} bayDesignReqs={bayDesignReqs} />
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
                    setFullListOfRecords={setFullListOfRecords}
                  />
                </Grid>
              </Grid>

              {showSection("information")
                ? [
                  <InformationBySeq key={info} info={info} />
                ]
                : null}

              {showSection("comments")
                ? [
                  <CommentsSimple key={comments} ersComments={comments} cpjComments={cpjComments} />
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
