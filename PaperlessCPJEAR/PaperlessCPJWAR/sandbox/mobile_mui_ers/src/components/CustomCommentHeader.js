import { Avatar, Box, Grid } from "@material-ui/core/";
import { blue, deepOrange, deepPurple, green } from "@material-ui/core/colors";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  orange: {
    color: theme.palette.getContrastText(deepOrange[500]),
    backgroundColor: deepOrange[500]
  },
  purple: {
    color: theme.palette.getContrastText(deepPurple[300]),
    backgroundColor: deepPurple[300]
  },
  blue: {
    color: theme.palette.getContrastText(blue[500]),
    backgroundColor: blue[500]
  },
  green: {
    color: theme.palette.getContrastText(green[500]),
    backgroundColor: green[500]
  },
  nameSG: {
    fontFamily: "Roboto",
    fontSize: "16px",
    fontWeight: "500",
    color: "#103859"
  },
  badgeSG: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: "400",
    color: "#BDC3C7"
    // lineHeight: "400",
  },
  dateSG: {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
    color: "#BDC3C7",
    marginTop: "12px"
  },
  commentSG: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: "300",
    color: "#103859",
    lineHeight: "20px",
    marginTop: "20px"
  }
}));

export default function CustomCommentHeader(data) {
  const classes = useStyles();

  const { sequence, name, badge, dept, date, comment } = data.data;

  let badgeColor = classes.orange; //default color

  let badgeLabel = "";
  let department = "";

  //Change the badge color if sequence is 1, 2 or 3
  if (sequence == "01") {
    badgeColor = classes.blue;
  } else if (sequence == "02") {
    badgeColor = classes.green;
  } else if (sequence == "03") {
    badgeColor = classes.purple;
  }

  if (dept) {
    //If dept is not empty prefix with 'D'
    department = "D" + dept;
  }

  if (badge) {
    //If badge is not empty create the label that will show
    badgeLabel = "  Badge: " + badge;
  }

  return (
    <div>
      <Box p={1}>
        <Grid container className={classes.root} alignItems="flex-start">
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
              <Grid container direction="row" spacing={2}>
                <Grid item>
                  <font className={classes.nameSG}>
                    <b>{name}</b>
                  </font>
                </Grid>

                <Grid item>
                  <font className={classes.badgeSG}>
                    {badgeLabel} {department}
                  </font>
                </Grid>
              </Grid>

              <font className={classes.dateSG}>{date}</font>
              <font className={classes.commentSG}>{comment}</font>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}
