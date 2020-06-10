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
import axios from "axios";
import React, { useState } from "react";
import { EBDT_BASE } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import CommentCard from "./CommentCard";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    "&$cssFocused $notchedOutline": {
      borderColor: "#3498db !important"
    }
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: "1px"
  },
  cssLabel: {
    "&$cssFocused": { color: "#3498db !important" }
  }
}));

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
  handleSubmit
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  // if(userInfo){
  //   console.log("Department " + userInfo.departmentnumber);
  //   console.log("UserID " + userInfo.userid);
  //   console.log("Badge:  " + userInfo.badge);
  //   console.log("lastName: " + userInfo.surname);
  // }

  const jointType = getJointProcessType(ebGatherAllData);

  // console.log("Joint Type Returned from Overall Data Table: " + jointType)

  const buttonTitle = `Add  ${jointType} Comment`;

  let commentsTitle = "Comments";

  if (comments) {
    commentsTitle = "Comments (" + comments.length + ")";
  }

  const openLoadingDialog = () => {
    setLoadingAction(true);
    setOpen(true);
  };

  const closeLoadingDialog = () => {
    setLoadingAction(false);
    setOpen(false);
  };

  const dxcCommentPayLoad = comment => {
    const payload = {
      sequence: "",
      comment,
      date: "",
      name: "",
      badge: "",
      dept: ""
    };

    return payload;
  };

  const addNewDXCComment = () => {
    console.log("Send DXC Comment->" + xref);

    openLoadingDialog(true);

    const newCommentsEntry = document.getElementById("newCommentsEntry").value;

    const postCommentURL = EBDT_BASE + "/rest/ersso/comments/add/" + xref;

    axios
      .post(
        postCommentURL,
        JSON.stringify(dxcCommentPayLoad(newCommentsEntry)),
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      )
      .then(
        response => {
          // console.log(response);
          if (response.data.status.toUpperCase() == "SUCCESS") {
            notify(response.data.responseMsg, SUCCESS);

            //If the submission of the comments was successful then reload dashboard xref value to show updated Comments List
            handleSubmit();
            closeLoadingDialog();
          } else {
            closeLoadingDialog();
            notify(response.data.responseMsg, ERROR);
            console.log(error);
          }
        },
        error => {
          closeLoadingDialog();
          notify(error.toString(), ERROR);
          console.log(error);
        }
      );
  };

  const ebCommentPayLoad = comments => {
    const xrefId = xref ? xref : "?";
    const xrefSeq = xrefSequence ? xrefSequence : "?";
    const badge = userInfo ? userInfo.badge : "?";
    const department = userInfo ? userInfo.departmentnumber : "?";
    const username = userInfo ? userInfo.userid : "?";
    // const username = userInfo ? userInfo.surname : '?';

    const payload = {
      id: {
        xrefId,
        xrefSeq,
        badge,
        dateTime: null //Web Service Side will take care of current timestamp.
      },
      comments,
      department,
      username
    };

    return payload;
  };

  const addNewCPJComment = () => {
    console.log("Send EB CPJ Comment->" + xref);

    openLoadingDialog(true);

    const newCommentsEntry = document.getElementById("newCommentsEntry").value;

    const url = "PPLSCPJ/rest/addComment/" + xref;
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, JSON.stringify(ebCommentPayLoad(newCommentsEntry)), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // console.log("DATA:" + response.data.data);
          // console.log(`MESSAGE` + response.data.message);
          // console.log("Success Or Not:" + response.data.success);
          // if (response.data.status.toUpperCase() == "SUCCESS") {
          if (response.data.success) {
            notify(response.data.message, SUCCESS);

            //If the submission of the comments was successful then reload dashboard xref value to show updated Comments List
            handleSubmit();
            closeLoadingDialog();
          } else {
            closeLoadingDialog();
            notify(response.data.responseMsg, ERROR);
            console.log(error);
          }
        },
        error => {
          closeLoadingDialog();
          notify(error.toString(), ERROR);
          console.log(error);
        }
      );
  };

  const addNewComment = () => {
    // alert("CPJ Joint?? " + jointType);

    //Check Joint Type.  If CPJ Joint use CPJ EB Service.  If not a CPJ Joint then submit the comment to ERS using existing DXC's write service.
    jointType !== "" ? addNewCPJComment() : addNewDXCComment();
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
        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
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
          style={{ marginTop: "10px", marginBottom: "10px" }}
          id="newCommentsEntry"
          label="Comments (max 50 chars)"
          variant="outlined"
          fullWidth
          inputProps={{ maxLength: 50 }}
        />

        <CustomButton text={buttonTitle} onClick={e => addNewComment()} />
      </ExpansionPanel>
    </>
  );
};

export default Comments;
