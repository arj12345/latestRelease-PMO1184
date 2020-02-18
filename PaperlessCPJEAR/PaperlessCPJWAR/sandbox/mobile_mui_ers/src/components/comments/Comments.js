import { Button, TextField, Typography } from "@material-ui/core";
import { Box, Divider } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import CommentOutlined from "@material-ui/icons/CommentOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import axios from "axios";
import React from "react";
import { EBDT_BASE } from "../../Constants";
import CommentCard from "./CommentCard";
import "./Comments.css";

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

const sendComment = (xref, handleSubmit) => {

  console.log("Send Comment->" + xref);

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
        // alert(response);
        console.log(response);

        //If the submission of the comments was successful then reload dashboard xref value to show updated Comments List
        handleSubmit();
      },
      error => {
        alert(error);
        console.log(error);
      }
    );
};

const Comments = props => {
  const {comments, xref, handleSubmit} = props;

  let commentsTitle = "Comments";

  if (comments) {
    commentsTitle = "Comments (" + comments.length + ")";
  }

  return (
    <>
      <Divider />
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary
          expandIcon={<ExpandMoreIcon style={{ color: "white" }} />}
          style={{ backgroundColor: "#103859", color: "white" }}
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
      </ExpansionPanel>

      <TextField
        required
        style={{ marginTop: "10px", marginBottom: "10px"}}
        id="newCommentsEntry"
        label="Comments (max 50 chars)"
        variant="outlined"
        fullWidth
        inputProps={{ maxLength: 50 }}
      />

      <Button
        variant="contained"
        color="primary"
        size="large"
        style={{ marginTop: "0px", marginBottom: "10px"}}
        onClick={e => sendComment(xref, handleSubmit)}
      >
        Submit
      </Button>
    </>
  );
};

export default Comments;
