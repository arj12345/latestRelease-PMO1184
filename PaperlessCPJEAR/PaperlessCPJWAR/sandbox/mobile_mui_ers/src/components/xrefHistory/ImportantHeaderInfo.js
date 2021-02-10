import { Grid, Paper, Toolbar, Typography, Divider } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";

export default function ImportantHeaderInfo({
  userInfo,
  xref,
  sequence,
  joint,
  hull,
  drawing,
  drawingRev
}) {
  const today = new Date();
  const dateCreated = today.toDateString();
  const timeCreated = today.toLocaleTimeString();

  return (
    <>
      <Paper
        style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%"}}
      >
        <Toolbar style={{color: "#130f40" }}>
          <Typography
            variant="h6"
            component="div"
            style={{ fontStyle: "italic"}}
          >
            Printed {dateCreated} {timeCreated} by {userInfo.userid} ({userInfo.badge})
          </Typography>
        </Toolbar>
        <Divider style={{ backgroundColor: "darkBlue" }} />
        <Grid container spacing={1}>
          <Grid item xs={2}>
            <RoutingsOQERow key={"XREF"} label={"XREF"} labelData={xref} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"SEQUENCE"}
              label={"SEQUENCE"}
              labelData={sequence}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"JOINT"} label={"JOINT"} labelData={joint} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"HULL"} label={"HULL"} labelData={hull} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"DRAWING/REV"}
              label={"DRAWING/REV"}
              labelData={`${drawing}/${drawingRev}`}
            />
          </Grid>
        </Grid>
        <Divider style={{ backgroundColor: "darkBlue" }} />
      </Paper>
    </>
  );
}
