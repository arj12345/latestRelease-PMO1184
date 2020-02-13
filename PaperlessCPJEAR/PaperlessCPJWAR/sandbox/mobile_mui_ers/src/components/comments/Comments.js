import { Button, TextField, Typography } from "@material-ui/core";
import { Divider, Box } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import CommentOutlined from "@material-ui/icons/CommentOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import axios from "axios";
import React from "react";
import CommentCard from "./CommentCard";
import { EBDT_BASE } from "../../Constants";
import "./Comments.css";

let commentEntryLocal = "";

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

const sendComment = (message, xref) => {
  console.log("Send Comment->" + xref);

  const postCommentURL = EBDT_BASE + "/rest/ersso/comments/add/" + xref;

  axios
    .post(postCommentURL, JSON.stringify(commentPayLoad(message)), {
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then(
      response => {
        alert(response);
        console.log(response);
      },
      error => {
        alert(error);
        console.log(error);
      }
    );
};

const Comments = props => {
  const { comments, commentsEntry, xref } = props;

  let commentsTitle = "Comments";

  if (props.comments) {
    commentsTitle = "Comments (" + props.comments.length + ")";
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

        {props.comments ? (
          <Grid container direction="row">
            <Box p={1}>
              {props.comments.map((comment, index) => (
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
        style={{ marginTop: "10px", marginBottom: "10px"}}
        onChange={e => (commentEntryLocal = e.target.value)}
        id="outlined-basic"
        label="Comments"
        variant="outlined"
        fullWidth
        // onChange={handleChange}
      />

      <Button
        // aria-controls="customized-menu"
        // aria-haspopup="true"
        variant="contained"
        color="primary"
        size="large"
        style={{ marginTop: "0px", marginBottom: "10px"}}
        onClick={e => sendComment(commentEntryLocal, xref)}
      >
        Submit
      </Button>
    </>
  );
};

export default Comments;
