import React, { useState } from "react";
import { Button, TextField, Typography } from "@material-ui/core";
import { Box, CircularProgress, Divider } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import CommentOutlined from "@material-ui/icons/CommentOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import axios from "axios";
import { EBDT_BASE } from "../../Constants";
import CommentCard from "./CommentCard";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: '#3498db !important',
    }
    
  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: '1px',
  },
  cssLabel: {
    '&$cssFocused': {color: '#3498db !important'}
  }

}));

const Comments = props => {
  const classes = useStyles();

  const { comments, xref, handleSubmit } = props;

  const [open, setOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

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

  const commentPayLoad = comment => {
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

  //Web Service call to attempt to add new weld procedure form
  const addNewComment = (xref, handleSubmit) => {
    console.log("Send Comment->" + xref);

    openLoadingDialog(true);

    const newCommentsEntry = document.getElementById("newCommentsEntry").value;

    const postCommentURL = EBDT_BASE + "/rest/ersso/comments/add/" + xref;

    axios
      .post(postCommentURL, JSON.stringify(commentPayLoad(newCommentsEntry)), {
        headers: {
          "Content-Type": "application/json"
        }
      })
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
        <ExpansionPanelSummary
          expandIcon={<ExpandMoreIcon/>}
        >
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
              focused: classes.cssFocused,
            },
          }}
          InputProps={{
            classes: {
              root: classes.cssOutlinedInput,
              focused: classes.cssFocused,
              notchedOutline: classes.notchedOutline,
            }
        }}
        style={{ marginTop: "10px", marginBottom: "10px" }}
        id="newCommentsEntry"
        label="Comments (max 50 chars)"
        variant="outlined"
        fullWidth
        inputProps={{ maxLength: 50 }}
      />

      <CustomButton
        text="Add Comment" 
        onClick={e => addNewComment(xref, handleSubmit)}
      />
      </ExpansionPanel>

 
      
    </>
  );
};

export default Comments;
