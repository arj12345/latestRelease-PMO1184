import { Button, TextField, Typography } from "@material-ui/core";
import { Divider, Box } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import CommentOutlined from "@material-ui/icons/CommentOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import axios from "axios";
import React from "react";
import CommentCard from "../components/CommentCard";
import { EBDT_BASE } from "../Constants";
import "./Comments.css"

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

  console.log(props)
  const {comments, commentsEntry, xref } = props;

  console.log(props)

  let commentsTitle = "Comments";

  if (props.comments) {
    commentsTitle = "Comments (" + props.comments.length + ")";
  }

  if (props.comments) {
    return (
      <>
        {/* <TitleBar title={commentsTitle} /> */}

        <ExpansionPanel defaultExpanded>
          <ExpansionPanelSummary
            expandIcon={<ExpandMoreIcon />}
            // aria-controls="panel1a-content"
            // id="panel1a-header"
            className="expandTitleStyle"
          >
            <CommentOutlined />
            <Typography variant="inherit"> {commentsTitle}</Typography>
          </ExpansionPanelSummary>

          <Divider />

          <Grid container direction="row">
            <Box p={1}>
              {props.comments.map((comment, i) => (
                <CommentCard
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
        </ExpansionPanel>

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
      </>
    );
  } else {
    return <></>;
  }
};

export default Comments;
