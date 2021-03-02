import { Box, Divider, Grid ,Container,CircularProgress,Typography} from "@material-ui/core/";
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
import React, { useState, useEffect } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import AdminUpdateReworkSignatures from "./AdminUpdateReworkSignatures";
import ReviewAndSubmitPrevsAndKicksRework from "./ReviewAndSubmitPrevsAndKicksRework";
import notify, { ERROR } from "../alerts/notifier";
import TextField from "@material-ui/core/TextField";
import RoutingsSummary from "../routings/RoutingsSummary";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import axios from "axios";
import {MOBILE_ERS_BASE} from "../../Constants";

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
currentRouting={currentRoutingCPJ}
userInfo={userInfo}
handleSubmit={handleSubmit}
info={info}
comments={comments}
weldProcedures={weldProcedures}
/> */
}

const AdminUpdateReworkUI = ({
  xref,
  xrefSequence,
  processType,
  currentRouting,
  nextJob,
  handleSubmit,
  userInfo,
  info,
  comments,
  weldProcedures,
  joint,
  routingsSummary
}) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [fullListOfRecords, setFullListOfRecords] = React.useState([]);
  const [kickedRecords, setKickRecords] = React.useState([]); 
  const [prevRecords, setPrevRecords] = React.useState([]);
  const [openDisplayRecord, setOpenDisplayRecord] = React.useState("");
  const [recordToOpen, setRecordToOpen] = React.useState(null);
  const [comment, setComment] = React.useState("");
  const [previousSeqSummary, setPreviousSeqSummary] = React.useState([]);
  const [highestWeldID, setHighestWeldID] = React.useState(0)

  const [section, setSection] = React.useState(() => []);
  const [pendingSignatures, setPendingSignatures] = React.useState([]);
  const [validated, setValidate] = React.useState(false);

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
  if(currentSeqInt>1){
    getPreviousSequenceSummary();
  }
}, []);

  const getPreviousSequenceSummary = () =>{
    const prevSeq = getPreviousSequence();
    const url = `getRoutingsSummary/${xref}/${prevSeq}`;

    loadWebServiceCall(url)
  } 

  const loadWebServiceCall = url => {
    const wsURL = `${MOBILE_ERS_BASE}/${url}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        console.log(response)
        console.log(response.data.data)
        setPreviousSeqSummary(response.data.data);
      })
      .catch(function(error) {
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

    return kickedRecords;
  };

  const getPrevRecords = () => {

    return prevRecords;
  };

  // alert(userInfo.givenname + " badge:" +userInfo.badge + " id:"+userInfo.userid)

  const updateRecordToPrev = rowData => {
    //Remove or filter out this record if it is in the  kicks list
    // const updatedKickList = kickedRecords.filter(
    //   kickRecord => kickRecord.key !== rowData.key
    // );

    // setKickRecords(updatedKickList);

    const existingPrevRecord = prevRecords.filter(
      prevRecord => prevRecord.key === rowData.key
    );

    
    

    //If a existing Kick Record already exists skip this part.
    existingPrevRecord.length === 0
      ? setPrevRecords([...prevRecords, rowData])
      : null;
  };

  const updateRecordToKick = (rows, rowData) => {
    //With Admin Update Rework, if a record is kicked, we need to kick
    //All records before it as well
    console.log(rowData)

    console.log("Existing Kick Record?=" + kickedRecords);
    
    let signature;

    
    for(signature in rows){
      console.log("!!!!!!!!!!!!!!!!!" + rows[signature].xrefSeq)
      if(rows[signature].key===rowData.key){
        setOpenDisplayRecord(rows[signature].routingTypeDisplay)
        kickedRecords.push(rows[signature])
      }
      else if(rows[signature].key>rowData.key && rows[signature].signType !== "K" && rows[signature].xrefSeq !== getPreviousSequence()){
        kickedRecords.push(rows[signature])
      }

    }

  };

  const updateRecordToOpen = (rows, rowData) =>{
    let signature;

    for(signature in rows){

      if(rows[signature].key===rowData.key){
        setRecordToOpen(rows[signature])
        setOpenDisplayRecord(rows[signature].routingTypeRaw)
        
      }
      else if(rows[signature].key>rowData.key){
        kickedRecords.push(rows[signature])
      }

    }
  }

  const clearUnnecessaryRecords = (rowData,choice) => {

    if(choice==="KICK" || choice==="OPEN"){
      while(prevRecords.length>0){
        prevRecords.pop();
      }
    }
    else{
      //Remove or filter out this record if it is in the  prevs list
      const updatedPrevList = prevRecords.filter(
      prevRecord => prevRecord.key !== rowData.key
      );

      setPrevRecords(updatedPrevList);
    }

    while(kickedRecords.length>0){
      kickedRecords.pop();
    }

    setRecordToOpen(null)
    setOpenDisplayRecord("")


  };

  const handleClickOpen = () => {
    setOpen(true);

    //Admin Update Rework is only allowed to proceed if there are no pending AU kicked signatures.
    joint.getPendingSignatures(setPendingSignatures, setValidate);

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
    setKickRecords([]);
    setPrevRecords([]);

    setOpen(false);
  };

  const handleChangeComment = event => {
    setComment(event.target.value)
  }

  const getPreviousSequence = () =>{
    const currentSeqInt = parseInt(xrefSequence)

    const prevSequence = currentSeqInt - 1

    let seqString = ""

    if(prevSequence < 10){
      seqString = "0" + prevSequence
    }
    else{
      seqString = prevSequence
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
                      maxNumberCharacters="40" 
                      textFieldRows={2}
                      disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                    />
                  </Grid>
                </Grid>
                </Container>
            </ExpansionPanel>
          <DialogActions>
            <ReviewAndSubmitPrevsAndKicksRework
              xref={xref}
              // getKickRecords={getKickRecords}
              // getPrevRecords={getPrevRecords}
              kickedRecords={kickedRecords}
              prevRecords={prevRecords}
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
                    <RoutingsSummary routingsSummary={routingsSummary} />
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
                kickedRecords={kickedRecords}
                recordToOpen={recordToOpen}
                setFullListOfRecords={setFullListOfRecords}
                previousSeq={getPreviousSequence()}
                previousSeqSummary={previousSeqSummary}
                highestWeldID = {highestWeldID}
                setHighestWeldID = {setHighestWeldID}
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
            ? [
                <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                  Information
                </DialogContentText>,
                <Divider style={{ font: "18px", color: "#6D80B6" }} />,
                info ? (
                  <Grid container spacing={1}>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Lead Trade"}
                        label={"Lead Trade"}
                        labelData={info.leadTrade}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Work Order"}
                        label={"Work Order"}
                        labelData={info.order}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Parent Part"}
                        label={"Parent Part"}
                        labelData={info.parentPart}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"System Type"}
                        label={"System Type"}
                        labelData={info.systemType}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Quantity"}
                        label={"Quantity"}
                        labelData={info.quantity}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Joint Design"}
                        label={"Joint Design"}
                        labelData={info.jointDesignation}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Weld Spec"}
                        label={"Weld Spec"}
                        labelData={info.weldSpec}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Secondary ID"}
                        label={"Secondary ID"}
                        labelData={info.secondaryId}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Secondary ID Ext."}
                        label={"Secondary ID Ext."}
                        labelData={info.secondaryIdExt}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"NCC/NON"}
                        label={"NCC/NON"}
                        labelData={info.nqcnon}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Subsafe"}
                        label={"Subsafe"}
                        labelData={info.subSafe}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"DSS-SOC"}
                        label={"DSS-SOC"}
                        labelData={info.dsssoc}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Part 1"}
                        label={"Part 1"}
                        labelData={info.part1}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Part 2"}
                        label={"Part 2"}
                        labelData={info.part2}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"Part 3"}
                        label={"Part 3"}
                        labelData={info.part3}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"IC1"}
                        label={"IC1"}
                        labelData={info.ic1}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"IC2"}
                        label={"IC2"}
                        labelData={info.ic2}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"ER 1"}
                        label={"ER 1"}
                        labelData={info.er1}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"ER 2"}
                        label={"ER 2"}
                        labelData={info.er2}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"ER 3"}
                        label={"ER 3"}
                        labelData={info.er3}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"ER4"}
                        label={"ER4"}
                        labelData={info.er4}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"FR-1"}
                        label={"FR-1"}
                        labelData={info.fr1}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"FR-2"}
                        label={"FR-2"}
                        labelData={info.fr2}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"LOC"}
                        label={"LOC"}
                        labelData={info.loc}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"SHEET"}
                        label={"SHEET"}
                        labelData={info.sheet}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"ZONE"}
                        label={"ZONE"}
                        labelData={info.zone}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"FILLET 1"}
                        label={"FILLET 1"}
                        labelData={info.fillet1}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"FILLET 2"}
                        label={"FILLET 2"}
                        labelData={info.fillet2}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"GRIND FLUSH"}
                        label={"GRIND FLUSH"}
                        labelData={info.grindFlush}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"VT ROOT"}
                        label={"VT ROOT"}
                        labelData={info.vtroot}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"VT FINAL"}
                        label={"VT FINAL"}
                        labelData={info.vtfinal}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"MT ROOT"}
                        label={"MT ROOT"}
                        labelData={info.mtroot}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"MTFINAL"}
                        label={"MTFINAL"}
                        labelData={info.mtfinal}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"MT DELAY"}
                        label={"MT DELAY"}
                        labelData={info.mtdelay}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"5X ROOT"}
                        label={"5X ROOT"}
                        labelData={info.fiveXroot}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"5X FINAL"}
                        label={"5X FINAL"}
                        labelData={info.fiveXfinal}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"PT ROOT"}
                        label={"PT ROOT"}
                        labelData={info.ptroot}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"PT FINAL"}
                        label={"PT FINAL"}
                        labelData={info.ptfinal}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"UT"}
                        label={"UT"}
                        labelData={info.ut}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"RT"}
                        label={"RT"}
                        labelData={info.rt}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"JSI REMARKS 1"}
                        label={"JSI REMARKS 1"}
                        labelData={info.jsiRemarks1}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"JSI REMARKS 2"}
                        label={"JSI REMARKS 2"}
                        labelData={info.jsiRemarks2}
                        true
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <RoutingsOQERow
                        key={"JSI REMARKS 3"}
                        label={"JSI REMARKS 3"}
                        labelData={info.jsiRemarks3}
                        true
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <RoutingsOQERow
                        key={"ADDITIONAL REQUIREMENTS"}
                        label={"ADDITIONAL REQUIREMENTS"}
                        labelData={info.additionalReq}
                        true
                      />
                    </Grid>
                  </Grid>
                ) : null
              ]
            : null}

          {showSection("comments")
            ? [
                <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                  {comments ? `Comments (${comments.length})` : `Comments`}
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
