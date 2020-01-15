import { Button, TextField } from "@material-ui/core";
import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import React from "react";
import CommentDetails from "../components/CommentDetails";
import TitleBar from "../components/TitleBar";

const Comments = props => {
  let commentsTitle = " COMMENTS";

  if (props.comments) {
    commentsTitle = props.comments.length + " COMMENTS";

    // {
    //   props.comments.map(
    //     (comment, i) => (
    //       console.log(comment),
    //       console.log(comment.sequence),
    //       console.log(comment.comment)
    //     )
    //   );
    // }
  }

  if (props.comments) {
    return (
      <div>
        <TitleBar title={commentsTitle} />

        <br />
        <TextField
          id="outlined-basic"
          label="Comments"
          variant="outlined"
          fullWidth="true"
        />
        <br />
        <br />
        <Button
          aria-controls="customized-menu"
          aria-haspopup="true"
          variant="contained"
          color="primary"
          size="large"
          // onClick={handleClick}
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

  // {
  //   return(
  //     <div>
  //       <ul>
  //         {props.comments.map((comment, i) => (
  //           <li key="{i}">{comment.sequence}</li>,
  //           <li >{comment.comment}</li>
  //         ))}
  //       </ul>
  //     </div>
  //   );
  // } else {
  //   return <div></div>
  // }
};

export default Comments;
