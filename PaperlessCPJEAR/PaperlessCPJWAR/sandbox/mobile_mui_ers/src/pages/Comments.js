import { Typography, Button, TextField } from "@material-ui/core";
import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import axios from "axios";
import React from "react";
import CommentDetails from "../components/CommentDetails";
import TitleBar from "../components/TitleBar";
import { EBDT_BASE } from "../Constants";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import CommentOutlined from "@material-ui/icons/CommentOutlined";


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
  const { commentsEntry, xref } = props;

  let commentsTitle = " COMMENTS";
  // console.log("Comments Entry-" + commentsEntry);
  // console.log("XREF->" + xref);

  // const commentEntry = props.commentEntry;

  if (props.comments) {
    commentsTitle = props.comments.length + " Comments";
  }

  if (props.comments) {
    return (
      <div>
        {/* <TitleBar title={commentsTitle} /> */}

        <ExpansionPanel defaultExpanded>
          <ExpansionPanelSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header">
            <CommentOutlined />
            <Typography variant="header">
                {commentsTitle}
            </Typography>
          </ExpansionPanelSummary>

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
      </div>
    );
  } else {
    return <div></div>;
  }
};

export default Comments;
