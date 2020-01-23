import { Box, TableRow } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import CustomLabelDataRow from "../components/CustomLabelDataRow";
import CustomCommentsCard from "./CustomCommentsCard";
import CustomCommentHeader from "./CustomCommentHeader";
import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles(theme => ({
  root: {
    width: "100%"
  },
  heading: {
    fontSize: theme.typography.pxToRem(18),
    fontWeight: theme.typography.fontWeightRegular
  }
}));

const CommentDetails = props => {
  const classes = useStyles();

  const commentsHeader = " SEQ: " + props.sequence + "  " + props.comment;

  return (
    <div>
      {/* <ExpansionPanel>
        <ExpansionPanelSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        > */}

          {/* <CustomCommentsCard data={props} /> */}
          <CustomCommentHeader data={props} />

      {/* </ExpansionPanelSummary>
      </ExpansionPanel> */}
    </div>
  );
};

export default CommentDetails;
