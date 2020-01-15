import { Box, TableRow } from "@material-ui/core";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React from "react";
import CustomLabelDataRow from "../components/CustomLabelDataRow";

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
    <div className={classes.root}>
      <ExpansionPanel>
        <ExpansionPanelSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography className={classes.heading}>{commentsHeader}</Typography>
        </ExpansionPanelSummary>
        <Box p={3}>
          <TableRow>
            {/* <TableCell> */}
            <CustomLabelDataRow
              label="Date"
              labelData={props.date}
              hideIfEmpty="true"
            />
            {/* </TableCell> */}
          </TableRow>
          <TableRow>
            {/* <TableCell> */}
            <CustomLabelDataRow
              label="Name"
              labelData={props.name}
              hideIfEmpty="true"
            />
            {/* </TableCell> */}
          </TableRow>
          <TableRow>
            {/* <TableCell> */}
            <CustomLabelDataRow
              label="Badge"
              labelData={props.badge}
              hideIfEmpty="true"
            />
            {/* </TableCell> */}
          </TableRow>
          <TableRow>
            {/* <TableCell> */}
            <CustomLabelDataRow
              label="Dept"
              labelData={props.dept}
              hideIfEmpty="true"
            />
            {/* </TableCell> */}
          </TableRow>
        </Box>
      </ExpansionPanel>
    </div>
  );
};

export default CommentDetails;
