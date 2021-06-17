import { Avatar, Box, Grid, Divider } from "@material-ui/core/";
import { blue, deepOrange, deepPurple, green } from "@material-ui/core/colors";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import "./CommentCard.css";

const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  sequenceDefault: {
    backgroundColor: "#B22222" //FireBrick
  },
  sequenceOne: {
    backgroundColor: "#3498db"
  },
  sequenceTwo: {
    backgroundColor: "#2ecc71"
  },
  sequenceThree: {
    backgroundColor: "#9b59b6"
  }
}));

const CommentCard = ({ sequence, name, badge, dept, date, comment, processCode, processDescription, deficiencyCode, deficiencyDescription }) => {
  const classes = useStyles();

  let badgeLabel = "";
  let department = "";
  let processCodeLabel = "";
  let processDescriptionLabel = "";
  let deficiencyCodeLabel = "";
  let deficiencyDescriptionLabel = ""

  //default color
  let badgeColor = classes.sequenceDefault;

  //Change the badge color if sequence is 1, 2 or 3
  if (sequence == "01") {
    badgeColor = classes.sequenceOne;
  } else if (sequence == "02") {
    badgeColor = classes.sequenceTwo;
  } else if (sequence == "03") {
    badgeColor = classes.sequenceThree;
  }

  if (dept) {
    //If dept is not empty prefix with 'D'
    department = "Department: " + dept;
  }

  if (badge) {
    //If badge is not empty create the label that will show
    badgeLabel = "  Badge: " + badge;
  }

  if (processCode) {
    processCodeLabel = "Process Code: " + processCode;
  }

  if (processDescription) {
    processDescriptionLabel = "  Process Description: " + processDescription;
  }

  if (deficiencyCode) {
    deficiencyCodeLabel = "Deficiency Code: " + deficiencyCode;
  }

  if (deficiencyDescription) {
    deficiencyDescriptionLabel = "  Deficiency Description: " + deficiencyDescription;
  }

  return (
    <>
      <Divider />
      <Box p={1}>
        <Grid container className={classes.root} alignItems="flex-start" style={{ marginBottom: "2.5rem" }}>
          <Grid item>
            <Avatar className={badgeColor}>
              <font size="2.5">
                SE<br></br>
                {sequence}
              </font>
            </Avatar>
          </Grid>
          <Grid item>
            <Grid
              container
              alignItems="flex-start"
              spacing={2}
              direction="column"
            >
              <Grid container direction="row" spacing={2} style={{ marginTop: "10px" }}>
                <Grid item>
                  <font className="nameSG">
                    <b>{name}</b>
                  </font>
                </Grid>

                <Grid item>
                  <font className="badgeSG">
                    {badgeLabel}  &nbsp;&nbsp;&nbsp;  {department}
                  </font>
                </Grid>
                <Grid item>
                  <font className="badgeSG">
                    {processCodeLabel}  &nbsp;&nbsp;&nbsp;  {processDescriptionLabel}
                  </font>
                </Grid>
                <Grid item>
                  <font className="badgeSG">
                    {deficiencyCodeLabel}  &nbsp;&nbsp;&nbsp;  {deficiencyDescriptionLabel}
                  </font>
                </Grid>
              </Grid>
              <font className="dateSG">{date}</font>
              <font className="commentSG">{comment}</font>
              <Divider />
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default CommentCard;