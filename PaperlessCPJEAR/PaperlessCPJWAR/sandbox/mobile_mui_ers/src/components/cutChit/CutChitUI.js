import { Box, Container, Divider, Grid } from "@material-ui/core/";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import ClosedCaption from "@material-ui/icons/ClosedCaption";
import React, { useState } from "react";
import AdminPageHeader from "../adminShared/AdminPageHeader";
import AdminXREFInfoToolbar from "../adminShared/AdminXREFInfoToolbar";
import notify, { ERROR } from "../alerts/notifier";
import CommentsSimple from "../comments/CommentsSimple";
import { XREFContext } from "../contextStore/xref-context";
import CustomCPJDropDrown from "../customShared/CustomCPJDropDrown";
import RoutingsSummary from "../routings/RoutingsSummary";
import InformationBySeq from "../xrefHistory/InformationBySeq";
import CutChitCPJSignatures from "./CutChitCPJSignatures";
import ReviewAndSubmitCutChit from "./ReviewAndSubmitCutChit";
import {P1} from "../../Constants";

const useStyles = makeStyles((theme) => ({
  buttonColor: {
    color: "#3498db !important",
  },
  root: {
    "& .MuiTextField-root": {
      margin: theme.spacing(1),
      width: "1000px",
    },
  },
}));

const CutChitUI = ({ handleSubmit, joint }) => {
  const ctx = React.useContext(XREFContext);
  const thisXREF = ctx.thisXREF;

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [prevRecords, setPrevRecords] = React.useState([]);
  const [openRecords, setOpenRecords] = React.useState([]);
  const [fullListOfRecords, setFullListOfRecords] = React.useState([]);

  const [section, setSection] = React.useState(() => []);
  const [pendingSignatures, setPendingSignatures] = React.useState([]);
  const [validated, setValidate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState(false);

  const [signatures, setSignatures] = React.useState(null);

  const processDropDownList =
    "1 - DESIGN, 2 - PLANNING, 3 - MATERIAL, 4 - MACHINING, 5 - WELD, 6 - RECORD ENTRY ERROR, 7 - FABRICATION ERROR, 8 - INSTALLATION ERROR, 9 - OTHER";

  const deficiencyDropDownList =
    "A - ACCESS, B - OFF LOCATION, C - ORIENTATION, D - FAIRNESS/ALIGNMENT, E- CLEARANCE, F - SEQUENCE, G - DISTORTION, H - SIZE, I - TOLERANCE, J - VIOLATE SOLD NDT, K - TEST FAILURE, L - LOST, M - DAMAGED, N - VENDOR/GFE, O - OTHER";

  const changeReasonList = (thisXREF.processType === P1) ? "CUT CHIT, OTHER" : "DEPROGRESS JOINT, OTHER";

  const handleFormat = (event, newSection) => {
    // console.log(newSection);
    setSection(newSection);
  };

  const showSection = (sectionName) => {
    if (section.includes(sectionName)) return true;

    return false;
  };
  // alert(userInfo.givenname + " badge:" +userInfo.badge + " id:"+userInfo.userid)

  const updateRecordToOpen = (rowData) => {
    // setOpenRecords(openRecords.filter(openRecord => openRecord[0].record.key !== rowData[0].record.key));
    setPrevRecords(
      prevRecords.filter(
        (prevRecord) => prevRecord[0].record.key !== rowData[0].record.key
      )
    );

    const existingOpenRecord = openRecords.filter(
      (openRecord) => openRecord[0].record.key === rowData[0].record.key
    );

    //If a existing Kick Record already exists skip this part.
    existingOpenRecord.length === 0
      ? setOpenRecords([...openRecords, rowData])
      : null;
  };

  const updateRecordToPrev = (rowData) => {
    setOpenRecords(
      openRecords.filter(
        (openRecord) => openRecord[0].record.key !== rowData[0].record.key
      )
    );

    const existingPrevRecord = prevRecords.filter(
      (prevRecord) => prevRecord[0].record.key === rowData[0].record.key
    );

    existingPrevRecord.length === 0
      ? setPrevRecords([...prevRecords, rowData])
      : null;
  };

  const clearUnnecessaryRecords = (rowData) => {
    setOpenRecords(
      openRecords.filter(
        (openRecord) => openRecord[0].record.key !== rowData[0].record.key
      )
    );

    //Remove or filter out this record if it is in the  prevs list
    const updatedPrevList = prevRecords.filter(
      (prevRecord) => prevRecord[0].record.key !== rowData[0].record.key
    );

    setPrevRecords(updatedPrevList);
  };

  const handleClickOpen = () => {
    setLoading(true);

    if (!thisXREF.routings) {
      notify(
        "This XREF currently has no ERS routings.  Cut Chit Cannot be performed.",
        ERROR
      );
      setErrors(true);
    }

    //Cut Chit is only allowed to proceed if there are no pending AU kicked signatures.
    joint.getPendingSignatures(
      setPendingSignatures,
      setValidate,
      setLoading,
      setOpen
    );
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
      {!validated && loading
        ? null
        : // <Dialog
          //   maxWidth="xl"
          //   open={true}
          //   onClose={handleClose}
          // >
          //   <DialogContent>
          //     <ProgressIndicator message={"Verifying Access"} color={"blue"} />
          //   </DialogContent>
          // </Dialog>
          !errors && (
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
                <AdminPageHeader pageTitle={"Cut Chit"} />

                <Container
                  maxWidth="lg"
                  style={{
                    // backgroundColor: "#b2bec3",
                    // backgroundColor: "#dfe6e9",  //City Lights
                    // paddingTop: "10px",
                    // paddingBottom: "10px",
                    // marginTop: "5px",
                    borderStyle: "dotted",
                    // borderStyle: "solid"
                  }}
                >
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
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
                    </Grid>
                    <Grid item xs={6}>
                      <Grid container spacing={3}>
                        <Grid item xs={4}>
                          <CustomCPJDropDrown
                            id={"CC_NUMBER"}
                            title={"CC Number"}
                            maxNumberCharacters="6" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                            textFieldRows={1}
                            disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                          />
                        </Grid>
                        <Grid item xs={4}>
                          <CustomCPJDropDrown
                            id={"CC_REASON"}
                            title={"Cut Reason Code"}
                            maxNumberCharacters="4" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                            textFieldRows={1}
                            disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                          />
                        </Grid>
                        <Grid item xs={4}>
                          <CustomCPJDropDrown
                            id={"CC_DATE"}
                            title={"Cut Date"}
                            maxNumberCharacters="10" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                            textFieldRows={1}
                            disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <CustomCPJDropDrown
                            id={"CC_REMARKS"}
                            title={"Remarks"}
                            maxNumberCharacters="200" //We know that ERS Cut Chit will fail if user enters in more than 40 characters.  Do not allow this.
                            textFieldRows={2}
                            disableTextField={false} //Disables the user entry for textfield. Entry will have to come from dropdown list or default value.
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Container>
                {/* Cut Chit for P1 needs four additional UI fields.  UI must offer the four additional fields.  The action of the cut chit will write two Comments to PPLS database to encompass the current fields plus and additional Comment to encompass the new fields.  No change to ERS Comments.  The Partial Signature that we currently write back to ERS will include the writing of the new fields in fields that already exist today.  

CC Number - 

Cut Reason

Cut Date

Remarks - */}

                <DialogActions>
                  <AdminXREFInfoToolbar
                    section={section}
                    handleFormat={handleFormat}
                  />
                  <ReviewAndSubmitCutChit
                    xref={thisXREF.xref}
                    xrefSequence={thisXREF.sequence}
                    currentRouting={thisXREF.currentRouting}
                    signatures={signatures} //Filtered list in order of Signatures in displayed table.
                    routings={thisXREF.routings}
                    prevRecords={prevRecords}
                    openRecords={openRecords}
                    handleClose={handleClose}
                    userInfo={ctx.userInfo}
                    handleSubmit={handleSubmit}
                    jointNumber={thisXREF.jointNum}
                    hull={thisXREF.hull}
                    isJointButtWeld={thisXREF.isJointButtWeld}
                    nextJob={thisXREF.nextJob}
                    fullListOfRecords={fullListOfRecords}
                    processType={thisXREF.processType}
                    stopLightStatus={thisXREF.stopLightStatus}
                    overallData={thisXREF.ebGatherAllData.overallData}
                    bayDesignReqs={thisXREF.bayDesignReqs}
                    leadTrade={thisXREF.Info.leadTrade}
                    jointType={thisXREF.Info.jointType}
                    info={thisXREF.extraDetails}
                    specialConditions={thisXREF.specialConditions}
                    overrides={thisXREF.overrides}
                    allSeqSignatures={thisXREF.allSeqSignatures}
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
                      <RoutingsSummary />
                    </>
                  </Grid>
                  <Grid item xs={9}>
                    <CutChitCPJSignatures
                      xref={thisXREF.xref}
                      xrefSequence={thisXREF.sequence}
                      processType={thisXREF.processType}
                      updateRecordToPrev={updateRecordToPrev}
                      clearUnnecessaryRecords={clearUnnecessaryRecords}
                      signatures={signatures}
                      setSignatures={setSignatures}
                      setFullListOfRecords={setFullListOfRecords}
                    />
                  </Grid>
                </Grid>

                {showSection("information") && (
                  <InformationBySeq info={thisXREF.extraDetails} />
                )}

                {showSection("comments") && (
                  <CommentsSimple
                    ersComments={thisXREF.comments}
                    cpjComments={thisXREF.ebGatherAllData.comments}
                  />
                )}

                {showSection("weldProcedures") && [
                  <DialogContentText style={{ font: "18px", color: "#6D80B6" }}>
                    {thisXREF.weldProcedures
                      ? `Weld Procedures (${thisXREF.weldProcedures.length})`
                      : `Weld Procedures`}
                  </DialogContentText>,
                  <Divider style={{ font: "18px", color: "#6D80B6" }} />,
                  thisXREF.weldProcedures && (
                    <Grid container direction="row">
                      <Box p={1}>
                        {thisXREF.weldProcedures.map((wp, index) => (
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
                  ),
                ]}
              </DialogContent>
            </Dialog>
          )}
    </>
  );
};

export default CutChitUI;
