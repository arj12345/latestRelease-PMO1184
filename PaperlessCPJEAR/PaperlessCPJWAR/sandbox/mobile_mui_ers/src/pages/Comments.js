import { Button, TextField } from "@material-ui/core";
import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import axios from "axios";
import React from "react";
import CommentDetails from "../components/CommentDetails";
import TitleBar from "../components/TitleBar";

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

  const postCommentURL = "/rest/ersso/comments/add/" + xref;

  axios
    .post(postCommentURL, JSON.stringify(commentPayLoad(message)), {
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then(
      response => {
        console.log(response);
      },
      error => {
        console.log(error);
      }
    );
};

const Comments = props => {
  const { commentsEntry, xref } = props;

  let commentsTitle = " COMMENTS";
  console.log("Comments Entry-" + commentsEntry);
  console.log("XREF->" + xref);

  // const commentEntry = props.commentEntry;

  if (props.comments) {
    commentsTitle = props.comments.length + " COMMENTS";
  }

  if (props.comments) {
    return (
      <div>
        <TitleBar title={commentsTitle} />

        <br />
        <TextField
          // value={props.commentEntry}
          onChange={e => (commentEntryLocal = e.target.value)}
          id="outlined-basic"
          label="Comments"
          variant="outlined"
          fullWidth="true"
          // onChange={handleChange}
        />
        <br />
        <br />
        <Button
          aria-controls="customized-menu"
          aria-haspopup="true"
          variant="contained"
          color="primary"
          size="large"
          onClick={e => sendComment(commentEntryLocal, xref)}
        >
          Submit
        </Button>

        <Grid container direction="row">
          <Box p={1}>
            {props.comments.map((comment, i) => (
              <CommentDetails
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
      </div>
    );
  } else {
    return <div></div>;
  }
};

export default Comments;
