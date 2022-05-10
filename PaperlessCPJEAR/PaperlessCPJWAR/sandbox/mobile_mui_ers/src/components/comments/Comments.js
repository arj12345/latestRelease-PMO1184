import { TextField, Typography } from "@material-ui/core";
import { Box, CircularProgress, Divider } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import CommentOutlined from "@material-ui/icons/CommentOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React, { useState } from "react";
import notify, { ERROR } from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import CommentCard from "./CommentCard";
import CommentCPJ from "./CommentCPJ";
import CommentDXC from "./CommentDXC";
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils";
import Tooltip from "@material-ui/core/Tooltip";
import { spacing } from '@material-ui/system'
import Toolbar from '@material-ui/core/Toolbar';
import Button from "@material-ui/core/Button";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important",
      //marginLeft: "1.5rem",
      //marginRight: "1.5rem"
    }
  },
  cssFocused: {
    //marginLeft: "1.5rem",
    //marginRight: "1.5rem"
  },
  notchedOutline: {
    borderWidth: "1px",
    //marginLeft: "1.5rem",
    //marginRight: "1.5rem"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" },
    //marginLeft: "1.5rem",
    //marginRight: "1.5rem"
  },
  flexEnd:{
    justifyContent: 'flex-end',
    padding: 0
  },
  buttonColor: {
    color: "#3498db !important"
  },
}));

const getCPJComments = ebGatherAllData => {
  let cpjComments = [];

  if (ebGatherAllData) {
    const responseMap = Object.keys(ebGatherAllData);

    responseMap.map((subSection, index) => {
      // console.log(subSection);

      //There should be exactly one unique record for this XREF in the overall Data table.  The joint process type will be obtained
      //from this one record.
      if (subSection === "comments") {
        //Found cpj comments section, set and return
        cpjComments = ebGatherAllData[subSection];

        // ebGatherAllData[subSection].map((record, index) => {
        //   const recordJSON = JSON.stringify(record);
        //   // console.log(recordJSON)
        //   // console.log("Joint No: " + record.jointNo);
        //   // console.log("Process Type: " + record.processType);
        //   // return record.processType;
        //   jointType = record.processType;

        // });
      }
    });
  }

  return cpjComments;
};

const getJointProcessType = ebGatherAllData => {
  let jointType = "";

  if (ebGatherAllData) {
    const responseMap = Object.keys(ebGatherAllData);

    responseMap.map((subSection, index) => {
      // console.log(subSection);

      //There should be exactly one unique record for this XREF in the overall Data table.  The joint process type will be obtained
      //from this one record.
      if (subSection === "overallData") {
        ebGatherAllData[subSection].map((record, index) => {
          const recordJSON = JSON.stringify(record);
          // console.log(recordJSON)
          // console.log("Joint No: " + record.jointNo);
          // console.log("Process Type: " + record.processType);
          // return record.processType;
          jointType = record.processType;

          // if(record.processType === 'P2'){
          //   jointType = 'P2';
          // }
        });
      }
    });
  }

  return jointType;
};

const Comments = ({
  comments,
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  handleSubmit,
  commentsRef, //Quick link back to comments section,
  jointType, //passing in jointType since we now do check in app.js
  setOpenSignDrawer
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [openBG, setOpenBG] = useState(false);

  //const jointType = getJointProcessType(ebGatherAllData);
  const cpjComments = getCPJComments(ebGatherAllData);

  // console.log("Joint Type Returned from Overall Data Table: " + jointType)

  const buttonTitle = `Submit`;

  const readyForBG = "READY FOR BKGMT"

  let commentsTitle = "Comments";

  if (comments && cpjComments) {
    const combinedCommentsCount = comments.length + cpjComments.length;
    commentsTitle = "Comments (" + combinedCommentsCount + ")";
  } else if (comments) {
    commentsTitle = "Comments (" + comments.length + ")";
  } else if (cpjComments.length > 0) {
    commentsTitle = "CPJ Comments (" + cpjComments.length + ")";
  }

  const cleanup = () => {
    handleSubmit(xref);
    closeLoadingDialog();

    //Suppose to scroll back to the component section of ERS but isn't working?
    // scrollToComponent(commentsRef.current, {align: 'top'})
  };

  const openReadyForBGDialog = () =>{
    setOpenBG(true)
  } 

  const openLoadingDialog = () => {
    setLoadingAction(true);
    setOpen(true);
  };

  const closeLoadingDialog = () => { 
    setLoadingAction(false);
    setOpen(false);
  };

  const handleYesBG = () => {
    setOpenBG(false)
    addNewDXCComment("READY FOR BKGMT")
  }

  const handleNoBG = () => {
    setOpenBG(false)
  }

  const addNewCPJComment = comment => {
    const newComment = new CommentCPJ(
      xref,
      xrefSequence,
      userInfo.badge,
      comment,
      userInfo.departmentnumber,
      userInfo.surname.toUpperCase(),
      cleanup,
      closeLoadingDialog,
      setOpenSignDrawer
    );

    openLoadingDialog(true);

    newComment.insert();
  };

  const addNewDXCComment = comment => {
    //DXC's service for inserting a ERS comment only requires xref and comment entry, user informatino from SS is automatically added on the web service side.
    const newComment = new CommentDXC(
      xref,
      comment,
      cleanup,
      closeLoadingDialog,
      setOpenSignDrawer
    );

    openLoadingDialog(true);

    newComment.insert();
  };

  const addNewComment = () => {
    // alert("CPJ Joint? " + jointType);

    const newComment = document.getElementById("newCommentsEntry").value.trim().toUpperCase();

    //Recognize if the user tried to submit a blank or empty comment.  Notify user of their mistake and no need to go any further.
    if (newComment) {
      //Check Joint Type.  If CPJ Joint use CPJ EB Service.  If not a CPJ Joint then submit the comment to ERS using existing DXC's write service.
      jointType !== "Other"
        ? addNewCPJComment(newComment)
        : addNewDXCComment(newComment);
    } else {
      notify("Comments cannot be blank.", ERROR);
    }
  };

  //If User is trying to add a new comment then show the progress dialog during web service call.
  if (loadingAction) {
    return (
      <>
        <Dialog
          open={open}
          onClose={closeLoadingDialog}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            ... Adding New Comment
          </DialogTitle>
          <DialogContent>
            <CircularProgress color="primary" />
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <>
      <Divider />
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <CommentOutlined style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {commentsTitle}</Typography>
        </ExpansionPanelSummary>

        {comments ? (
          <Grid container direction="row">
            <Box p={1}>
              {comments.map((comment, index) => (
                <CommentCard
                  key={index}
                  sequence={comment.sequence}
                  comment={comment.comment}
                  date={comment.date}
                  name={comment.name}
                  badge={comment.badge}
                  dept={comment.dept}
                />
              ))}
            </Box>
          </Grid>
        ) : null}

        {cpjComments ? (
          <Grid container direction="row">
            <Box p={1}>
              {cpjComments.map((comment, index) => (
                <CommentCard
                  key={index}
                  sequence={comment.xrefSeq}
                  comment={comment.comments}
                  date={convertUTCDateToLocalDate(new Date(comment.dateTime))}
                  name={comment.username}
                  badge={comment.badge}
                  dept={comment.department}
                  processCode={comment.processCode}
                  processDescription={comment.processDescription}
                  deficiencyCode={comment.deficiencyCode}
                  deficiencyDescription={comment.deficiencyDescription}
                />
              ))}
            </Box>
          </Grid>
        ) : null}

        <TextField
          required
          InputLabelProps={{
            classes: {
              root: classes.cssLabel,
              focused: classes.cssFocused
            }
          }}
          InputProps={{
            classes: {
              root: classes.cssOutlinedInput,
              focused: classes.cssFocused,
              notchedOutline: classes.notchedOutline
            }
          }}
          style={{
            margin: "10px 1.5rem",
            width: "97%"
          }}
          id="newCommentsEntry"
          label="Comments (max 44 chars)"
          variant="outlined"

          inputProps={{
            style: {
              textTransform: "uppercase"
            }, maxLength: 44
          }}  //Even though the service takes max 50 chars we need to reduce down to 44 since that is the MF max.
        />

        
        

        <Toolbar>
            <CustomButton text={buttonTitle} onClick={e => addNewComment()} />
            {jointType === "Other" ? (<CustomButton text={readyForBG} onClick={e => openReadyForBGDialog()}/>): null} 
        </Toolbar>
      </ExpansionPanel>

      {openBG === true ? (
      <Dialog
        open={openBG}
        disableBackdropClick={true}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">
          Are you sure you want to submit a "READY FOR BKGMT" comment?
          </DialogTitle>
        <DialogContent className={classes.root}>
        <Toolbar classes={{root: classes.flexEnd}}>
          <Button onClick={e => handleNoBG()}  classes={{ root: classes.buttonColor }}>
            Cancel
          </Button>
          <CustomButton text="Submit" onClick={e => handleYesBG()}/>
          </Toolbar>
        </DialogContent>

      </Dialog>
    ) : null}
      
    </>
  );
};

export default Comments;
