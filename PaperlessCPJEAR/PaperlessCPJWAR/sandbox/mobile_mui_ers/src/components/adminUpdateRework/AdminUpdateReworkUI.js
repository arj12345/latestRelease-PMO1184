import { Box, Divider, Grid, Container, CircularProgress, Typography } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import SupervisorAccount from "@material-ui/icons/SupervisorAccount";
import ToggleButton from "@material-ui/lab/ToggleButton";
import ToggleButtonGroup from "@material-ui/lab/ToggleButtonGroup";
import React, { useState, useEffect, useRef } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import AdminUpdateReworkSignatures from "./AdminUpdateReworkSignatures";
import ReviewAndSubmitPrevsAndKicksRework from "./ReviewAndSubmitPrevsAndKicksRework";
import notify, { ERROR } from "../alerts/notifier";
import TextField from "@material-ui/core/TextField";
import RoutingsSummary from "../routings/RoutingsSummary";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InformationBySeq from "../xrefHistory/InformationBySeq";
import axios from "axios";
import { MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants";
import CommentsSimple from "../comments/CommentsSimple";
import HistoryPreviousSequencesLight from "../xrefHistory/HistoryPreviousSequencesLight";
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

{
  /* <AdminUpdateUI
xref={xref}
xrefSequence={xrefSequence}
processType={processType}
currentRouting={currentRouting}
userInfo={userInfo}
handleSubmit={handleSubmit}
info={info}
comments={comments}
weldProcedures={weldProcedures}
/> */
}

const AdminUpdateReworkUI = ({
  allJSONData,
  xref,
  xrefSequence,
  processType,
  currentRouting,
  nextJob,
  handleSubmit,
  userInfo,
  info,
  comments,
  cpjComments,
  weldProcedures,
  joint,
  routingsSummary,
  jointNumber,
  hull,
  dxcNextJob,
  dxcCPJStatus,
  stopLightStatus,
  overallData,
  bayDesignReqs,
  specialConditions,
}) => {

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [fullListOfRecords, setFullListOfRecords] = React.useState([]);
  const kickedRecords = React.useRef([]);
  const prevRecords = React.useRef([]);
  const [openDisplayRecord, setOpenDisplayRecord] = React.useState("");
  const [recordToOpen, setRecordToOpen] = React.useState(null);
  const [comment, setComment] = React.useState("");
  const [previousSeqSummary, setPreviousSeqSummary] = React.useState([]);
  const [highestWeldID, setHighestWeldID] = React.useState(0)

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

  // console.log(routingsSummary)
  // console.log("TEST")
  //     console.log(prevRecords)
  //     console.log(openRecord)
  // Use effect with its second parameter being [] acts the same as componentDidMount in class components
  useEffect(() => {
    const currentSeqInt = parseInt(xrefSequence)
    if (currentSeqInt > 1) {
      getPreviousSequenceSummary();
    }
  }, []);

  const getPreviousSequenceSummary = () => {
    const prevSeq = getPreviousSequence();
    const url = `getRoutingsSummary/${xref}/${prevSeq}`;

    loadWebServiceCall(url)
  }

  const loadWebServiceCall = url => {
    const wsURL = `${MOBILE_ERS_BASE}/${url}`;

    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        console.log(response)
        console.log(response.data.data)
        setPreviousSeqSummary(response.data.data);
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  //console.log(kickedRecords)
  //console.log(fullListOfRecords)
  const handleFormat = (event, newSection) => {
    // console.log(newSection);
    setSection(newSection);
  };

  const showSection = sectionName => {
    if (section.includes(sectionName)) return true;

    return false;
  };

  const getKickRecords = () => {

    return kickedRecords.current;
  };

  const getPrevRecords = () => {

    return prevRecords.current;
  };

  // alert(userInfo.givenname + " badge:" +userInfo.badge + " id:"+userInfo.userid)

  const updateRecordToPrev = rowData => {
    //Remove or filter out this record if it is in the  kicks list
    // const updatedKickList = kickedRecords.filter(
    //   kickRecord => kickRecord.key !== rowData.key
    // );

    // setKickRecords(updatedKickList);

    const existingPrevRecord = prevRecords.current.filter(
      prevRecord => prevRecord.key === rowData.key
    );




    //If a existing Kick Record already exists skip this part.
    existingPrevRecord.length === 0
      ? prevRecords.current.push(rowData)
      : null;
  };

  const updateRecordToKick = (rows, rowData) => {
    //With Admin Update Rework, if a record is kicked, we need to kick
    //All records before it as well
    console.log(rowData)

    console.log("Existing Kick Record?=" + kickedRecords.current);

    let signature;


    for (signature in rows) {
      console.log("!!!!!!!!!!!!!!!!!" + rows[signature].xrefSeq)
      if (rows[signature].key === rowData.key) {
        setOpenDisplayRecord(rows[signature].routingTypeDisplay)
        kickedRecords.current.push(rows[signature])
        //setKickRecords([...kickedRecords, rows[signature]])
        
      }
      else if (rows[signature].key > rowData.key && rows[signature].signType !== "K" && rows[signature].xrefSeq !== getPreviousSequence()) {
        kickedRecords.current.push(rows[signature])
        //setKickRecords([...kickedRecords, rows[signature]])
      }

    }

  };

  const updateRecordToOpen = (rows, rowData) => {
    let signature;

    for (signature in rows) {

      if (rows[signature].key === rowData.key) {
        setRecordToOpen(rows[signature])
        setOpenDisplayRecord(rows[signature].routingTypeRaw)

      }
      else if (rows[signature].key > rowData.key) {
        kickedRecords.current.push(rows[signature])
        //setKickRecords([...kickedRecords, rows[signature]])
      }

    }
  }

  const clearUnnecessaryRecords = (rowData, choice) => {

    if (choice === "KICK" || choice === "OPEN") {
      while (prevRecords.current.length > 0) {
        //setPrevRecords([])
        prevRecords.current.pop();
      }
    }
    else {
      //Remove or filter out this record if it is in the  prevs list
      const filteredList = prevRecords.current.filter(
        prevRecord => prevRecord.key !== rowData.key
      );
      
      prevRecords.current = filteredList
      //setPrevRecords(updatedPrevList);
    }

    while (kickedRecords.current.length > 0) {
      //setKickRecords([])
      kickedRecords.current.pop();
    }

    setRecordToOpen(null)
    setOpenDisplayRecord("")


  };

  const handleClickOpen = () => {
    setOpen(true);
    setLoading(true);

    //Admin Update Rework is only allowed to proceed if there are no pending AU kicked signatures.
    joint.getPendingSignatures(setPendingSignatures, setValidate, setLoading, setOpen );

    if (pendingSignatures) {
      //Number of pending signatures
      const pendingSignLength = pendingSignatures.length;
      console.log("Length " + pendingSignLength);

      pendingSignLength > 0
        ? notify(
          "There are Pending Editorial Kick Signatures.  Admin Update Rework cannot be used until these are cleared.",
          ERROR
        )
        : setOpen(true);
    }
  };

  const handleClose = () => {
    //If User chooses to exit Admin Update Dialog page then we need to reset all kick and prev selections back to empty

    while (prevRecords.current.length > 0) {
      //setPrevRecords([])
      prevRecords.current.pop();
    }
    while (kickedRecords.current.length > 0) {
      //setKickRecords([])
      kickedRecords.current.pop();
    }

    setOpen(false);
  };

  const handleChangeComment = event => {
    setComment(event.target.value.toUpperCase())
  }

  const getPreviousSequence = () => {
    const currentSeqInt = parseInt(xrefSequence)

    const prevSequence = currentSeqInt - 1

    let seqString = ""

    if (prevSequence < 10) {
      seqString = "0" + prevSequence
    }
    else {
      seqString = prevSequence.toString()
    }

    return seqString
  }

  return (
    <>
      <SupervisorAccount onClick={handleClickOpen} />
      {!validated && open ? (
        <Dialog
          // fullScreen
          // fullWidth={true}
          maxWidth="xl"
          open={open}
          onClose={handleClose}
          aria-labelledby="form-dialog-title"
        >
          {pendingSignatures.length > 0 ? (
            <Container>
              <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                There are Pending Editorial Kick Signatures. Admin Update Rework cannot be
                used until these are all cleared. {pendingSignatures.length}{" "}
                Pendings needs to be cleared.
              </Box>
            </Container>
          ) : (
              <Container>
                <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
                  <CircularProgress style={{ color: "#3498db" }} />
                </Box>
                <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                  Validating Admin Update Rework Access.... {pendingSignatures.length}
                </Box>
              </Container>
            )}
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
                Welcome {userInfo.givenname} to ADMIN UPDATE REWORK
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
                    >
                      <ToggleButton value="information" aria-label="information">
                        {/* <FormatBoldIcon />*/}
                        Information
          </ToggleButton>
                      <ToggleButton value="comments" aria-label="comments">
                        Comments
          </ToggleButton>
                      <ToggleButton value="weldProcedures" aria-label="weldProcedures">
                        Weld Procedures
          </ToggleButton>

                      <HistoryPreviousSequencesLight allJSONData={allJSONData} />

                    </ToggleButtonGroup>
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <CustomCPJDropDrown
                        id={"AUR_PROCESS_DD"}
                        title={"Process"}
                        dropdownList={processDropDownList}
                        maxNumberCharacters="10"
                        disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <CustomCPJDropDrown
                        id={"AUR_DEFICIENCY_DD"}
                        title={"Deficiency"}
                        dropdownList={deficiencyDropDownList}
                        maxNumberCharacters="10"
                        disableTextField={true} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <CustomCPJDropDrown
                        id={"AUR_CHANGEREASON_DD"}
                        title={"Enter reason for change"}
                        maxNumberCharacters="255" //changed to 255 chars to match the table 
                        textFieldRows={2}
                        disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                      />
                    </Grid>
                  </Grid>
                </Container>
              </Accordion>
              <DialogActions>
                <ReviewAndSubmitPrevsAndKicksRework
                  xref={xref}
                  xrefSequence={xrefSequence}
                  kickedRecords={kickedRecords.current}
                  prevRecords={prevRecords.current}
                  handleClose={handleClose}
                  userInfo={userInfo}
                  handleSubmit={handleSubmit}
                  comment={comment}
                  fullListOfRecords={fullListOfRecords}
                  previousSeq={getPreviousSequence()}
                  openDisplayRecord={openDisplayRecord}
                  setOpenDisplayRecord={setOpenDisplayRecord}
                  routingsSummary={routingsSummary}
                  recordToOpen={recordToOpen}
                  currentRouting={currentRouting}
                  jointNumber={jointNumber}
                  hull={hull}
                  dxcNextJob={dxcNextJob}
                  dxcCPJStatus={dxcCPJStatus}
                  processType={processType}
                  stopLightStatus={stopLightStatus}
                  overallData={overallData}
                  bayDesignReqs={bayDesignReqs}
                  leadTrade={info.leadTrade}
                  jointType={info.jointType}
                  signatures={signatures}
                  isJointButtWeld={allJSONData.isJointButtWeld}
                  info={info}
                  specialConditions={specialConditions}
                  allSeqSignatures={allJSONData.allSeqSignatures}
                />
                <Button
                  onClick={handleClose}
                  classes={{ root: classes.buttonColor }}
                >
                  Exit
            </Button>
              </DialogActions>
              <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                Select signatures to kick. A previously AU kicked sign can be
                prev'd. Toggle on Information, Comments, Weld Procedures to
                show/hide sections.
          </DialogContentText>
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
                  <AdminUpdateReworkSignatures
                    xref={xref}
                    xrefSequence={xrefSequence}
                    processType={processType} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
                    updateRecordToKick={updateRecordToKick}
                    updateRecordToPrev={updateRecordToPrev}
                    updateRecordToOpen={updateRecordToOpen}
                    clearUnnecessaryRecords={clearUnnecessaryRecords}
                    kickedRecords={kickedRecords.current}
                    recordToOpen={recordToOpen}
                    setFullListOfRecords={setFullListOfRecords}
                    previousSeq={getPreviousSequence()}
                    previousSeqSummary={previousSeqSummary}
                    highestWeldID={highestWeldID}
                    setHighestWeldID={setHighestWeldID}
                    signatures={signatures}
                    setSignatures={setSignatures}
                  />
                </Grid>
              </Grid>
              {/* <leadTrade>904</leadTrade>
<order>XJ415810</order>
<parentPart>H7833102-A1</parentPart>
<systemType>3</systemType>
<quantity>1</quantity>
<jointDesignation>SL</jointDesignation>
<weldSpec>250-1500-1</weldSpec>
<secondaryId/>
<secondaryIdExt/>
<nqcnon>N</nqcnon>
<subSafe>N</subSafe>
<dsssoc>N</dsssoc>
<part1>H7833102-F53</part1>
<part2>CD-47 SEAL RING</part2>
<part3/>
<ic1>NAV</ic1>
<ic2/>
<er1/>
<er2/>
<er3/>
<er4/>
<fr1>999</fr1>
<fr2/>
<loc>9</loc>
<sheet/>
<zone/>
<fillet/>
<fillet2/>
<grindFlush/>
<vtroot/>
<vtfinal>VT</vtfinal>
<mtroot/>
<mtfinal/>
<mtdelay>???</mtdelay>
<fiveXroot/>
<fiveXfinal/>
<ptroot>PT</ptroot>
<ptfinal>PT</ptfinal>
<ut/>
<rt/>
<jsiRemarks1>SEE NOTE 4015</jsiRemarks1>
<jsiRemarks2/>
<jsiRemarks3/>
<additionalReq/> */}

              {showSection("information")
                ? [<InformationBySeq info={info} />]
                : null}


              {showSection("comments")
                ? [<CommentsSimple key={comments} ersComments={comments} cpjComments={cpjComments} />]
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
                              <b>{wp.wp_tech_sht}</b> Rev: <b>{wp.wp_revision}</b>{" "}
                              Electrode: <b>{wp.wp_consum}</b> Procedure:{" "}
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

export default AdminUpdateReworkUI;
